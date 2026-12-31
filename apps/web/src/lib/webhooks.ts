import { createHmac, randomBytes } from "node:crypto";
import { getDb } from "./db";
import { decryptSecret } from "./security/secret-box";

/**
 * Signed outbound webhooks with an outbox.
 *
 * Events are enqueued as WebhookDelivery rows when the triggering record
 * is created, attempted immediately after the response (next/server
 * `after()`), and retried with backoff by /api/cron/webhooks or the admin
 * "process now" button. Each delivery is signed:
 *   X-WHYTRL-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256>
 * where the HMAC key is the endpoint secret and the signed string is
 * "<timestamp>.<raw JSON body>". Receivers should reject timestamps more
 * than 5 minutes old. Redirects are never followed.
 */
export const WEBHOOK_EVENTS = [
  "enquiry.created",
  "ticket.created",
  "booking.created",
  "subscriber.created",
] as const;
export type WebhookEvent = (typeof WEBHOOK_EVENTS)[number];

export const MAX_DELIVERY_ATTEMPTS = 5;
/** Delay before attempt n+1, indexed by attempts already made. */
export const RETRY_DELAYS_MS = [60_000, 5 * 60_000, 30 * 60_000, 2 * 3_600_000, 12 * 3_600_000];

export function generateWebhookSecret(): string {
  return `whsec_${randomBytes(32).toString("base64url")}`;
}

export function signWebhookPayload(secret: string, timestampSeconds: number, body: string): string {
  return createHmac("sha256", secret).update(`${timestampSeconds}.${body}`).digest("hex");
}

export function signatureHeader(secret: string, timestampSeconds: number, body: string): string {
  return `t=${timestampSeconds},v1=${signWebhookPayload(secret, timestampSeconds, body)}`;
}

/* ------------------------------------------------------------------ */
/* SSRF guard                                                          */
/* ------------------------------------------------------------------ */

function isPrivateIpv4(host: string): boolean | null {
  const parts = host.split(".");
  if (parts.length !== 4 || parts.some((p) => !/^\d{1,3}$/.test(p))) return null;
  const [a, b] = parts.map(Number) as [number, number, number, number];
  if (parts.some((p) => Number(p) > 255)) return true; // malformed -> block
  return (
    a === 0 || // "this host" / unspecified block
    a === 10 || // private
    a === 127 || // loopback
    (a === 169 && b === 254) || // link-local (cloud metadata)
    (a === 172 && b >= 16 && b <= 31) || // private
    (a === 192 && b === 168) || // private
    (a === 100 && b >= 64 && b <= 127) || // CGNAT shared space
    (a === 192 && b === 0) || // IETF special registry
    (a === 198 && (b === 18 || b === 19)) || // benchmarking
    a >= 224 // multicast / reserved / broadcast
  );
}

function isPrivateIpv6(host: string): boolean {
  const h = host.toLowerCase().replace(/^\[|\]$/g, "");
  if (h === "::1" || h === "::") return true;
  if (h.startsWith("fe8") || h.startsWith("fe9") || h.startsWith("fea") || h.startsWith("feb")) return true; // fe80::/10
  if (h.startsWith("fc") || h.startsWith("fd")) return true; // fc00::/7 unique-local
  if (h.startsWith("ff")) return true; // multicast
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(h);
  if (mapped) return isPrivateIpv4(mapped[1]!) ?? true;
  const mappedHex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(h);
  if (mappedHex) {
    const hi = parseInt(mappedHex[1]!, 16);
    const lo = parseInt(mappedHex[2]!, 16);
    return isPrivateIpv4(`${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`) ?? true;
  }
  return false;
}

export type WebhookUrlCheck = { ok: true; url: URL } | { ok: false; error: string };

/**
 * Validate an admin-supplied webhook URL. HTTPS only, no embedded
 * credentials, and localhost / private / link-local hosts are blocked.
 * Note: DNS rebinding (a public name resolving to a private address)
 * cannot be fully prevented without resolving at delivery time; endpoints
 * are admin-registered, and deliveries re-run this check before sending.
 */
export function validateWebhookUrl(raw: string): WebhookUrlCheck {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return { ok: false, error: "Enter a valid URL." };
  }
  if (url.protocol !== "https:") return { ok: false, error: "Webhook URL must use https://." };
  if (url.username || url.password) return { ok: false, error: "Webhook URL must not contain credentials." };
  const host = url.hostname.toLowerCase();
  if (!host) return { ok: false, error: "Webhook URL needs a host." };
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".intranet") ||
    host.endsWith(".home") ||
    host.endsWith(".corp") ||
    !host.includes(".")
  ) {
    return { ok: false, error: "Webhook host must be a public domain name." };
  }
  const v4 = isPrivateIpv4(host);
  if (v4 !== null) {
    return v4
      ? { ok: false, error: "Webhook URL must not point to a private or local address." }
      : { ok: true, url };
  }
  if (host.includes(":") && isPrivateIpv6(host)) {
    return { ok: false, error: "Webhook URL must not point to a private or local address." };
  }
  return { ok: true, url };
}

