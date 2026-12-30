/**
 * In-memory sliding-window rate limiter.
 *
 * Good enough for a single instance (one Vercel region / one Render
 * service). It is per-instance: at larger scale replace with Redis/Upstash
 * so limits are shared across instances. See docs/SECURITY.md.
 */
interface Bucket {
  hits: number[];
}

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 10_000;

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now: number = Date.now(),
): RateLimitResult {
  let bucket = buckets.get(key);
  if (!bucket) {
    if (buckets.size >= MAX_BUCKETS) {
      // Drop the oldest buckets to bound memory under attack.
      const oldest = [...buckets.keys()].slice(0, 1000);
      for (const k of oldest) buckets.delete(k);
    }
    bucket = { hits: [] };
    buckets.set(key, bucket);
  }

  const cutoff = now - windowMs;
  bucket.hits = bucket.hits.filter((t) => t > cutoff);

  if (bucket.hits.length >= limit) {
    const oldestHit = bucket.hits[0] ?? now;
    return {
      ok: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((oldestHit + windowMs - now) / 1000)),
    };
  }

  bucket.hits.push(now);
  return { ok: true, remaining: limit - bucket.hits.length, retryAfterSeconds: 0 };
}

/** Test helper: clear all buckets. */
export function resetRateLimits(): void {
  buckets.clear();
}
