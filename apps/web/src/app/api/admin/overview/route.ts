import { getDb } from "@/lib/db";
import { requireRoleApi } from "@/lib/authz";

export const dynamic = "force-dynamic";

/** Admin dashboard counters. Requires ADMIN or above. */
export async function GET() {
  const { error } = await requireRoleApi("ADMIN");
  if (error) return error;

  const db = getDb();
  if (!db) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  const [users, admins, enquiries, newEnquiries, courses, securityEvents] =
    await Promise.all([
      db.user.count(),
      db.user.count({ where: { role: { in: ["ADMIN", "SUPER_ADMIN"] } } }),
      db.enquiry.count(),
      db.enquiry.count({ where: { status: "NEW" } }),
      db.course.count(),
      db.securityEvent.count({
        where: { createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } },
      }),
    ]);

  return Response.json({
    users,
    admins,
    enquiries,
    newEnquiries,
    courses,
    securityEventsLast7Days: securityEvents,
  });
}
