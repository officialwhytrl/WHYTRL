import { getDb } from "@/lib/db";
import { features } from "@/lib/env";

export const dynamic = "force-dynamic";

export default async function AdminSecurityPage() {
  const db = getDb();

  const [events, audits] = db
    ? await Promise.all([
        db.securityEvent.findMany({
          orderBy: { createdAt: "desc" },
          take: 100,
        }),
        db.auditLog.findMany({
          orderBy: { createdAt: "desc" },
          take: 100,
          include: { actor: { select: { email: true, name: true } } },
        }),
      ])
    : [[], []];

  return (
    <>
      <h1>Security &amp; Audit</h1>
      <p className="admin-sub">
        Turnstile human verification:{" "}
        {features.turnstile ? "active" : "NOT configured"} · Google login:{" "}
        {features.googleAuth ? "configured" : "not configured"} · Microsoft
        login: {features.microsoftAuth ? "configured" : "not configured"}.
        IPs are stored only as one-way hashes.
      </p>

      <h2>Security events</h2>
      <div className="admin-panel" style={{ marginBottom: 28 }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Severity</th>
              <th>Path</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan={4} className="admin-empty">
                  No security events recorded yet.
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event.id}>
                  <td>{event.type}</td>
                  <td>
                    <span className="role-pill">{event.severity}</span>
                  </td>
                  <td>{event.path ?? "—"}</td>
                  <td>{event.createdAt.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <h2>Audit log</h2>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Action</th>
              <th>Actor</th>
              <th>Target</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {audits.length === 0 ? (
              <tr>
                <td colSpan={4} className="admin-empty">
                  No audit entries yet.
                </td>
              </tr>
            ) : (
              audits.map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.action}</td>
                  <td>{entry.actor?.email ?? entry.actor?.name ?? "system"}</td>
                  <td>{entry.target ?? "—"}</td>
                  <td>{entry.createdAt.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
