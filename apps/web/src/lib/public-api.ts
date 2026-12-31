import { rateLimit } from "./security/rate-limit";
import { clientIp } from "./security/request";
import {
  ANON_RATE_LIMIT,
  KEY_RATE_LIMIT,
  checkApiKey,
  type ApiKeyScope,
} from "./api-keys";

/**
 * Shared guard for the public read-only API v1.
 *
 * Anonymous traffic: 120 requests/minute/IP. A valid developer API key
 * (Authorization: Bearer wtrl_…) raises the limit to 600/minute/key and
 * must carry the endpoint's scope. An invalid or revoked key is a 401 —
 * presenting a bad key never silently falls back to anonymous access.
 */
export async function apiGuard(
  req: Request,
  requiredScope?: ApiKeyScope,
): Promise<Response | null> {
  const check = await checkApiKey(req, requiredScope);
  if (check.kind === "invalid") {
    return apiError(
      "invalid_api_key",
      "The API key is invalid or has been revoked. Create a key at /account/api-keys.",
      401,
    );
  }
  if (check.kind === "forbidden") {
    return apiError(
      "insufficient_scope",
      `This API key does not have the ${requiredScope} scope.`,
      403,
    );
  }
  const limit =
    check.kind === "ok"
      ? rateLimit(`api-v1:key:${check.key.id}`, KEY_RATE_LIMIT, 60 * 1000)
      : rateLimit(`api-v1:${clientIp(req)}`, ANON_RATE_LIMIT, 60 * 1000);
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
