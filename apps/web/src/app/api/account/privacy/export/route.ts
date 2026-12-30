import { getDb } from "@/lib/db";
import { getSessionUser } from "@/lib/authz";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

/** Download everything WHYTRL holds about the signed-in user, as JSON. */
export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user?.email) return Response.json({ error: "Authentication required" }, { status: 401 });
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const email = user.email.toLowerCase();
  const [profile, enquiries, tickets, bookings, subscriber] = await Promise.all([
    db.user.findUnique({
      where: { id: user.id },
      select: { id: true, name: true, email: true, image: true, role: true, createdAt: true },
    }),
    db.enquiry.findMany({ where: { email }, orderBy: { createdAt: "desc" } }),
    db.supportTicket.findMany({
      where: { OR: [{ email }, { userId: user.id }] },
      orderBy: { createdAt: "desc" },
    }),
    db.bookingRequest.findMany({ where: { email }, orderBy: { createdAt: "desc" } }),
    db.newsletterSubscriber.findUnique({
      where: { email },
      select: { email: true, lang: true, source: true, status: true, createdAt: true, unsubscribedAt: true },
    }),
  ]);
  await auditLog({ actorId: user.id, action: "privacy.data_exported", req });
  const payload = {
    exportedAt: new Date().toISOString(),
    profile,
    enquiries: enquiries.map(({ ipHash: _ip, userAgent: _ua, ...rest }) => rest),
    tickets: tickets.map(({ ipHash: _ip, ...rest }) => rest),
    bookingRequests: bookings.map(({ ipHash: _ip, ...rest }) => rest),
    newsletter: subscriber,
  };
  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="whytrl-my-data.json"',
      "Cache-Control": "no-store",
    },
  });
}
