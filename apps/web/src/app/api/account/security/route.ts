import { cookies } from "next/headers";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { getSessionUser } from "@/lib/authz";
import { isSameOrigin } from "@/lib/security/request";
import { rateLimit } from "@/lib/security/rate-limit";
import { auditLog, securityEvent } from "@/lib/security/audit";
import { decryptSecret, encryptSecret } from "@/lib/security/secret-box";
import {
  STEP_UP_COOKIE,
  formatSecret,
  generateRecoveryCodes,
  generateTotpSecret,
  hashRecoveryCode,
  matchRecoveryCode,
  otpauthUrl,
  verifyTotp,
} from "@/lib/totp";

export const dynamic = "force-dynamic";

/**
 * TOTP two-factor management for the signed-in user.
 * Actions (POST { action, code? }):
 *  - "setup":   create/replace a PENDING secret; returns it once for
 *               manual entry + otpauth:// link. Refused while enabled.
 *  - "enable":  verify a code against the pending secret, then enable and
 *               return one-time recovery codes.
 *  - "disable": requires a valid TOTP or recovery code; deletes the
 *               credential and clears the admin step-up cookie.
 */

const schema = z.object({
  action: z.enum(["setup", "enable", "disable"]),
  code: z.string().trim().max(24).optional(),
});

export async function GET() {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Authentication required" }, { status: 401 });
  const db = getDb();
  if (!db) return Response.json({ enabled: false, configured: false });
  const credential = await db.totpCredential
    .findUnique({ where: { userId: user.id } })
    .catch(() => null);
  return Response.json({
    configured: true,
    enabled: Boolean(credential?.enabledAt),
    pending: Boolean(credential && !credential.enabledAt),
    enabledAt: credential?.enabledAt?.toISOString() ?? null,
    recoveryCodesRemaining: credential?.enabledAt
      ? credential.recoveryCodeHashes.length
      : 0,
  });
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Authentication required" }, { status: 401 });
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Unknown action." }, { status: 422 });
  const { action, code } = parsed.data;

  if (action === "setup") {
    const existing = await db.totpCredential.findUnique({ where: { userId: user.id } });
    if (existing?.enabledAt) {
      return Response.json(
        { error: "Two-factor is already enabled. Disable it first (a valid code is required)." },
        { status: 409 },
      );
    }
    const secret = generateTotpSecret();
    await db.totpCredential.upsert({
      where: { userId: user.id },
      create: { userId: user.id, secretEnc: encryptSecret(secret) },
      update: { secretEnc: encryptSecret(secret), enabledAt: null, recoveryCodeHashes: [] },
    });
    await auditLog({ actorId: user.id, action: "totp.setup_started", req });
    return Response.json({
      secret,
      secretFormatted: formatSecret(secret),
      otpauthUrl: otpauthUrl(secret, user.email ?? user.id),
    });
  }

  // enable / disable both verify a code, so both are rate-limited.
  const limit = rateLimit(`totp:${user.id}`, 10, 10 * 60 * 1000);
  if (!limit.ok) {
    await securityEvent({ type: "totp.rate_limited", severity: "warn", path: "/api/account/security", req });
    return Response.json({ error: "Too many attempts. Wait a few minutes." }, { status: 429 });
  }
  const credential = await db.totpCredential.findUnique({ where: { userId: user.id } });
  if (!credential) return Response.json({ error: "No two-factor setup found." }, { status: 404 });
  if (!code) return Response.json({ error: "Enter the 6-digit code from your authenticator app." }, { status: 422 });

  let secret: string;
  try {
    secret = decryptSecret(credential.secretEnc);
  } catch {
    return Response.json(
      { error: "Stored secret could not be read (AUTH_SECRET may have changed). Disable and re-enrol." },
      { status: 500 },
    );
  }
  const totpOk = verifyTotp(secret, code);
  const recoveryHash = totpOk ? null : matchRecoveryCode(code, credential.recoveryCodeHashes);

  if (action === "enable") {
    if (credential.enabledAt) return Response.json({ error: "Already enabled." }, { status: 409 });
    if (!totpOk) {
      await securityEvent({ type: "totp.enable_failed", severity: "warn", path: "/api/account/security", req });
      return Response.json({ error: "That code did not match. Check your authenticator app and try again." }, { status: 422 });
    }
    const recoveryCodes = generateRecoveryCodes(8);
    await db.totpCredential.update({
      where: { userId: user.id },
      data: {
        enabledAt: new Date(),
        recoveryCodeHashes: recoveryCodes.map(hashRecoveryCode),
      },
    });
    await auditLog({ actorId: user.id, action: "totp.enabled", req });
    return Response.json({ ok: true, recoveryCodes });
  }

  // disable
  if (!credential.enabledAt) {
    await db.totpCredential.delete({ where: { userId: user.id } });
    return Response.json({ ok: true });
  }
  if (!totpOk && !recoveryHash) {
    await securityEvent({ type: "totp.disable_failed", severity: "warn", path: "/api/account/security", req });
    return Response.json({ error: "A valid authenticator or recovery code is required to disable two-factor." }, { status: 422 });
  }
  await db.totpCredential.delete({ where: { userId: user.id } });
  const store = await cookies();
  store.delete(STEP_UP_COOKIE);
  await auditLog({
    actorId: user.id,
    action: "totp.disabled",
    metadata: { via: totpOk ? "totp" : "recovery_code" },
    req,
  });
  return Response.json({ ok: true });
}
