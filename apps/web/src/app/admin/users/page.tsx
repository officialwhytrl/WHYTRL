import { getDb } from "@/lib/db";
import { getSessionUser } from "@/lib/authz";
import { RoleSelect } from "@/components/admin/AdminControls";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const actor = await getSessionUser();
  const db = getDb();

  if (!db) {
    return (
      <>
        <h1>Users &amp; Roles</h1>
        <p className="admin-sub">Database is not configured yet.</p>
      </>
    );
  }

  const users = await db.user.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      accounts: { select: { provider: true } },
    },
  });

  const canManageRoles = actor?.role === "SUPER_ADMIN";

  return (
    <>
      <h1>Users &amp; Roles</h1>
      <p className="admin-sub">
        {canManageRoles
          ? "You are a SUPER_ADMIN and can change roles. Changes are audit-logged."
          : "Only SUPER_ADMIN accounts can change roles."}{" "}
        New Google/Microsoft sign-ins start as USER; ADMIN_EMAILS accounts are
        promoted to SUPER_ADMIN automatically.
      </p>

      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Provider</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="admin-empty">
                  No users yet.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <b>{user.name ?? "—"}</b>
                    <br />
                    {user.email ?? "—"}
                  </td>
                  <td>
                    {user.accounts.map((a) => a.provider).join(", ") || "—"}
                  </td>
                  <td>
                    <RoleSelect
                      userId={user.id}
                      role={user.role}
                      disabled={!canManageRoles || user.id === actor?.id}
                    />
                  </td>
                  <td>{user.createdAt.toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
