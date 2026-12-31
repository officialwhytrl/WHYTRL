import { bookingSchema } from "@whytrl/shared";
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

/** Consultation REQUEST (not a confirmed booking). */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  const ip = clientIp(req);
  const limit = rateLimit(`booking:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    await securityEvent({ type: "booking.rate_limited", severity: "warn", path: "/api/bookings", req });
    return Response.json({ error: "Too many submissions. Please wait a few minutes." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  }
  const raw = await req.text();
  if (raw.length > 32_768) return Response.json({ error: "Payload too large" }, { status: 413 });
  let json: unknown;
  try { json = JSON.parse(raw); } catch { return Response.json({ error: "Invalid JSON body" }, { status: 400 }); }
  const parsed = bookingSchema.safeParse(json);
  if (!parsed.success) {
    const honeypot = (json as { website?: unknown })?.website;
    if (typeof honeypot === "string" && honeypot.length > 0) {
      await securityEvent({ type: "booking.honeypot_triggered", severity: "warn", path: "/api/bookings", req });
      return Response.json({ ok: true }, { status: 201 });
    }
    return Response.json({ error: "Please check the form fields and try again.", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) }, { status: 422 });
  }
  const input = parsed.data;
  const turnstile = await verifyTurnstile(input.turnstileToken, ip);
  if (!turnstile.ok) {
    await securityEvent({ type: "turnstile.booking_failed", severity: "warn", path: "/api/bookings", metadata: { reason: turnstile.reason }, req });
    return Response.json({ error: "Human verification failed. Please try again." }, { status: 403 });
  }
  const db = getDb();
  if (!db) return Response.json({ error: "Booking storage is not configured yet. Please reach us by email at officialwhytrl@gmail.com instead." }, { status: 503 });
  const booking = await db.bookingRequest.create({
    data: { name: input.name, email: input.email.toLowerCase(), topic: input.topic, preferredAt: input.preferredAt, message: input.message, lang: input.lang, ipHash: hashIp(ip, authSecret()) },
    select: { id: true },
  });
  await auditLog({ action: "booking.requested", target: booking.id, metadata: { topic: input.topic }, req });
  await notifyAdmins("booking.created", { id: booking.id, label: input.topic });
  await enqueueWebhook("booking.created", { id: booking.id, topic: input.topic, lang: input.lang });
  after(() => processDueDeliveries(10).catch(() => {}));
  return Response.json({ ok: true, id: booking.id }, { status: 201 });
}
