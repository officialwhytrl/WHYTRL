import { getDb } from "@/lib/db";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp } from "@/lib/security/request";
import { hashUnsubscribeToken, isValidTokenFormat } from "@/lib/newsletter-token";

export const dynamic = "force-dynamic";

/**
 * Unsubscribe via the token link included in future newsletter emails.
 * Only the token hash is stored, so lookup is by hash. Always redirects
 * to the same confirmation page — never reveals whether a token existed.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token") ?? "";
  const ip = clientIp(req);
  const limit = rateLimit(`unsubscribe:${ip}`, 20, 10 * 60 * 1000);
  if (limit.ok && isValidTokenFormat(token)) {
    const db = getDb();
    if (db) {
      await db.newsletterSubscriber.updateMany({
        where: { tokenHash: hashUnsubscribeToken(token), status: "ACTIVE" },
        data: { status: "UNSUBSCRIBED", unsubscribedAt: new Date() },
      });
    }
  }
  return Response.redirect(new URL("/newsletter/unsubscribed", url.origin), 303);
}
