import { env } from "@/lib/env";
import { products } from "@/data/products";

export const dynamic = "force-dynamic";

/** llms.txt — a plain-language map for AI assistants and crawlers. */
export async function GET() {
  const base = env.siteUrl.replace(/\/$/, "");
  const body = `# WHYTRL — Why Technology And Research Labs

> WHYTRL is a technology and research company based in Dhaka, Bangladesh.
> কেন means "why" and কীভাবে means "how": every project starts with a
> question before building the answer. The site is bilingual (English/বাংলা).

## Products
${products.map((p) => `- [${p.name}](${base}/products/${p.slug}): ${p.en.tagline}`).join("\n")}

## Key pages
- [Quote estimator](${base}/quote): honest effort range for a project (not a price)
- [Partners](${base}/partners): partner with WHYTRL
- [General application](${base}/company/careers/apply): introduce yourself (no open roles listed)
- [Services](${base}/services): websites, software, design, research
- [Our Courses](${base}/courses): 146 course subjects
- [Company](${base}/company): mission, vision, philosophy
- [Team](${base}/company/team)
- [Newsroom](${base}/company/newsroom)
- [Insights](${base}/insights)
- [Help center](${base}/help)
- [Support](${base}/support)
- [Developers](${base}/developers): public read-only API v1
- [Contact](${base}/contact): officialwhytrl@gmail.com, WhatsApp 01595163116

## API
- GET ${base}/api/v1/products
- GET ${base}/api/v1/courses?q=&category=&limit=&offset=
- Optional developer API key (600 req/min, scopes read:courses/read:products): ${base}/account/api-keys
- OpenAPI: ${base}/api/openapi.json
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
