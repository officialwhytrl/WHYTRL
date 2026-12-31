import { getDb } from "@/lib/db";
import { AdminApiKeys } from "@/components/admin/Phase4Admin";

export const dynamic = "force-dynamic";

export default async function AdminApiKeysPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Developer API keys</h1>
        <p className="admin-sub">
          Database is not configured yet. Set DATABASE_URL and run the
          migrations — see docs/DEPLOYMENT.md.
        </p>
      </>
    );
  }
  const keys = await db.apiKey.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { user: { select: { name: true, email: true } } },
  });
  const active = keys.filter((k) => !k.revokedAt).length;
  return (
    <>
      <h1>Developer API keys</h1>
      <p className="admin-sub">
        {keys.length} shown, {active} active. Keys are stored hashed — only
        the prefix and last 4 characters are ever visible. Revoking takes
        effect immediately.
      </p>
      <AdminApiKeys
        initial={keys.map((k) => ({
          id: k.id,
          name: k.name,
          display: `${k.prefix}…${k.last4}`,
          scopes: k.scopes,
          usageCount: k.usageCount,
          lastUsedAt: k.lastUsedAt?.toISOString() ?? null,
          revokedAt: k.revokedAt?.toISOString() ?? null,
          createdAt: k.createdAt.toISOString(),
          owner: k.user.email ?? k.user.name ?? k.userId,
        }))}
      />
    </>
  );
}
