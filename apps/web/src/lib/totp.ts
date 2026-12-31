import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { authSecret } from "./env";

/**
 * TOTP two-factor authentication, RFC 6238 (HOTP RFC 4226) implemented
 * with node:crypto only — SHA-1, 30-second step, 6 digits, ±1 step window.
 * Verified against the RFC test vectors in tests/phase4.test.ts.
 *
 * Setup UX note: no QR library is bundled, so enrolment shows the secret
 * for manual entry plus a tappable otpauth:// link (opens the authenticator
 * app on the same device). Adding a QR renderer later only changes the UI.
 */

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function base32Encode(buf: Buffer): string {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  return out;
}

export function base32Decode(input: string): Buffer {
  const clean = input.toUpperCase().replace(/[\s=-]/g, "");
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];
  for (const ch of clean) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx === -1) throw new Error("Invalid base32 character");
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

export function generateTotpSecret(): string {
  return base32Encode(randomBytes(20)); // 160-bit secret, RFC 4226 recommendation
}

/** Group a base32 secret in 4s for manual entry: "JBSW Y3DP …". */
export function formatSecret(secret: string): string {
  return secret.replace(/(.{4})/g, "$1 ").trim();
}

export function hotp(secretBase32: string, counter: number, digits = 6): string {
  const key = base32Decode(secretBase32);
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(counter));
  const digest = createHmac("sha1", key).update(msg).digest();
  const offset = digest[digest.length - 1]! & 0x0f;
  const code =
    ((digest[offset]! & 0x7f) << 24) |
    (digest[offset + 1]! << 16) |
    (digest[offset + 2]! << 8) |
    digest[offset + 3]!;
  return String(code % 10 ** digits).padStart(digits, "0");
}

export function totp(
  secretBase32: string,
  atMs: number = Date.now(),
  digits = 6,
  stepSeconds = 30,
): string {
  return hotp(secretBase32, Math.floor(atMs / 1000 / stepSeconds), digits);
}

export function verifyTotp(
  secretBase32: string,
  code: string,
  atMs: number = Date.now(),
  window = 1,
): boolean {
  const clean = code.replace(/\s/g, "");
  if (!/^\d{6}$/.test(clean)) return false;
  const counter = Math.floor(atMs / 1000 / 30);
  for (let drift = -window; drift <= window; drift++) {
    const expected = hotp(secretBase32, counter + drift);
    if (timingSafeEqual(Buffer.from(expected), Buffer.from(clean))) return true;
  }
  return false;
}

export function otpauthUrl(secretBase32: string, account: string): string {
  const label = encodeURIComponent(`WHYTRL:${account}`);
  const params = new URLSearchParams({
    secret: secretBase32,
    issuer: "WHYTRL",
    algorithm: "SHA1",
    digits: "6",
    period: "30",
  });
  return `otpauth://totp/${label}?${params.toString()}`;
}

/* Recovery codes: shown once, stored as SHA-256 hashes, single-use. */

const RECOVERY_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function generateRecoveryCodes(count = 8): string[] {
  const codes: string[] = [];
  for (let i = 0; i < count; i++) {
    const bytes = randomBytes(12);
    let raw = "";
    for (const b of bytes) raw += RECOVERY_ALPHABET[b % RECOVERY_ALPHABET.length];
    codes.push(`${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`);
  }
  return codes;
}

export function hashRecoveryCode(code: string): string {
  const normalized = code.toUpperCase().replace(/[\s-]/g, "");
  return createHash("sha256").update(`whytrl-recovery:${normalized}`).digest("hex");
}

/** Returns the matching hash when `code` is a valid unused recovery code. */
export function matchRecoveryCode(code: string, hashes: readonly string[]): string | null {
  if (!/^[A-Za-z0-9-]{8,20}$/.test(code.trim())) return null;
  const candidate = hashRecoveryCode(code);
  for (const hash of hashes) {
    const a = Buffer.from(hash);
    const b = Buffer.from(candidate);
    if (a.length === b.length && timingSafeEqual(a, b)) return hash;
  }
  return null;
}

/* Admin step-up cookie: HMAC-signed, HttpOnly, per user, expiring. */

export const STEP_UP_COOKIE = "whytrl-admin-stepup";
export const STEP_UP_TTL_SECONDS = 8 * 60 * 60;

function sign(payload: string): string {
  return createHmac("sha256", authSecret()).update(`whytrl-stepup:${payload}`).digest("base64url");
}

export function makeStepUpToken(userId: string, nowMs: number = Date.now()): string {
  const payload = Buffer.from(
    JSON.stringify({ userId, exp: Math.floor(nowMs / 1000) + STEP_UP_TTL_SECONDS }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyStepUpToken(
  token: string | undefined | null,
  userId: string,
  nowMs: number = Date.now(),
): boolean {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      userId?: string;
      exp?: number;
    };
    return data.userId === userId && typeof data.exp === "number" && data.exp > nowMs / 1000;
  } catch {
    return false;
  }
}
