import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";
import { toCsv } from "@/lib/phase3";
import { auditLog } from "@/lib/security/audit";

export const dynamic = "force-dynamic";

const TYPES = ["enquiries", "subscribers", "feedback", "tickets", "bookings"] as const;

/** CSV exports (formula-injection-safe). ADMIN+, every export audited. */
export async function GET(req: Request) {
  const { user, error } = await requireRoleApi("ADMIN");
  if (error) return error;
  const type = new URL(req.url).searchParams.get("type") ?? "";
  if (!(TYPES as readonly string[]).includes(type)) {
    return Response.json({ error: "Unknown export type" }, { status: 422 });
  }
  const db = getDb();
  if (!db) return Response.json({ error: "Database not configured" }, { status: 503 });

  let csv = "";
  if (type === "enquiries") {
    const rows = await db.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5000 });
    csv = toCsv(["id","name","email","phone","type","timeline","courseName","status","lang","createdAt","message"],
      rows.map((r) => [r.id, r.name, r.email, r.phone, r.type, r.timeline, r.courseName, r.status, r.lang, r.createdAt.toISOString(), r.message]));
  } else if (type === "subscribers") {
    const rows = await db.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" }, take: 5000 });
    csv = toCsv(["id","email","lang","source","status","createdAt","unsubscribedAt"],
      rows.map((r) => [r.id, r.email, r.lang, r.source, r.status, r.createdAt.toISOString(), r.unsubscribedAt?.toISOString() ?? ""]));
  } else if (type === "feedback") {
    const rows = await db.pageFeedback.findMany({ orderBy: { createdAt: "desc" }, take: 5000 });
    csv = toCsv(["id","path","helpful","lang","createdAt","comment"],
      rows.map((r) => [r.id, r.path, r.helpful, r.lang, r.createdAt.toISOString(), r.comment]));
  } else if (type === "tickets") {
    const rows = await db.supportTicket.findMany({ orderBy: { createdAt: "desc" }, take: 5000 });
    csv = toCsv(["reference","name","email","category","subject","status","priority","lang","createdAt","updatedAt","message","replyNote"],
      rows.map((r) => [r.reference, r.name, r.email, r.category, r.subject, r.status, r.priority, r.lang, r.createdAt.toISOString(), r.updatedAt.toISOString(), r.message, r.replyNote]));
  } else {
    const rows = await db.bookingRequest.findMany({ orderBy: { createdAt: "desc" }, take: 5000 });
    csv = toCsv(["id","name","email","topic","preferredAt","status","lang","createdAt","message","adminNote"],
      rows.map((r) => [r.id, r.name, r.email, r.topic, r.preferredAt, r.status, r.lang, r.createdAt.toISOString(), r.message, r.adminNote]));
  }

  await auditLog({ actorId: user.id, action: "admin.export", target: type, req });
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="whytrl-${type}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
