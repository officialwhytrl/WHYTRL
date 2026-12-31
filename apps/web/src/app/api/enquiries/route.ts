import { enquirySchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { authSecret } from "@/lib/env";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, hashIp, isSameOrigin } from "@/lib/security/request";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { auditLog, securityEvent } from "@/lib/security/audit";
import { after } from "next/server";
import { enqueueWebhook, processDueDeliveries } from "@/lib/webhooks";
import { notifyAdmins } from "@/lib/notifications";

export const dynamic = "force-dynamic";

/**
 * Public enquiry submission (project brief / course enquiry).
 *
 * Defence layers, in order:
 * 1. Same-origin check        4. Zod validation (incl. honeypot)
 * 2. Per-IP rate limiting     5. Turnstile server-side verification
 * 3. JSON body size guard     6. Parameterized DB insert (Prisma)
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  }

  const ip = clientIp(req);
  const limit = rateLimit(`enquiry:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    await securityEvent({
      type: "enquiry.rate_limited",
      severity: "warn",
      path: "/api/enquiries",
      req,
    });
    return Response.json(
      { error: "Too many submissions. Please wait a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const raw = await req.text();
  if (raw.length > 32_768) {
    return Response.json({ error: "Payload too large" }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(json);
  if (!parsed.success) {
    const honeypot = (json as { website?: unknown })?.website;
    if (typeof honeypot === "string" && honeypot.length > 0) {
      await securityEvent({
        type: "enquiry.honeypot_triggered",
        severity: "warn",
        path: "/api/enquiries",
        req,
      });
      // Pretend success so bots learn nothing.
      return Response.json({ ok: true }, { status: 201 });
    }
    return Response.json(
      {
        error: "Please check the form fields and try again.",
        issues: parsed.error.issues.map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 422 },
    );
  }

  const input = parsed.data;
  const turnstile = await verifyTurnstile(input.turnstileToken, ip);
  if (!turnstile.ok) {
    await securityEvent({
      type: "turnstile.enquiry_failed",
      severity: "warn",
      path: "/api/enquiries",
      metadata: { reason: turnstile.reason, errorCodes: turnstile.errorCodes },
      req,
    });
    return Response.json(
      { error: "Human verification failed. Please try again." },
      { status: 403 },
    );
  }

  const db = getDb();
  if (!db) {
    return Response.json(
      {
        error:
          "Enquiry storage is not configured yet. Please reach us by email at officialwhytrl@gmail.com instead.",
      },
      { status: 503 },
    );
  }

  const enquiry = await db.enquiry.create({
    data: {
      name: input.name,
      email: input.email || null,
      phone: input.phone || null,
      type: input.type,
      timeline: input.timeline,
      message: input.message,
      courseName: input.courseName || null,
      lang: input.lang,
      ipHash: hashIp(ip, authSecret()),
      userAgent: req.headers.get("user-agent")?.slice(0, 512) ?? null,
    },
    select: { id: true, createdAt: true },
  });

  await auditLog({
    action: "enquiry.created",
    target: enquiry.id,
    metadata: { type: input.type, courseName: input.courseName || null },
    req,
  });
  await notifyAdmins("enquiry.created", { id: enquiry.id, label: input.type });
  await enqueueWebhook("enquiry.created", {
    id: enquiry.id, type: input.type, courseName: input.courseName || null, lang: input.lang,
  });
  after(() => processDueDeliveries(10).catch(() => {}));

  return Response.json(
    { ok: true, id: enquiry.id },
    { status: 201 },
  );
}
