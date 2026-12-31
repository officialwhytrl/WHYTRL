import { z } from "zod";
import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { auditLog } from "@/lib/security/audit";
import { encryptSecret } from "@/lib/security/secret-box";
import {
  WEBHOOK_EVENTS,
  generateWebhookSecret,
  processDueDeliveries,
  validateWebhookUrl,
} from "@/lib/webhooks";

export const dynamic = "force-dynamic";

/**
 * Admin webhook management. The signing secret is returned exactly once
 * (creation response); list responses never include it or its ciphertext.
 */
export async function GET() {
  const { error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const [endpoints, deliveries] = await Promise.all([
    db.webhookEndpoint.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    db.webhookDelivery.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
      include: { endpoint: { select: { url: true, name: true } } },
    }),
  ]);
  return Response.json({
    endpoints: endpoints.map((e) => ({
      id: e.id,
      name: e.name,
      url: e.url,
      events: e.events,
      active: e.active,
      createdAt: e.createdAt.toISOString(),
    })),
    deliveries: deliveries.map((d) => ({
      id: d.id,
      event: d.event,
      endpoint: d.endpoint.name || d.endpoint.url,
      status: d.status,
      attempts: d.attempts,
      lastStatusCode: d.lastStatusCode,
      lastError: d.lastError,
      nextAttemptAt: d.nextAttemptAt.toISOString(),
      createdAt: d.createdAt.toISOString(),
      deliveredAt: d.deliveredAt?.toISOString() ?? null,
    })),
    availableEvents: WEBHOOK_EVENTS,
  });
}

const createSchema = z.object({
  name: z.string().trim().max(80).default(""),
  url: z.string().trim().min(8).max(500),
  events: z.array(z.enum(WEBHOOK_EVENTS)).min(1),
});

export async function POST(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = createSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Provide a URL and at least one event." }, { status: 422 });
  }
  const check = validateWebhookUrl(parsed.data.url);
  if (!check.ok) return Response.json({ error: check.error }, { status: 422 });
  const secret = generateWebhookSecret();
  const endpoint = await db.webhookEndpoint.create({
    data: {
      name: parsed.data.name,
      url: check.url.toString(),
      events: [...new Set(parsed.data.events)],
      secretEnc: encryptSecret(secret),
      createdById: user.id,
    },
  });
  await auditLog({
    actorId: user.id,
    action: "webhook.created",
    target: endpoint.id,
    metadata: { url: endpoint.url, events: endpoint.events },
    req,
  });
  return Response.json(
    {
      endpoint: {
        id: endpoint.id,
        name: endpoint.name,
        url: endpoint.url,
        events: endpoint.events,
        active: endpoint.active,
      },
      secret,
    },
    { status: 201 },
  );
}

const patchSchema = z.object({
  id: z.string().min(1),
  active: z.boolean().optional(),
  action: z.enum(["process"]).optional(),
});

/** Toggle an endpoint, or { action: "process" } to run due deliveries now. */
export async function PATCH(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { action?: string } | null;
  if (body?.action === "process") {
    const result = await processDueDeliveries(50);
    await auditLog({ actorId: user.id, action: "webhook.process_now", metadata: { ...result }, req });
    return Response.json({ ok: true, result });
  }
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success || parsed.data.active === undefined) {
    return Response.json({ error: "Provide an endpoint id and active flag." }, { status: 422 });
  }
  await db.webhookEndpoint.update({
    where: { id: parsed.data.id },
    data: { active: parsed.data.active },
  });
  await auditLog({
    actorId: user.id,
    action: parsed.data.active ? "webhook.enabled" : "webhook.disabled",
    target: parsed.data.id,
    req,
  });
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });
  const parsed = z.object({ id: z.string().min(1) }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Missing endpoint id." }, { status: 422 });
  await db.webhookEndpoint.delete({ where: { id: parsed.data.id } }).catch(() => null);
  await auditLog({ actorId: user.id, action: "webhook.deleted", target: parsed.data.id, req });
  return Response.json({ ok: true });
}
