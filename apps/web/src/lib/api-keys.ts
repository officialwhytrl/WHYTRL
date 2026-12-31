import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { getDb } from "./db";

/**
 * Developer API keys for the public API v1.
 *
 * Format: `wtrl_<43-char base64url>` (32 random bytes). Only the SHA-256
 * hash is stored; the raw key is returned exactly once at creation.
 * Scopes gate which v1 resources a key may read; a valid key also gets a
 * higher rate limit than anonymous traffic.
 */
export const API_KEY_SCOPES = ["read:courses", "read:products"] as const;
export type ApiKeyScope = (typeof API_KEY_SCOPES)[number];

export const ANON_RATE_LIMIT = 120; // requests / minute / IP
export const KEY_RATE_LIMIT = 600; // requests / minute / key

export interface GeneratedApiKey {
  raw: string;
  prefix: string;
  last4: string;
  keyHash: string;
}

export function hashApiKey(raw: string): string {
  return createHash("sha256").update(raw).digest("hex");
}

export function generateApiKey(): GeneratedApiKey {
  const raw = `wtrl_${randomBytes(32).toString("base64url")}`;
  return {
    raw,
    prefix: raw.slice(0, 11), // "wtrl_" + first 6 chars of the secret part
    last4: raw.slice(-4),
    keyHash: hashApiKey(raw),
  };
}

export function isValidScope(value: unknown): value is ApiKeyScope {
  return typeof value === "string" && (API_KEY_SCOPES as readonly string[]).includes(value);
}

export function sanitizeScopes(values: unknown): ApiKeyScope[] {
  if (!Array.isArray(values)) return [];
  return [...new Set(values.filter(isValidScope))];
}

export function hasScope(scopes: readonly string[], required: ApiKeyScope): boolean {
  return scopes.includes(required);
}

/** Extract a Bearer token; null when no Authorization header is present. */
export function parseBearer(req: Request): string | null {
  const header = req.headers.get("authorization");
  if (!header) return null;
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match ? match[1]!.trim() : "";
}

export interface VerifiedApiKey {
  id: string;
  userId: string;
  scopes: string[];
}

export type ApiKeyCheck =
  | { kind: "anonymous" }
  | { kind: "ok"; key: VerifiedApiKey }
  | { kind: "invalid" }
  | { kind: "forbidden"; key: VerifiedApiKey };

/**
 * Verify the optional Bearer key on a v1 request.
 * - No header           -> anonymous (lower rate limit applies)
 * - Header, bad/revoked -> invalid (401), including when the DB is absent
 *   (fail closed: a presented key we cannot verify is never trusted)
 * - Valid, wrong scope  -> forbidden (403)
 */
export async function checkApiKey(
  req: Request,
  requiredScope?: ApiKeyScope,
): Promise<ApiKeyCheck> {
  const raw = parseBearer(req);
  if (raw === null) return { kind: "anonymous" };
  if (!raw.startsWith("wtrl_") || raw.length < 20) return { kind: "invalid" };
  const db = getDb();
  if (!db) return { kind: "invalid" };
  let row: { id: string; userId: string; scopes: string[]; revokedAt: Date | null; keyHash: string } | null;
  try {
    row = await db.apiKey.findUnique({
      where: { keyHash: hashApiKey(raw) },
      select: { id: true, userId: true, scopes: true, revokedAt: true, keyHash: true },
    });
  } catch {
    return { kind: "invalid" };
  }
  if (!row || row.revokedAt) return { kind: "invalid" };
  // Constant-time confirmation on top of the indexed hash lookup.
  const a = Buffer.from(row.keyHash);
  const b = Buffer.from(hashApiKey(raw));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return { kind: "invalid" };
  const key: VerifiedApiKey = { id: row.id, userId: row.userId, scopes: row.scopes };
  if (requiredScope && !hasScope(row.scopes, requiredScope)) {
    return { kind: "forbidden", key };
  }
  // Usage accounting is best-effort and must not fail the request.
  db.apiKey
    .update({
      where: { id: row.id },
      data: { usageCount: { increment: 1 }, lastUsedAt: new Date() },
    })
    .catch(() => {});
  return { kind: "ok", key };
}
