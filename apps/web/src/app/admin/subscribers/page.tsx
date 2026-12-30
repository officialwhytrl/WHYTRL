import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminSubscribersPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Newsletter subscribers</h1>
        <p className="admin-sub">Database is not configured yet.</p>
      </>
    );
  }
  const subscribers = await db.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
    take: 500,
  });
  const active = subscribers.filter((s) => s.status === "ACTIVE").length;
  return (
    <>
      <h1>Newsletter subscribers</h1>
      <p className="admin-sub">
        {active} active of {subscribers.length} total. Stored only — sending
        needs an email provider (see docs/DEPLOYMENT.md). Unsubscribe tokens
        are stored hashed and never shown here.
      </p>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr><th>Email</th><th>Language</th><th>Source</th><th>Status</th><th>Joined</th></tr>
          </thead>
          <tbody>
            {subscribers.length === 0 ? (
              <tr><td colSpan={5} className="admin-empty">No subscribers yet.</td></tr>
            ) : (
              subscribers.map((s) => (
                <tr key={s.id}>
                  <td>{s.email}</td>
                  <td>{s.lang}</td>
                  <td>{s.source}</td>
                  <td>{s.status}</td>
                  <td>{s.createdAt.toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
