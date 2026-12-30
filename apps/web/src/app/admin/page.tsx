import { getDb } from "@/lib/db";
import { features } from "@/lib/env";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const db = getDb();

  if (!db) {
    return (
      <>
        <h1>Dashboard</h1>
        <p className="admin-sub">
          Database is not configured yet. Set DATABASE_URL and run the
          migrations — see docs/DEPLOYMENT.md.
        </p>
      </>
    );
  }

  const [users, admins, enquiries, newEnquiries, courses, securityEvents, recent] =
    await Promise.all([
      db.user.count(),
      db.user.count({ where: { role: { in: ["ADMIN", "SUPER_ADMIN"] } } }),
      db.enquiry.count(),
      db.enquiry.count({ where: { status: "NEW" } }),
      db.course.count(),
      db.securityEvent.count({
        where: {
          createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
        },
      }),
      db.enquiry.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          name: true,
          type: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

  const cards = [
    { value: users, label: "Registered users" },
    { value: admins, label: "Admins" },
    { value: enquiries, label: "Total enquiries" },
    { value: newEnquiries, label: "New enquiries" },
    { value: courses, label: "Courses in database" },
    { value: securityEvents, label: "Security events (7 days)" },
  ];

  return (
    <>
      <h1>Dashboard</h1>
      <p className="admin-sub">
        WHYTRL platform overview. Google auth:{" "}
        {features.googleAuth ? "configured" : "not configured"} · Microsoft
        auth: {features.microsoftAuth ? "configured" : "not configured"} ·
        Turnstile: {features.turnstile ? "configured" : "not configured"}.
      </p>

      <div className="admin-cards">
        {cards.map((card) => (
          <div key={card.label} className="admin-card">
            <b>{card.value}</b>
            <span>{card.label}</span>
          </div>
        ))}
      </div>

      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Latest enquiries</th>
              <th>Type</th>
              <th>Status</th>
              <th>Received</th>
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 ? (
              <tr>
                <td colSpan={4} className="admin-empty">
                  No enquiries yet. Submissions from the website contact form
                  will appear here.
                </td>
              </tr>
            ) : (
              recent.map((enquiry) => (
                <tr key={enquiry.id}>
                  <td>{enquiry.name}</td>
                  <td>{enquiry.type}</td>
                  <td>
                    <span className="role-pill">{enquiry.status}</span>
                  </td>
                  <td>{enquiry.createdAt.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
