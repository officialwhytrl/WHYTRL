import { z } from "zod";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, isSameOrigin } from "@/lib/security/request";
import { verifyTurnstile } from "@/lib/security/turnstile";
import {
  createLoginGateToken,
  loginGateCookieHeader,
} from "@/lib/security/login-gate";
import { securityEvent } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  turnstileToken: z.string().min(1),
});

/**
 * Step 1 of login: verify the visitor is human (Turnstile), then issue
 * the signed login-gate cookie that the Auth.js sign-in POST requires.
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  }

  const ip = clientIp(req);
  const limit = rateLimit(`login-gate:${ip}`, 30, 10 * 60 * 1000);
  if (!limit.ok) {
    return Response.json(
      { error: "Too many attempts. Please wait and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: "Missing Turnstile token" }, { status: 400 });
  }

  const result = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!result.ok) {
    await securityEvent({
      type: "turnstile.login_gate_failed",
      severity: "warn",
      path: "/api/security/login-gate",
      metadata: { reason: result.reason, errorCodes: result.errorCodes },
      req,
    });
    return Response.json(
      { error: "Human verification failed. Please try again." },
      { status: 403 },
    );
  }

  return Response.json(
    { ok: true },
    { headers: { "Set-Cookie": loginGateCookieHeader(createLoginGateToken()) } },
  );
}
