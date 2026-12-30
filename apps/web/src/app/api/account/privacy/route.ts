import { z } from "zod";
import { getDb } from "@/lib/db";
import { getSessionUser } from "@/lib/authz";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

const schema = z.object({
  action: z.enum(["delete-enquiries", "delete-tickets", "request-deletion"]),
  reason: z.string().trim().max(1000).optional().or(z.literal("")),
});

/**
 * Privacy center actions. Account deletion is request-based (admin
 * reviews and completes it) rather than instant self-delete, so a
 * hijacked session cannot destroy the account irreversibly.
 */
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user?.email) return Response.json({ error: "Authentication required" }, { status: 401 });
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Unknown action" }, { status: 422 });
  const email = user.email.toLowerCase();

  if (parsed.data.action === "delete-enquiries") {
    const result = await db.enquiry.deleteMany({ where: { email } });
    await auditLog({ actorId: user.id, action: "privacy.delete_enquiries", metadata: { count: result.count }, req });
    return Response.json({ ok: true, deleted: result.count });
  }
  if (parsed.data.action === "delete-tickets") {
    const result = await db.supportTicket.deleteMany({
      where: { OR: [{ email }, { userId: user.id }] },
    });
    await auditLog({ actorId: user.id, action: "privacy.delete_tickets", metadata: { count: result.count }, req });
    return Response.json({ ok: true, deleted: result.count });
  }
  const existing = await db.accountDeletionRequest.findFirst({
    where: { userId: user.id, status: "REQUESTED" },
  });
  if (!existing) {
    await db.accountDeletionRequest.create({
      data: { userId: user.id, email, reason: parsed.data.reason || null },
    });
  }
  await auditLog({ actorId: user.id, action: "privacy.deletion_requested", req });
  return Response.json({ ok: true, alreadyRequested: Boolean(existing) });
}
