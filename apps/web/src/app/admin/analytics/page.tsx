import {
  AnalyticsCharts,
  ExportLinks,
  type AnalyticsSeries,
} from "@/components/admin/Phase3Admin";
import { getDb } from "@/lib/db";
import { features } from "@/lib/env";

export const dynamic = "force-dynamic";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Last 30 UTC days (oldest first), as YYYY-MM-DD keys. */
function last30Days(): { start: Date; days: string[] } {
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - 29);
  const days = Array.from({ length: 30 }, (_, i) =>
    new Date(start.getTime() + i * DAY_MS).toISOString().slice(0, 10),
  );
  return { start, days };
}

function bucket(
  label: string,
  rows: { createdAt: Date }[],
  days: string[],
): AnalyticsSeries {
  const counts = new Map<string, number>(days.map((d) => [d, 0]));
  for (const row of rows) {
    const key = row.createdAt.toISOString().slice(0, 10);
    if (counts.has(key)) counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return {
    label,
    points: days.map((date) => ({ date, count: counts.get(date) ?? 0 })),
  };
}

function ConfigStatus() {
  const rows = [
    { label: "Database (DATABASE_URL)", on: features.database },
    { label: "Google sign-in", on: features.googleAuth },
    { label: "Microsoft sign-in", on: features.microsoftAuth },
    { label: "Turnstile bot protection", on: features.turnstile },
  ];
  return (
    <div className="admin-panel">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Configuration</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <td>{row.label}</td>
              <td>
                <span className="role-pill">
                  {row.on ? "configured" : "not configured"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function AdminAnalyticsPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Analytics</h1>
        <p className="admin-sub">
          Database is not configured yet. Set DATABASE_URL and run the
          migrations — see docs/DEPLOYMENT.md.
        </p>
        <ConfigStatus />
      </>
    );
  }

  const { start, days } = last30Days();
  const since = { createdAt: { gte: start } };

  const [
    enquiries,
    activeSubscribers,
    feedback,
    users,
    openTickets,
    bookingRequests,
    enquiryRows,
    subscriberRows,
    feedbackRows,
    ticketRows,
    topPaths,
    searches,
  ] = await Promise.all([
    db.enquiry.count(),
    db.newsletterSubscriber.count({ where: { status: "ACTIVE" } }),
    db.pageFeedback.count(),
    db.user.count(),
    db.supportTicket.count({
      where: { status: { in: ["OPEN", "IN_PROGRESS", "WAITING"] } },
    }),
    db.bookingRequest.count(),
    db.enquiry.findMany({ where: since, select: { createdAt: true } }),
    db.newsletterSubscriber.findMany({
      where: since,
      select: { createdAt: true },
    }),
    db.pageFeedback.findMany({ where: since, select: { createdAt: true } }),
    db.supportTicket.findMany({ where: since, select: { createdAt: true } }),
    db.pageFeedback.groupBy({
      by: ["path"],
      _count: { _all: true },
      orderBy: { _count: { path: "desc" } },
      take: 10,
    }),
    db.searchAggregate.findMany({
      orderBy: [{ count: "desc" }, { lastSeenAt: "desc" }],
      take: 20,
      select: { query: true, count: true, zeroResult: true, lastSeenAt: true },
    }),
  ]);

  const helpfulByPath = new Map<string, number>();
  if (topPaths.length > 0) {
    const helpful = await db.pageFeedback.groupBy({
      by: ["path"],
      where: { helpful: true, path: { in: topPaths.map((p) => p.path) } },
      _count: { _all: true },
    });
    for (const row of helpful) helpfulByPath.set(row.path, row._count._all);
  }

  const cards = [
    { value: enquiries, label: "Total enquiries" },
    { value: activeSubscribers, label: "Active subscribers" },
    { value: feedback, label: "Page feedback votes" },
    { value: users, label: "Registered users" },
    { value: openTickets, label: "Open tickets" },
    { value: bookingRequests, label: "Booking requests" },
  ];

  const series = [
    bucket("Enquiries", enquiryRows, days),
    bucket("New subscribers", subscriberRows, days),
    bucket("Page feedback", feedbackRows, days),
    bucket("Support tickets", ticketRows, days),
  ];

  return (
    <>
      <h1>Analytics</h1>
      <p className="admin-sub">
        Real counts from the database — nothing estimated. Charts cover the
        last 30 days (UTC); search analytics store aggregate counts only, no
        identity.
      </p>

      <div className="admin-cards">
        {cards.map((card) => (
          <div key={card.label} className="admin-card">
            <b>{card.value}</b>
            <span>{card.label}</span>
          </div>
        ))}
      </div>

      <AnalyticsCharts series={series} />

      <h2 className="p3a-section-title">Top feedback pages</h2>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Page</th>
              <th>Votes</th>
              <th>Helpful</th>
              <th>Not helpful</th>
            </tr>
          </thead>
          <tbody>
            {topPaths.length === 0 ? (
              <tr>
                <td colSpan={4} className="admin-empty">
                  No page feedback yet.
                </td>
              </tr>
            ) : (
              topPaths.map((row) => {
                const helpful = helpfulByPath.get(row.path) ?? 0;
                return (
                  <tr key={row.path}>
                    <td>{row.path}</td>
                    <td>{row._count._all}</td>
                    <td>{helpful}</td>
                    <td>{row._count._all - helpful}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <h2 className="p3a-section-title">Top searches (aggregate)</h2>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Query</th>
              <th>Searches</th>
              <th>Zero results</th>
              <th>Last seen</th>
            </tr>
          </thead>
          <tbody>
            {searches.length === 0 ? (
              <tr>
                <td colSpan={4} className="admin-empty">
                  No searches recorded yet.
                </td>
              </tr>
            ) : (
              searches.map((row) => (
                <tr key={row.query}>
                  <td>{row.query}</td>
                  <td>{row.count}</td>
                  <td>{row.zeroResult}</td>
                  <td>{row.lastSeenAt.toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <h2 className="p3a-section-title">Configuration status</h2>
      <ConfigStatus />

      <h2 className="p3a-section-title">Export data (CSV)</h2>
      <div className="admin-panel p3a-export-panel">
        <ExportLinks />
        <p className="p3a-muted">
          Exports contain personal data (names, emails, messages). Download
          only when needed and store the files securely.
        </p>
      </div>
    </>
  );
}
