import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { authSecret } from "@/lib/env";

/**
 * AES-256-GCM encryption for server-side secrets that must be recoverable
 * at runtime (webhook signing secrets, TOTP secrets). The key is derived
 * from AUTH_SECRET, so rotating AUTH_SECRET invalidates stored secrets —
 * re-register webhooks / re-enrol 2FA after a rotation. Ciphertext format:
 * `v1.<iv>.<authTag>.<ciphertext>` (all base64url).
 */
function boxKey(): Buffer {
  return createHash("sha256").update(`whytrl-secret-box:${authSecret()}`).digest();
}

export function encryptSecret(plaintext: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", boxKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return ["v1", iv.toString("base64url"), tag.toString("base64url"), ciphertext.toString("base64url")].join(".");
}

export function decryptSecret(stored: string): string {
  const parts = stored.split(".");
  if (parts.length !== 4 || parts[0] !== "v1") throw new Error("Unknown secret format");
  const [, iv, tag, ciphertext] = parts as [string, string, string, string];
  const decipher = createDecipheriv("aes-256-gcm", boxKey(), Buffer.from(iv, "base64url"));
  decipher.setAuthTag(Buffer.from(tag, "base64url"));
  return Buffer.concat([
    decipher.update(Buffer.from(ciphertext, "base64url")),
    decipher.final(),
  ]).toString("utf8");
}
