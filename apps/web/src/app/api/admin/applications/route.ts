import { z } from "zod";
import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

const patchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["NEW", "REVIEWING", "CONTACTED", "CLOSED", "SPAM"]),
  adminNote: z.string().trim().max(2000).optional().or(z.literal("")),
});

export async function PATCH(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Check the fields." }, { status: 422 });
  const { id, status, adminNote } = parsed.data;
  await db.application.update({
    where: { id },
    data: { status, adminNote: adminNote || null },
  });
  await auditLog({
    actorId: user.id,
    action: "application.updated",
    target: id,
    metadata: { status },
    req,
  });
  return Response.json({ ok: true });
}
