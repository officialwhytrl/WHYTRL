import { getDb } from "@/lib/db";
import { env, features } from "@/lib/env";

export const dynamic = "force-dynamic";

/**
 * Health check for Render/Vercel/uptime monitors.
 * Reports configuration state without leaking secret values.
 */
export async function GET() {
  let database: "ok" | "not_configured" | "error" = "not_configured";
  const db = getDb();
  if (db) {
    try {
      await db.$queryRaw`SELECT 1`;
      database = "ok";
    } catch {
      database = "error";
    }
  }

  const healthy = database !== "error";
  return Response.json(
    {
      status: healthy ? "ok" : "degraded",
      service: "whytrl-web",
      time: new Date().toISOString(),
      checks: {
        database,
        googleAuth: features.googleAuth ? "configured" : "not_configured",
        microsoftAuth: features.microsoftAuth
          ? "configured"
          : "not_configured",
        turnstile: features.turnstile ? "configured" : "not_configured",
      },
      // Booleans only — configuration state, never secret values.
      configured: {
        database: features.database,
        databaseReachable: database === "ok",
        authSecret: Boolean(env.authSecret),
        googleAuth: features.googleAuth,
        microsoftAuth: features.microsoftAuth,
        auth: features.googleAuth || features.microsoftAuth,
        turnstile: features.turnstile,
        cron: features.cron,
      },
    },
    { status: healthy ? 200 : 503 },
  );
}
