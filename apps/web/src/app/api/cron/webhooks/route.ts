import { timingSafeEqual } from "node:crypto";
import { env } from "@/lib/env";
import { processDueDeliveries } from "@/lib/webhooks";

export const dynamic = "force-dynamic";

/**
 * Webhook delivery retries, called by an external scheduler (Vercel Cron,
 * Render cron job, GitHub Actions…) every minute or so:
 *   curl -H "Authorization: Bearer $CRON_SECRET" https://<site>/api/cron/webhooks
 * Fails closed: without CRON_SECRET configured this returns 503 and does
 * nothing. Accepts GET (Vercel Cron) and POST.
 */
function authorized(req: Request): boolean {
  if (!env.cronSecret) return false;
  const header = req.headers.get("authorization") ?? "";
  const bearer = /^Bearer\s+(.+)$/i.exec(header.trim())?.[1]?.trim() ?? "";
  const provided = bearer || (req.headers.get("x-cron-secret") ?? "");
  const a = Buffer.from(provided);
  const b = Buffer.from(env.cronSecret);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function run(req: Request) {
  if (!env.cronSecret) {
    return Response.json(
      { error: "CRON_SECRET is not configured; cron is disabled." },
      { status: 503 },
    );
  }
  if (!authorized(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await processDueDeliveries(50);
  return Response.json({ ok: true, result });
}

export const GET = run;
export const POST = run;
