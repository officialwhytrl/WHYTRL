import type { NextRequest } from "next/server";
import { handlers } from "@/lib/auth";
import { features } from "@/lib/env";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp } from "@/lib/security/request";
import {
  readLoginGateCookie,
  verifyLoginGateToken,
} from "@/lib/security/login-gate";
import { securityEvent } from "@/lib/security/audit";

/**
 * Auth.js route handler, wrapped with bot protection:
 * - Starting an OAuth sign-in (POST /api/auth/signin/<provider>) requires
 *   a valid login-gate cookie, issued only after Turnstile verification
 *   on /api/security/login-gate. Bots that skip the login page are rejected.
 * - Sign-in initiation is also rate limited per IP.
 * OAuth callbacks (GET) and session reads pass through untouched.
 */
const SIGNIN_PATH = /^\/api\/auth\/signin\/(google|microsoft-entra-id)$/;

export const GET = handlers.GET;

export async function POST(req: NextRequest) {
  const { pathname } = new URL(req.url);

  if (SIGNIN_PATH.test(pathname)) {
    const ip = clientIp(req);
    const limit = rateLimit(`auth-signin:${ip}`, 20, 10 * 60 * 1000);
    if (!limit.ok) {
      await securityEvent({
        type: "auth.signin_rate_limited",
        severity: "warn",
        path: pathname,
        req,
      });
      return Response.json(
        { error: "Too many sign-in attempts. Please wait and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        },
      );
    }

    if (features.turnstile) {
      const gate = readLoginGateCookie(req);
      if (!verifyLoginGateToken(gate)) {
        await securityEvent({
          type: "auth.login_gate_missing",
          severity: "warn",
          path: pathname,
          req,
        });
        return Response.json(
          {
            error:
              "Human verification required. Please sign in from the login page.",
          },
          { status: 403 },
        );
      }
    }
  }

  return handlers.POST(req);
}