/* ------------------------------------------------------------------ */
/* Outbox                                                              */
/* ------------------------------------------------------------------ */

export interface WebhookPayload {
  id: string;
  event: WebhookEvent;
  createdAt: string;
  data: Record<string, unknown>;
}

/** Enqueue deliveries for every active endpoint subscribed to `event`. Best-effort. */
export async function enqueueWebhook(
  event: WebhookEvent,
  data: Record<string, unknown>,
): Promise<number> {
  const db = getDb();
  if (!db) return 0;
  try {
    const endpoints = await db.webhookEndpoint.findMany({
      where: { active: true, events: { has: event } },
      select: { id: true },
    });
    if (endpoints.length === 0) return 0;
    const payload: WebhookPayload = {
      id: `evt_${randomBytes(12).toString("base64url")}`,
      event,
      createdAt: new Date().toISOString(),
      data,
    };
    await db.webhookDelivery.createMany({
      data: endpoints.map((e) => ({
        endpointId: e.id,
        event,
        payload: payload as never,
      })),
    });
    return endpoints.length;
  } catch (err) {
    console.error("[webhooks] enqueue failed", err);
    return 0;
  }
}

export interface ProcessResult {
  attempted: number;
  delivered: number;
  failed: number;
  rescheduled: number;
}

/** Attempt due deliveries (oldest first). Safe to call concurrently-ish:
 *  each row is claimed by flipping nextAttemptAt forward before sending. */
export async function processDueDeliveries(
  limit = 20,
  fetchImpl: typeof fetch = fetch,
): Promise<ProcessResult> {
  const result: ProcessResult = { attempted: 0, delivered: 0, failed: 0, rescheduled: 0 };
  const db = getDb();
  if (!db) return result;
  const due = await db.webhookDelivery.findMany({
    where: { status: "PENDING", nextAttemptAt: { lte: new Date() } },
    orderBy: { createdAt: "asc" },
    take: Math.min(Math.max(limit, 1), 100),
    include: { endpoint: true },
  });

  for (const delivery of due) {
    // Claim: push nextAttemptAt out so a parallel runner skips this row.
    const claim = await db.webhookDelivery.updateMany({
      where: { id: delivery.id, status: "PENDING", nextAttemptAt: delivery.nextAttemptAt },
      data: { nextAttemptAt: new Date(Date.now() + 10 * 60_000) },
    });
    if (claim.count === 0) continue;
    result.attempted += 1;

    const attempts = delivery.attempts + 1;
    let statusCode: number | null = null;
    let error: string | null = null;
    try {
      const check = validateWebhookUrl(delivery.endpoint.url);
      if (!check.ok) throw new Error(check.error);
      if (!delivery.endpoint.active) throw new Error("Endpoint disabled");
      const body = JSON.stringify(delivery.payload);
      const timestamp = Math.floor(Date.now() / 1000);
      const secret = decryptSecret(delivery.endpoint.secretEnc);
      const res = await fetchImpl(check.url.toString(), {
        method: "POST",
        redirect: "manual",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "WHYTRL-Webhooks/1.0",
          "X-WHYTRL-Event": delivery.event,
          "X-WHYTRL-Delivery": delivery.id,
          "X-WHYTRL-Signature": signatureHeader(secret, timestamp, body),
        },
        body,
        signal: AbortSignal.timeout(10_000),
      });
      statusCode = res.status;
      if (res.status < 200 || res.status >= 300) error = `HTTP ${res.status}`;
    } catch (err) {
      error = err instanceof Error ? err.message.slice(0, 300) : "Delivery failed";
    }

    if (!error) {
      await db.webhookDelivery.update({
        where: { id: delivery.id },
        data: { status: "DELIVERED", attempts, lastStatusCode: statusCode, lastError: null, deliveredAt: new Date() },
      });
      result.delivered += 1;
    } else if (attempts >= MAX_DELIVERY_ATTEMPTS) {
      await db.webhookDelivery.update({
        where: { id: delivery.id },
        data: { status: "FAILED", attempts, lastStatusCode: statusCode, lastError: error },
      });
      result.failed += 1;
    } else {
      const delay = RETRY_DELAYS_MS[Math.min(attempts - 1, RETRY_DELAYS_MS.length - 1)]!;
      await db.webhookDelivery.update({
        where: { id: delivery.id },
        data: {
          attempts,
          lastStatusCode: statusCode,
          lastError: error,
          nextAttemptAt: new Date(Date.now() + delay),
        },
      });
      result.rescheduled += 1;
    }
  }
  return result;
}
