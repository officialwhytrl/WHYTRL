import { env, features, isProduction } from "@/lib/env";

/**
 * Cloudflare Turnstile server-side verification (human vs bot protection).
 * Docs: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 *
 * Fail-closed policy:
 * - Production without TURNSTILE_SECRET_KEY  -> reject.
 * - Network/parse failure                    -> reject.
 * - Development without keys                 -> allow, but only outside
 *   production so local work is possible before Cloudflare is set up.
 */
export interface TurnstileResult {
  ok: boolean;
  reason?: string;
  errorCodes?: string[];
}

const SITEVERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function verifyTurnstile(
  token: string | null | undefined,
  remoteIp?: string,
  fetchImpl: typeof fetch = fetch,
): Promise<TurnstileResult> {
  if (!features.turnstile) {
    if (isProduction) {
      return { ok: false, reason: "turnstile_not_configured" };
    }
    return { ok: true, reason: "turnstile_not_configured_dev_bypass" };
  }
  if (!token) {
    return { ok: false, reason: "missing_token" };
  }

  const body = new URLSearchParams({
    secret: env.turnstileSecretKey as string,
    response: token,
  });
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const res = await fetchImpl(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { ok: false, reason: `siteverify_http_${res.status}` };
    const data = (await res.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };
    if (data.success) return { ok: true };
    return {
      ok: false,
      reason: "verification_failed",
      errorCodes: data["error-codes"] ?? [],
    };
  } catch {
    return { ok: false, reason: "siteverify_unreachable" };
  }
}
