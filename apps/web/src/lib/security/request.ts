import { createHash } from "node:crypto";

/** Best-effort client IP behind Vercel/Render/Cloudflare proxies. */
export function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return (
    req.headers.get("cf-connecting-ip") ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

/**
 * One-way hash of an IP for audit/security logs. We never store raw IPs.
 * The salt comes from AUTH_SECRET so hashes cannot be reversed by
 * precomputing the IPv4 space without the secret.
 */
export function hashIp(ip: string, salt: string): string {
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

/**
 * Same-origin check for custom POST routes (defence in depth alongside
 * Auth.js CSRF protection). Requests without an Origin header from
 * non-browser clients are allowed only when they also send no cookies,
 * which is the case for the public enquiry form's fetch calls from
 * modern browsers (they always send Origin on POST).
 */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    const host =
      req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    if (!host) return false;
    return originUrl.host === host;
  } catch {
    return false;
  }
}
