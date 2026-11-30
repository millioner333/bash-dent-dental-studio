import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";

export const FORM_RATE_LIMIT = 5;
export const FORM_RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_BUCKETS = 1_000;

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export function consumeFormRateLimit(
  key: string,
  now = Date.now(),
): { allowed: boolean; retryAfterSeconds: number } {
  for (const [storedKey, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(storedKey);
  }

  const existing = buckets.get(key);
  const bucket = existing && existing.resetAt > now
    ? existing
    : { count: 0, resetAt: now + FORM_RATE_WINDOW_MS };

  if (bucket.count >= FORM_RATE_LIMIT) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  buckets.delete(key);
  buckets.set(key, bucket);
  while (buckets.size > MAX_BUCKETS) {
    const oldestKey = buckets.keys().next().value;
    if (oldestKey === undefined) break;
    buckets.delete(oldestKey);
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function consumeCurrentFormRateLimit() {
  const ip = getRequestHeader("cf-connecting-ip")?.trim()
    || getRequestIP({ xForwardedFor: true })
    || "unknown";
  return consumeFormRateLimit(ip.slice(0, 100));
}
