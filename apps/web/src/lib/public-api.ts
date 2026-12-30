import { rateLimit } from "./security/rate-limit";
import { clientIp } from "./security/request";

/** Shared helpers for the public read-only API v1. */
export function apiGuard(req: Request): Response | null {
  const limit = rateLimit(`api-v1:${clientIp(req)}`, 120, 60 * 1000);
  if (!limit.ok) {
    return Response.json(
      { error: { code: "rate_limited", message: "Too many requests. Slow down and retry." } },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }
  return null;
}

export const API_CACHE_HEADERS = {
  "Cache-Control": "public, max-age=300, s-maxage=300",
  "Access-Control-Allow-Origin": "*",
} as const;

export function apiError(code: string, message: string, status: number): Response {
  return Response.json({ error: { code, message } }, { status, headers: API_CACHE_HEADERS });
}
