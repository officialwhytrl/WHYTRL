import { newsletterSchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { authSecret } from "@/lib/env";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, hashIp, isSameOrigin } from "@/lib/security/request";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { securityEvent } from "@/lib/security/audit";
import { after } from "next/server";
import { enqueueWebhook, processDueDeliveries } from "@/lib/webhooks";
import { notifyAdmins } from "@/lib/notifications";
import {
  generateUnsubscribeToken,
  hashUnsubscribeToken,
} from "@/lib/newsletter-token";

export const dynamic = "force-dynamic";

/**
 * Newsletter signup. Same defence layers as enquiries: same-origin,
 * rate limit, size guard, Zod + honeypot, Turnstile, then storage.
 * Subscribers are stored only — sending needs an email provider later.
 * The response never reveals whether an email was already subscribed.
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  }
  const ip = clientIp(req);
  const limit = rateLimit(`newsletter:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return Response.json(
      { error: "Too many signups. Please wait a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }
  const raw = await req.text();
  if (raw.length > 8_192) {
    return Response.json({ error: "Payload too large" }, { status: 413 });
  }
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const parsed = newsletterSchema.safeParse(json);
  if (!parsed.success) {
    const honeypot = (json as { website?: unknown })?.website;
    if (typeof honeypot === "string" && honeypot.length > 0) {
      await securityEvent({ type: "newsletter.honeypot_triggered", severity: "warn", path: "/api/newsletter", req });
      return Response.json({ ok: true }, { status: 201 });
    }
    return Response.json({ error: "Please enter a valid email address." }, { status: 422 });
  }
  const input = parsed.data;
  const turnstile = await verifyTurnstile(input.turnstileToken, ip);
  if (!turnstile.ok) {
    await securityEvent({ type: "turnstile.newsletter_failed", severity: "warn", path: "/api/newsletter", metadata: { reason: turnstile.reason }, req });
    return Response.json({ error: "Human verification failed. Please try again." }, { status: 403 });
  }
  const db = getDb();
  if (!db) {
    return Response.json(
      { error: "Newsletter storage is not configured yet. Please reach us by email at officialwhytrl@gmail.com instead." },
      { status: 503 },
    );
  }
  const email = input.email.toLowerCase();
  const tokenHash = hashUnsubscribeToken(generateUnsubscribeToken());
  const existing = await db.newsletterSubscriber.findUnique({
    where: { email },
    select: { id: true, status: true },
  });
  const subscriber = await db.newsletterSubscriber.upsert({
    where: { email },
    create: {
      email,
      lang: input.lang,
      source: input.source,
      tokenHash,
      ipHash: hashIp(ip, authSecret()),
    },
    // Re-subscribing reactivates and rotates the unsubscribe token.
    update: { status: "ACTIVE", unsubscribedAt: null, lang: input.lang, source: input.source, tokenHash },
  });
  // Notify/emit only for a genuinely new or reactivated subscriber; the
  // response stays identical either way so membership is never revealed.
  if (!existing || existing.status !== "ACTIVE") {
    await notifyAdmins("subscriber.created", { id: subscriber.id, label: email });
    await enqueueWebhook("subscriber.created", {
      id: subscriber.id, email, lang: input.lang, source: input.source,
    });
    after(() => processDueDeliveries(10).catch(() => {}));
  }
  return Response.json({ ok: true }, { status: 201 });
}
