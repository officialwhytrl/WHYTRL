import { z } from "zod";
import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

const schema = z.object({
  id: z.string().min(1),
  status: z.enum(["OPEN", "IN_PROGRESS", "WAITING", "RESOLVED", "CLOSED"]),
  priority: z.enum(["LOW", "NORMAL", "HIGH", "URGENT"]),
  replyNote: z.string().trim().max(4000).optional().or(z.literal("")),
});

/** Admin ticket update. Reply note is stored and shown on lookup;
 *  no email is sent (no email provider configured yet). */
export async function PATCH(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Check the fields." }, { status: 422 });
  const { id, status, priority, replyNote } = parsed.data;
  await db.supportTicket.update({ where: { id }, data: { status, priority, replyNote: replyNote || null } });
  await auditLog({ actorId: user.id, action: "ticket.updated", target: id, metadata: { status, priority }, req });
  return Response.json({ ok: true });
}
