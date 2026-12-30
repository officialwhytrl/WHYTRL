import { env } from "@/lib/env";

export const dynamic = "force-dynamic";

/** RFC 9116 security contact. */
export async function GET() {
  const base = env.siteUrl.replace(/\/$/, "");
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();
  const body = `Contact: mailto:officialwhytrl@gmail.com
Expires: ${expires}
Preferred-Languages: en, bn
Canonical: ${base}/.well-known/security.txt
Policy: ${base}/security
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
