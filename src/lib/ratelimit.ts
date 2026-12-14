import crypto from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
  retryAfterSeconds: number;
  provider: "upstash" | "memory";
}

interface LimiterRule {
  prefix: string;
  maxRequests: number;
  windowMs: number;
  windowLabel: "15 m" | "1 h";
}

const IP_RULE: LimiterRule = {
  prefix: "@codeprnv/contact-ip",
  maxRequests: 3,
  windowMs: 15 * 60 * 1000,
  windowLabel: "15 m",
};

const EMAIL_RULE: LimiterRule = {
  prefix: "@codeprnv/contact-email",
  maxRequests: 2,
  windowMs: 60 * 60 * 1000,
  windowLabel: "1 h",
};

const memoryBuckets = new Map<string, number[]>();

let upstashLimiters: { ip: Ratelimit; email: Ratelimit } | null = null;

function getUpstashLimiters() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;

  if (!upstashLimiters) {
    const redis = new Redis({ url, token });
    upstashLimiters = {
      ip: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(IP_RULE.maxRequests, IP_RULE.windowLabel),
        prefix: IP_RULE.prefix,
      }),
      email: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(EMAIL_RULE.maxRequests, EMAIL_RULE.windowLabel),
        prefix: EMAIL_RULE.prefix,
      }),
    };
  }

  return upstashLimiters;
}

/**
 * Hashes raw IPs and emails with a configurable salt so PII never enters Redis keys or logs.
 */
export function hashIdentifier(raw: string): string {
  const salt = process.env.RATE_LIMIT_SALT?.trim() || "codeprnv-local-dev-salt";
  return crypto.createHash("sha256").update(`${salt}:${raw}`).digest("hex").slice(0, 32);
}

/**
 * Extracts the originating client IP from proxy headers without trusting spoofed tails.
 */
export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const firstHop = forwarded.split(",")[0]?.trim();
    if (firstHop) return firstHop;
  }

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "local-dev";
}

function checkMemoryWindow(key: string, rule: LimiterRule): RateLimitResult {
  const now = Date.now();
  const windowStart = now - rule.windowMs;
  const fullKey = `${rule.prefix}:${key}`;

  const existing = (memoryBuckets.get(fullKey) ?? []).filter((ts) => ts > windowStart);

  if (existing.length >= rule.maxRequests) {
    const oldest = existing[0] ?? now;
    const reset = oldest + rule.windowMs;
    memoryBuckets.set(fullKey, existing);
    return {
      success: false,
      limit: rule.maxRequests,
      remaining: 0,
      reset,
      retryAfterSeconds: Math.max(1, Math.ceil((reset - now) / 1000)),
      provider: "memory",
    };
  }

  existing.push(now);
  memoryBuckets.set(fullKey, existing);

  const oldest = existing[0] ?? now;
  const reset = oldest + rule.windowMs;
  return {
    success: true,
    limit: rule.maxRequests,
    remaining: Math.max(0, rule.maxRequests - existing.length),
    reset,
    retryAfterSeconds: 0,
    provider: "memory",
  };
}

async function checkSingleLimiter(
  upstashLimiter: Ratelimit | null,
  hashedKey: string,
  rule: LimiterRule
): Promise<RateLimitResult> {
  if (!upstashLimiter) {
    return checkMemoryWindow(hashedKey, rule);
  }

  const result = await upstashLimiter.limit(hashedKey);
  const now = Date.now();
  return {
    success: result.success,
    limit: result.limit,
    remaining: result.remaining,
    reset: result.reset,
    retryAfterSeconds: result.success ? 0 : Math.max(1, Math.ceil((result.reset - now) / 1000)),
    provider: "upstash",
  };
}

/**
 * Enforces both per-IP (3/15m) and per-email (2/1h) sliding windows for `/api/contact`.
 */
export async function checkContactRateLimit(
  rawIp: string,
  normalizedEmail: string
): Promise<RateLimitResult> {
  const limiters = getUpstashLimiters();
  const ipHash = hashIdentifier(`ip:${rawIp}`);
  const emailHash = hashIdentifier(`email:${normalizedEmail}`);

  const ipResult = await checkSingleLimiter(limiters?.ip ?? null, ipHash, IP_RULE);
  if (!ipResult.success) {
    return ipResult;
  }

  const emailResult = await checkSingleLimiter(limiters?.email ?? null, emailHash, EMAIL_RULE);
  if (!emailResult.success) {
    return emailResult;
  }

  return ipResult.remaining <= emailResult.remaining ? ipResult : emailResult;
}
