import { products } from "@/data/products";
import { env } from "@/lib/env";
import { apiGuard, API_CACHE_HEADERS } from "@/lib/public-api";

export const dynamic = "force-dynamic";

/** Public product catalogue. Read-only; optional API key (read:products) raises the rate limit. */
export async function GET(req: Request) {
  const limited = await apiGuard(req, "read:products");
  if (limited) return limited;
  const base = env.siteUrl.replace(/\/$/, "");
  return Response.json(
    {
      data: products.map((p) => ({
        slug: p.slug,
        name: p.name,
        partner: Boolean(p.partner),
        status: { en: p.en.status, bn: p.bn.status },
        tagline: { en: p.en.tagline, bn: p.bn.tagline },
        summary: { en: p.en.summary, bn: p.bn.summary },
        relation: { en: p.en.relation, bn: p.bn.relation },
        logo: p.logo ? `${base}${p.logo}` : null,
        url: `${base}/products/${p.slug}`,
        ...(p.externalUrl ? { externalUrl: p.externalUrl } : {}),
      })),
      meta: { count: products.length },
    },
    { headers: API_CACHE_HEADERS },
  );
}
