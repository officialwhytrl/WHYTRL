import { z } from "zod";
import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { unreadCountFor } from "@/lib/notifications";

export const dynamic = "force-dynamic";

/** Notification list + unread count for the signed-in admin (polling fallback). */
export async function GET() {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ notifications: [], unread: 0 });
  const [rows, unread] = await Promise.all([
    db.adminNotification.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      include: { reads: { where: { userId: user.id }, select: { id: true } } },
    }),
    unreadCountFor(user.id),
  ]);
  return Response.json({
    unread,
    notifications: rows.map((n) => ({
      id: n.id,
      type: n.type,
      title: n.title,
      body: n.body,
      href: n.href,
      read: n.reads.length > 0,
      createdAt: n.createdAt.toISOString(),
    })),
  });
}

const markSchema = z.object({
  id: z.string().min(1).optional(),
  all: z.boolean().optional(),
});

/** Mark one notification read, or all of them with { all: true }. */
export async function POST(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = markSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || (!parsed.data.id && !parsed.data.all)) {
    return Response.json({ error: "Provide a notification id or { all: true }." }, { status: 422 });
  }
  if (parsed.data.all) {
    const unread = await db.adminNotification.findMany({
      where: { reads: { none: { userId: user.id } } },
      select: { id: true },
      take: 1000,
    });
    if (unread.length > 0) {
      await db.adminNotificationRead.createMany({
        data: unread.map((n) => ({ notificationId: n.id, userId: user.id })),
        skipDuplicates: true,
      });
    }
  } else {
    await db.adminNotificationRead
      .create({ data: { notificationId: parsed.data.id!, userId: user.id } })
      .catch(() => null); // already read
  }
  return Response.json({ ok: true, unread: await unreadCountFor(user.id) });
}
