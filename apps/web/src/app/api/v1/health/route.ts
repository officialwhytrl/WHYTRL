import { getDb } from "@/lib/db";
import { features } from "@/lib/env";
import { apiGuard, API_CACHE_HEADERS } from "@/lib/public-api";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const limited = await apiGuard(req);
  if (limited) return limited;
  let database: "ok" | "not_configured" | "error" = "not_configured";
  const db = getDb();
  if (db) {
    try { await db.$queryRaw`SELECT 1`; database = "ok"; } catch { database = "error"; }
  }
  return Response.json(
    {
      status: database === "error" ? "degraded" : "ok",
      service: "whytrl-web",
      version: "v1",
      time: new Date().toISOString(),
      checks: {
        database,
        googleAuth: features.googleAuth ? "configured" : "not_configured",
        microsoftAuth: features.microsoftAuth ? "configured" : "not_configured",
        turnstile: features.turnstile ? "configured" : "not_configured",
      },
    },
    { status: database === "error" ? 503 : 200, headers: { "Cache-Control": "no-store" } },
  );
}
