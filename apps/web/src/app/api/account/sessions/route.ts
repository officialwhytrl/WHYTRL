import { z } from "zod";
import { getDb } from "@/lib/db";
import { getSessionUser } from "@/lib/authz";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

const schema = z.object({
  action: z.enum(["revoke", "revoke-others"]),
  sessionId: z.string().min(1).optional(),
  keepSessionId: z.string().min(1).optional(),
});

/** Revoke own DB sessions. Only rows belonging to the caller. */
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Authentication required" }, { status: 401 });
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Unknown action" }, { status: 422 });

  if (parsed.data.action === "revoke") {
    if (!parsed.data.sessionId) return Response.json({ error: "Missing sessionId" }, { status: 422 });
    const result = await db.session.deleteMany({
      where: { id: parsed.data.sessionId, userId: user.id },
    });
    await auditLog({ actorId: user.id, action: "account.session_revoked", metadata: { count: result.count }, req });
    return Response.json({ ok: true, revoked: result.count });
  }
  const result = await db.session.deleteMany({
    where: {
      userId: user.id,
      ...(parsed.data.keepSessionId ? { id: { not: parsed.data.keepSessionId } } : {}),
    },
  });
  await auditLog({ actorId: user.id, action: "account.sessions_revoked_others", metadata: { count: result.count }, req });
  return Response.json({ ok: true, revoked: result.count });
}
