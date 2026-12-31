import { env } from "@/lib/env";
import { API_CACHE_HEADERS } from "@/lib/public-api";

export const dynamic = "force-dynamic";

/** OpenAPI 3.1 description of the real public API v1. */
export async function GET() {
  const base = env.siteUrl.replace(/\/$/, "");
  const spec = {
    openapi: "3.1.0",
    info: {
      title: "WHYTRL Public API",
      version: "1.0.0",
      description:
        "Public read-only API for WHYTRL products and courses. No API key required (120 requests/minute per IP). Signed-in users can create a developer API key at /account/api-keys for 600 requests/minute; keys carry read:courses / read:products scopes. An invalid or revoked key returns 401; a key without the required scope returns 403.",
      contact: { email: "officialwhytrl@gmail.com", url: `${base}/developers` },
    },
    servers: [{ url: base }],
    components: {
      securitySchemes: {
        bearerApiKey: {
          type: "http",
          scheme: "bearer",
          description: "Optional developer API key (wtrl_…) from /account/api-keys. Raises the rate limit to 600/minute.",
        },
      },
    },
    paths: {
      "/api/v1/health": {
        get: {
          summary: "Service health and configuration status",
          responses: { "200": { description: "Healthy" }, "503": { description: "Degraded" } },
        },
      },
      "/api/v1/products": {
        get: {
          summary: "List WHYTRL products",
          security: [{ bearerApiKey: [] }, {}],
          responses: {
            "200": { description: "Product list" },
            "401": { description: "Invalid or revoked API key" },
            "403": { description: "API key lacks the read:products scope" },
            "429": { description: "Rate limited" },
          },
        },
      },
      "/api/v1/courses": {
        get: {
          summary: "List/search WHYTRL courses",
          security: [{ bearerApiKey: [] }, {}],
          parameters: [
            { name: "q", in: "query", schema: { type: "string" }, description: "Search by course name" },
            { name: "category", in: "query", schema: { type: "string", enum: ["languages", "web", "mobile", "data", "tools", "design", "security", "core"] } },
            { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 100, default: 20 } },
            { name: "offset", in: "query", schema: { type: "integer", minimum: 0, default: 0 } },
          ],
          responses: {
            "200": { description: "Course page with meta.total/limit/offset" },
            "401": { description: "Invalid or revoked API key" },
            "403": { description: "API key lacks the read:courses scope" },
            "422": { description: "Invalid category" },
            "429": { description: "Rate limited" },
          },
        },
      },
    },
  };
  return Response.json(spec, { headers: API_CACHE_HEADERS });
}
