import { roleUpdateSchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { isSameOrigin } from "@/lib/security/request";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

/** List users. Requires ADMIN or above. */
export async function GET() {
  const { error } = await requireRoleApi("ADMIN");
  if (error) return error;

  const db = getDb();
  if (!db) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  const users = await db.user.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      role: true,
      createdAt: true,
      accounts: { select: { provider: true } },
    },
  });
  return Response.json({ users });
}

/**
 * Change a user's role. Requires SUPER_ADMIN.
 * Guards: cannot demote yourself; cannot remove the last SUPER_ADMIN.
 */
export async function PATCH(req: Request) {
  if (!isSameOrigin(req)) {
    return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  }
  const { user: actor, error } = await requireRoleApi("SUPER_ADMIN");
  if (error) return error;

  const db = getDb();
  if (!db) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  const parsed = roleUpdateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Invalid role update" }, { status: 422 });
  }
  const { userId, role } = parsed.data;

  if (userId === actor.id && role !== "SUPER_ADMIN") {
    return Response.json(
      { error: "You cannot demote your own account." },
      { status: 400 },
    );
  }

  const target = await db.user.findUnique({ where: { id: userId } });
  if (!target) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }

  if (target.role === "SUPER_ADMIN" && role !== "SUPER_ADMIN") {
    const superAdmins = await db.user.count({ where: { role: "SUPER_ADMIN" } });
    if (superAdmins <= 1) {
      return Response.json(
        { error: "Cannot remove the last SUPER_ADMIN." },
        { status: 400 },
      );
    }
  }

  const updated = await db.user.update({
    where: { id: userId },
    data: { role },
    select: { id: true, email: true, role: true },
  });

  await auditLog({
    actorId: actor.id,
    action: "admin.user_role_updated",
    target: userId,
    metadata: { from: target.role, to: role, email: target.email },
    req,
  });

  return Response.json({ user: updated });
}
