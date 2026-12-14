"use client";

import * as React from "react";
import { parseAsStringEnum, useQueryState } from "nuqs";
import { ArrowRight, CheckCircle2, Loader2, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { ContactTopic } from "@/lib/schemas";

const TOPIC_OPTIONS: { id: ContactTopic; label: string; placeholder: string }[] = [
  {
    id: "nda-walkthrough",
    label: "NDA System Walkthrough (Enterprise Logistics AI Triage Agent)",
    placeholder:
      "Share your team/company context and what architecture details you would like to walk through…",
  },
  {
    id: "role",
    label: "Backend / Systems Role",
    placeholder: "Tell me about the team, backend stack, and role scope…",
  },
  {
    id: "general",
    label: "General Inquiry",
    placeholder: "Describe what you'd like to discuss…",
  },
  {
    id: "consulting",
    label: "Technical Consulting",
    placeholder: "Outline the architecture, workflow automation, or infrastructure problem…",
  },
];

interface ApiResponseBody {
  ok?: boolean;
  mode?: "live" | "dry-run";
  id?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
  retryAfterSeconds?: number;
}

/**
 * URL-synced contact form backed by Zod validation, honeypot trap, dwell check, and `/api/contact`.
 */
export function ContactFormClient() {
  const [topic, setTopic] = useQueryState(
    "topic",
    parseAsStringEnum<ContactTopic>([
      "general",
      "role",
      "nda-walkthrough",
      "consulting",
    ]).withDefault("general")
  );

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [website, setWebsite] = React.useState("");

  const [submitting, setSubmitting] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [retryAfter, setRetryAfter] = React.useState<number | null>(null);
  const [submittedMode, setSubmittedMode] = React.useState<"live" | "dry-run" | null>(null);

  const startedAtRef = React.useRef<number>(0);

  React.useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  React.useEffect(() => {
    if (retryAfter === null || retryAfter <= 0) return;
    const timer = setTimeout(() => {
      setRetryAfter((prev) => (prev && prev > 1 ? prev - 1 : null));
    }, 1000);
    return () => clearTimeout(timer);
  }, [retryAfter]);

  const activeTopicOption = TOPIC_OPTIONS.find((item) => item.id === topic) ?? TOPIC_OPTIONS[2];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          website,
          startedAt: startedAtRef.current || Date.now(),
        }),
      });

      const body = (await response.json()) as ApiResponseBody;

      if (!response.ok) {
        if (body.fieldErrors) {
          setFieldErrors(body.fieldErrors);
        }
        if (response.status === 429 && body.retryAfterSeconds) {
          setRetryAfter(body.retryAfterSeconds);
        }
        const errMsg = body.error ?? "Unable to send message right now.";
        setFormError(errMsg);
        toast.error(errMsg);
        return;
      }

      const mode = body.mode ?? "live";
      setSubmittedMode(mode);
      toast.success(
        mode === "dry-run"
          ? "Message validated in local dry-run mode (RESEND_API_KEY not set)."
          : "Message delivered. I will follow up shortly."
      );
    } catch {
      const msg = "Network error while sending message. Please try copying my email directly.";
      setFormError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedMode) {
    return (
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <div className="mb-3 flex items-center gap-2.5 text-[var(--status-ok)]">
          <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            {submittedMode === "dry-run" ? "Inquiry Logged (Local Dry-Run)" : "Message Sent"}
          </h2>
        </div>

        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {submittedMode === "dry-run"
            ? "Your request passed schema validation and sliding-window rate limiting. Configure RESEND_API_KEY in production to send live emails."
            : "Thanks for reaching out. Your inquiry has been forwarded and I will reply via email."}
        </p>

        <button
          type="button"
          onClick={() => {
            setSubmittedMode(null);
            setMessage("");
            startedAtRef.current = Date.now();
          }}
          className="mt-5 inline-flex h-9 items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
    >
      {/* Topic Selector */}
      <div>
        <label className="mb-2 block text-xs font-medium text-[var(--text-secondary)]">
          Inquiry Topic
        </label>
        <div role="radiogroup" aria-label="Inquiry topic" className="flex flex-wrap gap-2">
          {TOPIC_OPTIONS.map((option) => {
            const selected = topic === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => void setTopic(option.id)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-left text-xs font-medium transition-colors",
                  selected
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Honeypot Field (hidden from humans & assistive tech) */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Name */}
      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          aria-invalid={Boolean(fieldErrors.name)}
          className="h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
        />
        {fieldErrors.name ? (
          <p className="mt-1 text-xs text-[var(--status-warn)]">{fieldErrors.name}</p>
        ) : null}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={160}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          aria-invalid={Boolean(fieldErrors.email)}
          className="h-10 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
        />
        {fieldErrors.email ? (
          <p className="mt-1 text-xs text-[var(--status-warn)]">{fieldErrors.email}</p>
        ) : null}
      </div>

      {/* Message */}
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label
            htmlFor="contact-message"
            className="text-xs font-medium text-[var(--text-secondary)]"
          >
            Message
          </label>
          <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
            {message.length} / 2000
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={activeTopicOption.placeholder}
          aria-invalid={Boolean(fieldErrors.message)}
          className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
        />
        {fieldErrors.message ? (
          <p className="mt-1 text-xs text-[var(--status-warn)]">{fieldErrors.message}</p>
        ) : null}
      </div>

      {/* Error / Rate-Limit Banner */}
      {formError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-[var(--status-warn)]/40 bg-[var(--bg-canvas)] p-3 text-xs text-[var(--status-warn)]"
        >
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
          <div className="space-y-0.5">
            <p>{formError}</p>
            {retryAfter && retryAfter > 0 ? (
              <p className="font-mono text-[11px] tabular-nums">Retry available in {retryAfter}s</p>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Footer Submit Row */}
      <div className="flex flex-col justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center">
        <p className="font-mono text-[11px] text-[var(--text-muted)]">
          Protected by sliding-window rate limiting
        </p>

        <button
          type="submit"
          disabled={submitting || (retryAfter !== null && retryAfter > 0)}
          aria-busy={submitting}
          className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-[var(--text-primary)] px-4 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? (
            <>
              <Loader2 className="motion-safe:animate-spin h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
