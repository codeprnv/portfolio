import { connection } from "next/server";
import { getSiteConfig } from "@/lib/content";

export interface HealthServiceStatus {
  name: string;
  url: string;
  role: string;
  ok: boolean;
  statusCode: number | null;
  latencyMs: number | null;
}

export interface HealthPayload {
  overall: "operational" | "degraded";
  checkedAt: string;
  services: HealthServiceStatus[];
}

interface CacheEntry {
  expiresAt: number;
  payload: HealthPayload;
}

const CACHE_TTL_MS = 30_000;
const PROBE_TIMEOUT_MS = 2_500;
let cachedHealth: CacheEntry | null = null;

function resolveTargets() {
  const configured = getSiteConfig().healthTargets;
  const envUrls = process.env.HEALTH_CHECK_URLS;
  if (!envUrls) return configured;

  const parsed = envUrls
    .split(",")
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((url) => {
      try {
        const host = new URL(url).hostname;
        const match = configured.find((t) => t.name === host);
        return {
          name: host,
          url,
          role: match?.role ?? "Self-Hosted Node",
        };
      } catch {
        return null;
      }
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return parsed.length > 0 ? parsed : configured;
}

async function probeTarget(target: {
  name: string;
  url: string;
  role: string;
}): Promise<HealthServiceStatus> {
  const start = performance.now();
  try {
    let response = await fetch(target.url, {
      method: "HEAD",
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
      cache: "no-store",
    });

    if (response.status === 405 || response.status === 501) {
      response = await fetch(target.url, {
        method: "GET",
        signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
        cache: "no-store",
      });
    }

    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    return {
      name: target.name,
      url: target.url,
      role: target.role,
      ok: response.status >= 200 && response.status < 400,
      statusCode: response.status,
      latencyMs,
    };
  } catch {
    try {
      const fallbackStart = performance.now();
      const response = await fetch(target.url, {
        method: "GET",
        signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
        cache: "no-store",
      });
      const latencyMs = Math.max(1, Math.round(performance.now() - fallbackStart));
      return {
        name: target.name,
        url: target.url,
        role: target.role,
        ok: response.status >= 200 && response.status < 400,
        statusCode: response.status,
        latencyMs,
      };
    } catch {
      return {
        name: target.name,
        url: target.url,
        role: target.role,
        ok: false,
        statusCode: null,
        latencyMs: null,
      };
    }
  }
}

export async function GET() {
  await connection();

  const now = Date.now();
  if (cachedHealth && now < cachedHealth.expiresAt) {
    return Response.json(cachedHealth.payload, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  }

  const targets = resolveTargets();
  const services = await Promise.all(targets.map(probeTarget));
  const payload: HealthPayload = {
    overall: services.every((service) => service.ok) ? "operational" : "degraded",
    checkedAt: new Date().toISOString(),
    services,
  };

  cachedHealth = {
    expiresAt: now + CACHE_TTL_MS,
    payload,
  };

  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
