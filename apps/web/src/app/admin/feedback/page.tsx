import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminFeedbackPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Page feedback</h1>
        <p className="admin-sub">Database is not configured yet.</p>
      </>
    );
  }
  const feedback = await db.pageFeedback.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  const helpful = feedback.filter((f) => f.helpful).length;
  return (
    <>
      <h1>Page feedback</h1>
      <p className="admin-sub">
        “Was this page helpful?” votes: {helpful} yes, {feedback.length - helpful} no,
        of {feedback.length} shown.
      </p>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr><th>Page</th><th>Helpful</th><th>Comment</th><th>Language</th><th>Received</th></tr>
          </thead>
          <tbody>
            {feedback.length === 0 ? (
              <tr><td colSpan={5} className="admin-empty">No feedback yet.</td></tr>
            ) : (
              feedback.map((f) => (
                <tr key={f.id}>
                  <td>{f.path}</td>
                  <td>{f.helpful ? "Yes" : "No"}</td>
                  <td style={{ maxWidth: 360, whiteSpace: "pre-wrap" }}>{f.comment ?? ""}</td>
                  <td>{f.lang}</td>
                  <td>{f.createdAt.toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
