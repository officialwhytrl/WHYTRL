export const dynamic = "force-dynamic";

export async function GET() {
  const body = `/* TEAM */
WHYTRL — Why Technology And Research Labs
Dhaka, Bangladesh
Contact: officialwhytrl@gmail.com

/* SITE */
Standards: HTML5, CSS3, TypeScript, WCAG 2.2 AA target
Components: Next.js, React, Prisma, PostgreSQL, Auth.js
Languages: English, বাংলা
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
