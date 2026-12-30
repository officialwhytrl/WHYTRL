import { searchLogSchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { normalizeQuery } from "@/lib/phase3";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, isSameOrigin } from "@/lib/security/request";

export const dynamic = "force-dynamic";

/**
 * Privacy-first search analytics: aggregate counts only.
 * No IP, user, session or per-search timestamp is stored.
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  const limit = rateLimit(`search-log:${clientIp(req)}`, 60, 10 * 60 * 1000);
  if (!limit.ok) return Response.json({ ok: true }); // silently drop
  const json = await req.json().catch(() => null);
  const parsed = searchLogSchema.safeParse(json);
  if (!parsed.success) return Response.json({ ok: true });
  const query = normalizeQuery(parsed.data.query);
  if (query.length < 2) return Response.json({ ok: true });
  const db = getDb();
  if (!db) return Response.json({ ok: true });
  try {
    await db.searchAggregate.upsert({
      where: { query },
      create: { query, count: 1, zeroResult: parsed.data.zeroResult ? 1 : 0 },
      update: { count: { increment: 1 }, ...(parsed.data.zeroResult ? { zeroResult: { increment: 1 } } : {}) },
    });
  } catch { /* analytics must never break search */ }
  return Response.json({ ok: true });
}
