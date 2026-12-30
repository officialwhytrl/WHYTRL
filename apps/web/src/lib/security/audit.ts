import { getDb } from "@/lib/db";
import { authSecret } from "@/lib/env";
import { clientIp, hashIp } from "./request";

/**
 * Audit + security event logging. Best-effort: logging must never break
 * the user-facing request, so failures are swallowed after a console error.
 * Never log secrets, tokens, or raw IPs.
 */
export async function auditLog(input: {
  actorId?: string | null;
  action: string;
  target?: string;
  metadata?: Record<string, unknown>;
  req?: Request;
}): Promise<void> {
  const db = getDb();
  if (!db) return;
  try {
    await db.auditLog.create({
      data: {
        actorId: input.actorId ?? null,
        action: input.action,
        target: input.target,
        metadata: input.metadata as never,
        ipHash: input.req ? hashIp(clientIp(input.req), authSecret()) : null,
      },
    });
  } catch (err) {
    console.error("[audit] failed to write audit log", err);
  }
}

export async function securityEvent(input: {
  type: string;
  severity?: "info" | "warn" | "critical";
  path?: string;
  metadata?: Record<string, unknown>;
  req?: Request;
}): Promise<void> {
  const db = getDb();
  if (!db) {
    console.warn(`[security] ${input.type}`, input.metadata ?? {});
    return;
  }
  try {
    await db.securityEvent.create({
      data: {
        type: input.type,
        severity: input.severity ?? "info",
        path: input.path,
        metadata: input.metadata as never,
        ipHash: input.req ? hashIp(clientIp(input.req), authSecret()) : null,
        userAgent: input.req?.headers.get("user-agent")?.slice(0, 512) ?? null,
      },
    });
  } catch (err) {
    console.error("[security] failed to write security event", err);
  }
}
