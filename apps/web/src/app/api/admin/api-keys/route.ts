import { z } from "zod";
import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

/** Admin view of all developer API keys. Hashes are never returned. */
export async function GET() {
  const { error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const keys = await db.apiKey.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { user: { select: { name: true, email: true } } },
  });
  return Response.json({
    keys: keys.map((k) => ({
      id: k.id,
      name: k.name,
      display: `${k.prefix}…${k.last4}`,
      scopes: k.scopes,
      usageCount: k.usageCount,
      lastUsedAt: k.lastUsedAt?.toISOString() ?? null,
      revokedAt: k.revokedAt?.toISOString() ?? null,
      createdAt: k.createdAt.toISOString(),
      owner: k.user.email ?? k.user.name ?? k.userId,
    })),
  });
}

const revokeSchema = z.object({ id: z.string().min(1) });

export async function DELETE(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = revokeSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Missing key id." }, { status: 422 });
  const result = await db.apiKey.updateMany({
    where: { id: parsed.data.id, revokedAt: null },
    data: { revokedAt: new Date() },
  });
  if (result.count > 0) {
    await auditLog({
      actorId: user.id,
      action: "api_key.revoked_by_admin",
      target: parsed.data.id,
      req,
    });
  }
  return Response.json({ ok: true, revoked: result.count > 0 });
}
