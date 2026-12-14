import { connection, NextResponse } from "next/server";
import { Resend } from "resend";
import { getSiteConfig } from "@/lib/content";
import { checkContactRateLimit, extractClientIp } from "@/lib/ratelimit";
import { ContactPayloadSchema, type ContactTopic } from "@/lib/schemas";

const MAX_BODY_BYTES = 16_384;
const MIN_DWELL_MS = 1_500;
const MAX_CLOCK_SKEW_MS = 60_000;

const TOPIC_LABELS: Record<ContactTopic, string> = {
  general: "General Inquiry",
  role: "Backend / Systems Role",
  "nda-walkthrough": "NDA System Walkthrough (Enterprise Logistics AI Triage Agent)",
  consulting: "Technical Consulting",
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function stripHeaderBreaks(value: string): string {
  return value.replaceAll(/[\r\n]+/g, " ").trim();
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  let originHost: string;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }

  const allowedHosts = new Set<string>();
  const requestHost = request.headers.get("host")?.toLowerCase();
  if (requestHost) allowedHosts.add(requestHost);

  try {
    allowedHosts.add(new URL(getSiteConfig().siteUrl).host.toLowerCase());
  } catch {
    // Ignore malformed config URL
  }

  if (process.env.VERCEL_URL) {
    allowedHosts.add(process.env.VERCEL_URL.toLowerCase());
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    allowedHosts.add(process.env.VERCEL_PROJECT_PRODUCTION_URL.toLowerCase());
  }

  if (
    originHost.startsWith("localhost:") ||
    originHost.startsWith("127.0.0.1:") ||
    originHost === "localhost" ||
    originHost === "127.0.0.1"
  ) {
    return true;
  }

  return allowedHosts.has(originHost);
}

/**
 * Validates, rate-limits, and delivers contact & NDA walkthrough requests via Resend.
 */
export async function POST(request: Request) {
  await connection();

  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload exceeds 16KB limit." }, { status: 413 });
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ error: "Unable to read request body." }, { status: 400 });
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload exceeds 16KB limit." }, { status: 413 });
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = ContactPayloadSchema.safeParse(jsonBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Please check your form entries.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, topic, message, website, startedAt } = parsed.data;

  // Honeypot trap: silently accept bot submissions without sending email
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true, id: "accepted" }, { status: 200 });
  }

  // Minimum human dwell-time guard against instant scripted POSTs
  const now = Date.now();
  if (startedAt > now + MAX_CLOCK_SKEW_MS || now - startedAt < MIN_DWELL_MS) {
    return NextResponse.json(
      { error: "Please take a moment before submitting the form." },
      { status: 400 }
    );
  }

  const normalizedEmail = email.trim().toLowerCase();
  const clientIp = extractClientIp(request.headers);

  let limitResult;
  try {
    limitResult = await checkContactRateLimit(clientIp, normalizedEmail);
  } catch {
    return NextResponse.json(
      { error: "Rate limiter unavailable. Please email contact@codeprnv.org directly." },
      { status: 503 }
    );
  }

  const rateLimitHeaders = {
    "X-RateLimit-Limit": String(limitResult.limit),
    "X-RateLimit-Remaining": String(limitResult.remaining),
    "X-RateLimit-Reset": String(limitResult.reset),
  };

  if (!limitResult.success) {
    return NextResponse.json(
      {
        error: `Too many requests. Please try again in ${limitResult.retryAfterSeconds}s or reach out via GitHub/LinkedIn.`,
        retryAfterSeconds: limitResult.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          ...rateLimitHeaders,
          "Retry-After": String(limitResult.retryAfterSeconds),
        },
      }
    );
  }

  const topicLabel = TOPIC_LABELS[topic];
  const safeSubject = stripHeaderBreaks(`[codeprnv.org] ${topicLabel} — ${name}`);
  const plainText = [
    `Topic: ${topicLabel}`,
    `From: ${name} <${normalizedEmail}>`,
    "",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; color: #18181b; line-height: 1.6; max-width: 600px;">
      <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #52525b; margin: 0 0 12px;">
        codeprnv.org · ${escapeHtml(topicLabel)}
      </p>
      <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0 0 16px;"><strong>Email:</strong> ${escapeHtml(normalizedEmail)}</p>
      <div style="padding: 14px 16px; border: 1px solid #e4e4e7; border-radius: 6px; background: #fafafa; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `.trim();

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    if (process.env.VERCEL_ENV === "production") {
      return NextResponse.json(
        { error: "Contact delivery is not configured on the server yet." },
        { status: 503, headers: rateLimitHeaders }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        mode: "dry-run",
        id: `dry-run-${now}`,
      },
      { status: 200, headers: rateLimitHeaders }
    );
  }

  const contactTo = process.env.CONTACT_TO_EMAIL?.trim() || getSiteConfig().owner.email;
  const contactFrom =
    process.env.CONTACT_FROM_EMAIL?.trim() || "codeprnv.org Contact <onboarding@resend.dev>";

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: contactFrom,
    to: [contactTo],
    replyTo: normalizedEmail,
    subject: safeSubject,
    text: plainText,
    html: htmlBody,
  });

  if (error) {
    return NextResponse.json(
      { error: "Email delivery service returned an error. Please try again shortly." },
      { status: 502, headers: rateLimitHeaders }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      mode: "live",
      id: data?.id ?? "sent",
    },
    { status: 200, headers: rateLimitHeaders }
  );
}
