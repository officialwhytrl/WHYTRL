import { createHmac, timingSafeEqual } from "node:crypto";
import { authSecret } from "@/lib/env";

/**
 * Login gate: proves a human passed Turnstile immediately before starting
 * an OAuth sign-in.
 *
 * Flow:
 * 1. /login renders the Turnstile widget.
 * 2. Browser POSTs the token to /api/security/login-gate.
 * 3. Server verifies with Cloudflare and sets this short-lived, signed,
 *    HttpOnly cookie.
 * 4. The Auth.js sign-in POST (/api/auth/signin/<provider>) is wrapped and
 *    rejected unless a valid gate cookie is present.
 *
 * This stops credential-stuffing bots from hammering the OAuth endpoints
 * while keeping the real Google/Microsoft login untouched.
 */
export const LOGIN_GATE_COOKIE = "whytrl_login_gate";
const GATE_TTL_MS = 5 * 60 * 1000;

function sign(payload: string): string {
  return createHmac("sha256", authSecret()).update(payload).digest("base64url");
}

export function createLoginGateToken(now: number = Date.now()): string {
  const payload = Buffer.from(
    JSON.stringify({ exp: now + GATE_TTL_MS, purpose: "login" }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyLoginGateToken(
  token: string | null | undefined,
  now: number = Date.now(),
): boolean {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      exp?: number;
      purpose?: string;
    };
    return data.purpose === "login" && typeof data.exp === "number" && data.exp > now;
  } catch {
    return false;
  }
}

export function loginGateCookieHeader(token: string): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return (
    `${LOGIN_GATE_COOKIE}=${token}; Path=/api/auth; HttpOnly; SameSite=Lax; ` +
    `Max-Age=${Math.floor(GATE_TTL_MS / 1000)}${secure}`
  );
}

export function readLoginGateCookie(req: Request): string | null {
  const header = req.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === LOGIN_GATE_COOKIE) return rest.join("=");
  }
  return null;
}
