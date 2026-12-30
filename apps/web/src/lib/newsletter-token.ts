import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Unsubscribe tokens: a random raw token goes in the unsubscribe link,
 * only its SHA-256 hash is stored, so a database leak does not expose
 * working unsubscribe links.
 */
export function generateUnsubscribeToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashUnsubscribeToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function isValidTokenFormat(token: string): boolean {
  return /^[A-Za-z0-9_-]{40,64}$/.test(token);
}

/** Constant-time compare of two hex hashes. */
export function tokenHashMatches(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}
