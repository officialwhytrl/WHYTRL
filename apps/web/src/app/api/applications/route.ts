import { careerApplicationSchema, partnerApplicationSchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { authSecret } from "@/lib/env";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, hashIp, isSameOrigin } from "@/lib/security/request";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { auditLog, securityEvent } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

/**
 * General career applications + partner applications.
 * Same defence layers as enquiries: same-origin, rate limit, size guard,
 * Zod + honeypot, Turnstile, then storage. A career application is an
 * introduction only — it never implies an open role exists.
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  }
  const ip = clientIp(req);
  const limit = rateLimit(`application:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    await securityEvent({ type: "application.rate_limited", severity: "warn", path: "/api/applications", req });
    return Response.json(
      { error: "Too many submissions. Please wait a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }
  const raw = await req.text();
  if (raw.length > 32_768) return Response.json({ error: "Payload too large" }, { status: 413 });
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const kind = (json as { kind?: unknown })?.kind;
  if (kind !== "CAREER" && kind !== "PARTNER") {
    return Response.json({ error: "Unknown application type." }, { status: 422 });
  }
  const schema = kind === "CAREER" ? careerApplicationSchema : partnerApplicationSchema;
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    const honeypot = (json as { website?: unknown })?.website;
    if (typeof honeypot === "string" && honeypot.length > 0) {
      await securityEvent({ type: "application.honeypot_triggered", severity: "warn", path: "/api/applications", req });
      return Response.json({ ok: true }, { status: 201 });
    }
    return Response.json(
      {
        error: "Please check the form fields and try again.",
        issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
      { status: 422 },
    );
  }
  const input = parsed.data;
  const turnstile = await verifyTurnstile(input.turnstileToken, ip);
  if (!turnstile.ok) {
    await securityEvent({ type: "turnstile.application_failed", severity: "warn", path: "/api/applications", metadata: { reason: turnstile.reason }, req });
    return Response.json({ error: "Human verification failed. Please try again." }, { status: 403 });
  }
  const db = getDb();
  if (!db) {
    return Response.json(
      { error: "Application storage is not configured yet. Please use the contact form on our website instead." },
      { status: 503 },
    );
  }
  const application = await db.application.create({
    data: {
      kind,
      name: input.name,
      email: input.email.toLowerCase(),
      area: input.area,
      message: input.message,
      portfolioUrl: input.portfolioUrl || null,
      lang: input.lang,
      ipHash: hashIp(ip, authSecret()),
    },
    select: { id: true },
  });
  await auditLog({
    action: "application.created",
    target: application.id,
    metadata: { kind, area: input.area },
    req,
  });
  return Response.json({ ok: true, id: application.id }, { status: 201 });
}
