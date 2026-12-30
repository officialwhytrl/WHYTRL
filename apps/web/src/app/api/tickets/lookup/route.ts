import { ticketLookupSchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, isSameOrigin } from "@/lib/security/request";

export const dynamic = "force-dynamic";

/** Status lookup by reference + email. Generic 404 avoids enumeration. */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  const ip = clientIp(req);
  const limit = rateLimit(`ticket-lookup:${ip}`, 20, 10 * 60 * 1000);
  if (!limit.ok) return Response.json({ error: "Too many lookups. Please wait." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  const json = await req.json().catch(() => null);
  const parsed = ticketLookupSchema.safeParse(json);
  if (!parsed.success) return Response.json({ error: "Enter your reference code and email." }, { status: 422 });
  const db = getDb();
  if (!db) return Response.json({ error: "Ticket lookup is not configured yet." }, { status: 503 });
  const ticket = await db.supportTicket.findFirst({
    where: { reference: parsed.data.reference.toUpperCase(), email: parsed.data.email.toLowerCase() },
    select: { reference: true, subject: true, status: true, priority: true, replyNote: true, createdAt: true, updatedAt: true },
  });
  if (!ticket) return Response.json({ error: "No ticket found for that reference and email." }, { status: 404 });
  return Response.json({ ok: true, ticket });
}
