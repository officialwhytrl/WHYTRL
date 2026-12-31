import { courses, courseCategories, courseSlug } from "@/data/courses";
import { parsePagination } from "@/lib/phase3";
import { apiGuard, apiError, API_CACHE_HEADERS } from "@/lib/public-api";
import { env } from "@/lib/env";

export const dynamic = "force-dynamic";

/** Public course catalogue with search, category filter, pagination. */
export async function GET(req: Request) {
  const limited = await apiGuard(req, "read:courses");
  if (limited) return limited;
  const params = new URL(req.url).searchParams;
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const category = params.get("category") ?? "";
  const validCategories = courseCategories.map((c) => c.id).filter((id) => id !== "all");
  if (category && !(validCategories as string[]).includes(category)) {
    return apiError("invalid_category", `category must be one of: ${validCategories.join(", ")}`, 422);
  }
  const { limit, offset } = parsePagination(params);
  const filtered = courses.filter((c) => {
    if (category && c.category !== category) return false;
    if (q && !c.name.toLowerCase().includes(q)) return false;
    return true;
  });
  const base = env.siteUrl.replace(/\/$/, "");
  const page = filtered.slice(offset, offset + limit);
  return Response.json(
    {
      data: page.map((c) => ({
        slug: courseSlug(c.name),
        name: c.name,
        category: c.category,
        symbol: c.symbol,
        color: c.color,
        logo: c.logo ? `${base}${c.logo}` : null,
        url: `${base}/courses/${courseSlug(c.name)}`,
      })),
      meta: { total: filtered.length, limit, offset, returned: page.length },
    },
    { headers: API_CACHE_HEADERS },
  );
}
