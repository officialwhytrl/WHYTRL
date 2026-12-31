import { getDb } from "@/lib/db";
import { ApplicationsList } from "@/components/admin/Phase4Admin";

export const dynamic = "force-dynamic";

export default async function AdminApplicationsPage() {
  const db = getDb();
  if (!db) {
    return (
      <>
        <h1>Applications</h1>
        <p className="admin-sub">
          Database is not configured yet. Set DATABASE_URL and run the
          migrations — see docs/DEPLOYMENT.md.
        </p>
      </>
    );
  }
  const applications = await db.application.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  const fresh = applications.filter((a) => a.status === "NEW").length;
  return (
    <>
      <h1>Applications</h1>
      <p className="admin-sub">
        {applications.length} shown, {fresh} new. Career entries are general
        introductions — no open role is implied. Partner entries start a
        conversation; nothing is agreed until it is in writing.
      </p>
      <ApplicationsList
        applications={applications.map((a) => ({
          id: a.id,
          kind: a.kind,
          name: a.name,
          email: a.email,
          area: a.area,
          message: a.message,
          portfolioUrl: a.portfolioUrl,
          lang: a.lang,
          status: a.status,
          adminNote: a.adminNote,
          createdAt: a.createdAt.toISOString(),
        }))}
      />
    </>
  );
}
