import {
  BannerSettingsForm,
  type BannerInitial,
} from "@/components/admin/Phase3Admin";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

function parseBanner(value: unknown): BannerInitial {
  const fallback: BannerInitial = {
    textEn: "",
    textBn: "",
    href: "",
    active: false,
    expiresAt: "",
  };
  if (!value || typeof value !== "object") return fallback;
  const v = value as Record<string, unknown>;
  return {
    textEn: typeof v.textEn === "string" ? v.textEn : "",
    textBn: typeof v.textBn === "string" ? v.textBn : "",
    href: typeof v.href === "string" ? v.href : "",
    active: v.active === true,
    expiresAt: typeof v.expiresAt === "string" ? v.expiresAt : "",
  };
}

export default async function AdminSettingsPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Site settings</h1>
        <p className="admin-sub">
          Database is not configured yet. Set DATABASE_URL and run the
          migrations — see docs/DEPLOYMENT.md.
        </p>
      </>
    );
  }

  const [bannerRow, deletionRequests] = await Promise.all([
    db.siteSetting.findUnique({ where: { key: "banner" } }),
    db.accountDeletionRequest.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
      select: {
        id: true,
        email: true,
        reason: true,
        status: true,
        createdAt: true,
      },
    }),
  ]);

  return (
    <>
      <h1>Site settings</h1>
      <p className="admin-sub">
        Announcement banner shown across the public site, and account
        deletion requests from users.
      </p>

      <BannerSettingsForm initial={parseBanner(bannerRow?.value)} />

      <h2 className="p3a-section-title">Account deletion requests</h2>
      <p className="admin-sub">
        Read-only list. Requests are not actioned from this page yet —
        verify the person, then handle the deletion through your database
        process and record what was done.
      </p>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Requested</th>
            </tr>
          </thead>
          <tbody>
            {deletionRequests.length === 0 ? (
              <tr>
                <td colSpan={4} className="admin-empty">
                  No account deletion requests.
                </td>
              </tr>
            ) : (
              deletionRequests.map((request) => (
                <tr key={request.id}>
                  <td>{request.email}</td>
                  <td className="p3a-message-cell">{request.reason ?? "—"}</td>
                  <td>
                    <span className="role-pill">{request.status}</span>
                  </td>
                  <td>{request.createdAt.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
