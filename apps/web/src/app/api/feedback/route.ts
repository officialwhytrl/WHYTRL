import { feedbackSchema } from "@whytrl/shared";
import { getDb } from "@/lib/db";
import { authSecret } from "@/lib/env";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, hashIp, isSameOrigin } from "@/lib/security/request";
import { securityEvent } from "@/lib/security/audit";
import { notifyAdmins } from "@/lib/notifications";

export const dynamic = "force-dynamic";

/** "Was this page helpful?" votes: same-origin, rate limit, honeypot, Zod. */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  }
  const ip = clientIp(req);
  const limit = rateLimit(`feedback:${ip}`, 10, 10 * 60 * 1000);
  if (!limit.ok) {
    return Response.json({ error: "Too many votes. Please wait." }, { status: 429 });
  }
  const raw = await req.text();
  if (raw.length > 8_192) {
    return Response.json({ error: "Payload too large" }, { status: 413 });
  }
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const parsed = feedbackSchema.safeParse(json);
  if (!parsed.success) {
    const honeypot = (json as { website?: unknown })?.website;
    if (typeof honeypot === "string" && honeypot.length > 0) {
      await securityEvent({ type: "feedback.honeypot_triggered", severity: "warn", path: "/api/feedback", req });
      return Response.json({ ok: true }, { status: 201 });
    }
    return Response.json({ error: "Invalid feedback." }, { status: 422 });
  }
  const db = getDb();
  if (!db) {
    return Response.json({ error: "Feedback storage is not configured yet." }, { status: 503 });
  }
  const feedback = await db.pageFeedback.create({
    data: {
      path: parsed.data.path,
      helpful: parsed.data.helpful,
      comment: parsed.data.comment || null,
      lang: parsed.data.lang,
      ipHash: hashIp(ip, authSecret()),
    },
  });
  await notifyAdmins("feedback.created", { id: feedback.id, label: parsed.data.path });
  return Response.json({ ok: true }, { status: 201 });
}
