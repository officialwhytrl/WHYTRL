import { cookies } from "next/headers";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { getSessionUser } from "@/lib/authz";
import { hasRole } from "@whytrl/shared";
import { isSameOrigin } from "@/lib/security/request";
import { rateLimit } from "@/lib/security/rate-limit";
import { auditLog, securityEvent } from "@/lib/security/audit";
import { decryptSecret } from "@/lib/security/secret-box";
import {
  STEP_UP_COOKIE,
  STEP_UP_TTL_SECONDS,
  makeStepUpToken,
  matchRecoveryCode,
  verifyTotp,
} from "@/lib/totp";
import { isProduction } from "@/lib/env";

export const dynamic = "force-dynamic";

const schema = z.object({ code: z.string().trim().min(6).max(24) });

/**
 * Admin step-up verification. Note this route deliberately does NOT use
 * requireRoleApi (which itself demands step-up); it checks session + role
 * directly, verifies the code, then sets the signed step-up cookie.
 * Recovery codes are accepted and consumed.
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Authentication required" }, { status: 401 });
  if (!hasRole(user.role, "ADMIN")) {
    return Response.json({ error: "Insufficient role" }, { status: 403 });
  }
  const limit = rateLimit(`admin-stepup:${user.id}`, 10, 10 * 60 * 1000);
  if (!limit.ok) {
    await securityEvent({ type: "admin.stepup_rate_limited", severity: "warn", path: "/api/admin/verify", req });
    return Response.json({ error: "Too many attempts. Wait a few minutes." }, { status: 429 });
  }
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Enter your 6-digit code." }, { status: 422 });

  const credential = await db.totpCredential.findUnique({ where: { userId: user.id } });
  if (!credential?.enabledAt) {
    return Response.json({ ok: true, note: "Two-factor is not enabled for this account." });
  }
  let secret: string;
  try {
    secret = decryptSecret(credential.secretEnc);
  } catch {
    return Response.json({ error: "Stored secret could not be read. Contact a super-admin." }, { status: 500 });
  }
  const totpOk = verifyTotp(secret, parsed.data.code);
  const recoveryHash = totpOk
    ? null
    : matchRecoveryCode(parsed.data.code, credential.recoveryCodeHashes);
  if (!totpOk && !recoveryHash) {
    await securityEvent({ type: "admin.stepup_failed", severity: "warn", path: "/api/admin/verify", req });
    return Response.json({ error: "That code did not match. Try again." }, { status: 422 });
  }
  if (recoveryHash) {
    await db.totpCredential.update({
      where: { userId: user.id },
      data: {
        recoveryCodeHashes: credential.recoveryCodeHashes.filter((h) => h !== recoveryHash),
      },
    });
  }
  const store = await cookies();
  store.set(STEP_UP_COOKIE, makeStepUpToken(user.id), {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: STEP_UP_TTL_SECONDS,
  });
  await auditLog({
    actorId: user.id,
    action: "admin.stepup_verified",
    metadata: { via: totpOk ? "totp" : "recovery_code" },
    req,
  });
  return Response.json({ ok: true });
}
