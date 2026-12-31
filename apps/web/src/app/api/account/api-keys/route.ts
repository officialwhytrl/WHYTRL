import { z } from "zod";
import { getDb } from "@/lib/db";
import { getSessionUser } from "@/lib/authz";
import { generateApiKey, sanitizeScopes } from "@/lib/api-keys";
import { isSameOrigin } from "@/lib/security/request";
import { rateLimit } from "@/lib/security/rate-limit";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

const MAX_KEYS_PER_USER = 10;

const createSchema = z.object({
  name: z.string().trim().min(1).max(80),
  scopes: z.array(z.string()).max(4).default([]),
});
const revokeSchema = z.object({ id: z.string().min(1) });

function publicKey(k: {
  id: string; name: string; prefix: string; last4: string; scopes: string[];
  usageCount: number; lastUsedAt: Date | null; revokedAt: Date | null; createdAt: Date;
}) {
  return {
    id: k.id,
    name: k.name,
    display: `${k.prefix}…${k.last4}`,
    scopes: k.scopes,
    usageCount: k.usageCount,
    lastUsedAt: k.lastUsedAt?.toISOString() ?? null,
    revokedAt: k.revokedAt?.toISOString() ?? null,
    createdAt: k.createdAt.toISOString(),
  };
}

export async function GET() {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Authentication required" }, { status: 401 });
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const keys = await db.apiKey.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return Response.json({ keys: keys.map(publicKey) });
}

/** Create a key. The raw key is in this response only — never stored, never shown again. */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Authentication required" }, { status: 401 });
  const limit = rateLimit(`api-key-create:${user.id}`, 10, 60 * 60 * 1000);
  if (!limit.ok) return Response.json({ error: "Too many keys created. Try later." }, { status: 429 });
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = createSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Give the key a name (1–80 characters)." }, { status: 422 });
  const scopes = sanitizeScopes(parsed.data.scopes);
  if (scopes.length === 0) {
    return Response.json({ error: "Choose at least one scope (read:courses and/or read:products)." }, { status: 422 });
  }
  const active = await db.apiKey.count({ where: { userId: user.id, revokedAt: null } });
  if (active >= MAX_KEYS_PER_USER) {
    return Response.json({ error: `You already have ${MAX_KEYS_PER_USER} active keys. Revoke one first.` }, { status: 422 });
  }
  const generated = generateApiKey();
  const key = await db.apiKey.create({
    data: {
      userId: user.id,
      name: parsed.data.name,
      prefix: generated.prefix,
      last4: generated.last4,
      keyHash: generated.keyHash,
      scopes,
    },
  });
  await auditLog({
    actorId: user.id,
    action: "api_key.created",
    target: key.id,
    metadata: { name: key.name, scopes },
    req,
  });
  return Response.json({ key: publicKey(key), rawKey: generated.raw }, { status: 201 });
}

/** Revoke one of your own keys (idempotent). */
export async function DELETE(req: Request) {
  if (!isSameOrigin(req)) return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Authentication required" }, { status: 401 });
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = revokeSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Missing key id." }, { status: 422 });
  const result = await db.apiKey.updateMany({
    where: { id: parsed.data.id, userId: user.id, revokedAt: null },
    data: { revokedAt: new Date() },
  });
  if (result.count > 0) {
    await auditLog({ actorId: user.id, action: "api_key.revoked", target: parsed.data.id, req });
  }
  return Response.json({ ok: true, revoked: result.count > 0 });
}
