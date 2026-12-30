import { enquiryStatusSchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { isSameOrigin } from "@/lib/security/request";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

/** List enquiries (newest first). Requires ADMIN or above. */
export async function GET(req: Request) {
  const { error } = await requireRoleApi("ADMIN");
  if (error) return error;

  const db = getDb();
  if (!db) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  const status = new URL(req.url).searchParams.get("status");
  const enquiries = await db.enquiry.findMany({
    where:
      status && ["NEW", "IN_PROGRESS", "REPLIED", "CLOSED", "SPAM"].includes(status)
        ? { status: status as never }
        : undefined,
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return Response.json({ enquiries });
}

/** Update enquiry status. Requires ADMIN or above. */
export async function PATCH(req: Request) {
  if (!isSameOrigin(req)) {
    return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  }
  const { user: actor, error } = await requireRoleApi("ADMIN");
  if (error) return error;

  const db = getDb();
  if (!db) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  const parsed = enquiryStatusSchema.safeParse(
    await req.json().catch(() => null),
  );
  if (!parsed.success) {
    return Response.json({ error: "Invalid status update" }, { status: 422 });
  }

  const updated = await db.enquiry.update({
    where: { id: parsed.data.id },
    data: { status: parsed.data.status },
    select: { id: true, status: true },
  }).catch(() => null);

  if (!updated) {
    return Response.json({ error: "Enquiry not found" }, { status: 404 });
  }

  await auditLog({
    actorId: actor.id,
    action: "admin.enquiry_status_updated",
    target: updated.id,
    metadata: { status: updated.status },
    req,
  });

  return Response.json({ enquiry: updated });
}
