import { ticketSchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { authSecret } from "@/lib/env";
import { getSessionUser } from "@/lib/authz";
import { makeTicketReference } from "@/lib/phase3";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, hashIp, isSameOrigin } from "@/lib/security/request";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { auditLog, securityEvent } from "@/lib/security/audit";
import { after } from "next/server";
import { enqueueWebhook, processDueDeliveries } from "@/lib/webhooks";
import { notifyAdmins } from "@/lib/notifications";

export const dynamic = "force-dynamic";

/** Support ticket creation: same defence layers as enquiries. */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  const ip = clientIp(req);
  const limit = rateLimit(`ticket:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    await securityEvent({ type: "ticket.rate_limited", severity: "warn", path: "/api/tickets", req });
    return Response.json({ error: "Too many submissions. Please wait a few minutes." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  }
  const raw = await req.text();
  if (raw.length > 32_768) return Response.json({ error: "Payload too large" }, { status: 413 });
  let json: unknown;
  try { json = JSON.parse(raw); } catch { return Response.json({ error: "Invalid JSON body" }, { status: 400 }); }
  const parsed = ticketSchema.safeParse(json);
  if (!parsed.success) {
    const honeypot = (json as { website?: unknown })?.website;
    if (typeof honeypot === "string" && honeypot.length > 0) {
      await securityEvent({ type: "ticket.honeypot_triggered", severity: "warn", path: "/api/tickets", req });
      return Response.json({ ok: true, reference: makeTicketReference() }, { status: 201 });
    }
    return Response.json({ error: "Please check the form fields and try again.", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) }, { status: 422 });
  }
  const input = parsed.data;
  const turnstile = await verifyTurnstile(input.turnstileToken, ip);
  if (!turnstile.ok) {
    await securityEvent({ type: "turnstile.ticket_failed", severity: "warn", path: "/api/tickets", metadata: { reason: turnstile.reason }, req });
    return Response.json({ error: "Human verification failed. Please try again." }, { status: 403 });
  }
  const db = getDb();
  if (!db) return Response.json({ error: "Ticket storage is not configured yet. Please reach us by email at officialwhytrl@gmail.com instead." }, { status: 503 });
  const user = await getSessionUser().catch(() => null);
  for (let attempt = 0; attempt < 5; attempt++) {
    const reference = makeTicketReference();
    try {
      const ticket = await db.supportTicket.create({
        data: {
          reference, name: input.name, email: input.email.toLowerCase(),
          category: input.category, subject: input.subject, message: input.message,
          lang: input.lang, userId: user?.id ?? null, ipHash: hashIp(ip, authSecret()),
        },
        select: { id: true, reference: true },
      });
      await auditLog({ actorId: user?.id ?? null, action: "ticket.created", target: ticket.id, metadata: { category: input.category }, req });
      await notifyAdmins("ticket.created", { id: ticket.id, label: ticket.reference });
      await enqueueWebhook("ticket.created", { id: ticket.id, reference: ticket.reference, category: input.category, lang: input.lang });
      after(() => processDueDeliveries(10).catch(() => {}));
      return Response.json({ ok: true, reference: ticket.reference }, { status: 201 });
    } catch (err) {
      if (attempt === 4) throw err; // reference collision: retry with a new code
    }
  }
  return Response.json({ error: "Could not create ticket. Please try again." }, { status: 500 });
}
