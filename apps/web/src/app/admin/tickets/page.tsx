import { TicketQueue } from "@/components/admin/Phase3Admin";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminTicketsPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Support tickets</h1>
        <p className="admin-sub">
          Database is not configured yet. Set DATABASE_URL and run the
          migrations — see docs/DEPLOYMENT.md.
        </p>
      </>
    );
  }

  const tickets = await db.supportTicket.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  const open = tickets.filter(
    (t) => t.status === "OPEN" || t.status === "IN_PROGRESS" || t.status === "WAITING",
  ).length;

  return (
    <>
      <h1>Support tickets</h1>
      <p className="admin-sub">
        {tickets.length} shown, {open} still open. Update status, priority
        and the reply note, then save each ticket.
      </p>
      <TicketQueue
        tickets={tickets.map((ticket) => ({
          id: ticket.id,
          reference: ticket.reference,
          name: ticket.name,
          email: ticket.email,
          category: ticket.category,
          subject: ticket.subject,
          message: ticket.message,
          lang: ticket.lang,
          status: ticket.status,
          priority: ticket.priority,
          replyNote: ticket.replyNote,
          createdAt: ticket.createdAt.toISOString(),
          updatedAt: ticket.updatedAt.toISOString(),
        }))}
      />
    </>
  );
}
