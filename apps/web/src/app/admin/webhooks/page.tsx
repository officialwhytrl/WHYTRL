import { getDb } from "@/lib/db";
import { WEBHOOK_EVENTS } from "@/lib/webhooks";
import { WebhooksManager } from "@/components/admin/Phase4Admin";

export const dynamic = "force-dynamic";

export default async function AdminWebhooksPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Webhooks</h1>
        <p className="admin-sub">
          Database is not configured yet. Set DATABASE_URL and run the
          migrations — see docs/DEPLOYMENT.md.
        </p>
      </>
    );
  }
  const [endpoints, deliveries] = await Promise.all([
    db.webhookEndpoint.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    db.webhookDelivery.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
      include: { endpoint: { select: { url: true, name: true } } },
    }),
  ]);
  const pending = deliveries.filter((d) => d.status === "PENDING").length;
  return (
    <>
      <h1>Webhooks</h1>
      <p className="admin-sub">
        {endpoints.length} endpoint{endpoints.length === 1 ? "" : "s"},{" "}
        {pending} pending deliver{pending === 1 ? "y" : "ies"} in the log
        below. Signing secrets are encrypted at rest and shown only once, at
        registration.
      </p>
      <WebhooksManager
        endpoints={endpoints.map((e) => ({
          id: e.id,
          name: e.name,
          url: e.url,
          events: e.events,
          active: e.active,
          createdAt: e.createdAt.toISOString(),
        }))}
        deliveries={deliveries.map((d) => ({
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
        }))}
        availableEvents={[...WEBHOOK_EVENTS]}
      />
    </>
  );
}
