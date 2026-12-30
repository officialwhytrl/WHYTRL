import { getDb } from "@/lib/db";
import { EnquiryStatusSelect } from "@/components/admin/AdminControls";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const db = getDb();

  if (!db) {
    return (
      <>
        <h1>Enquiries</h1>
        <p className="admin-sub">Database is not configured yet.</p>
      </>
    );
  }

  const enquiries = await db.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <>
      <h1>Enquiries</h1>
      <p className="admin-sub">
        Project briefs and course enquiries from the website. Every submission
        passed Turnstile human verification, honeypot and rate-limit checks.
      </p>

      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>From</th>
              <th>Request</th>
              <th>Message</th>
              <th>Status</th>
              <th>Received</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan={5} className="admin-empty">
                  No enquiries yet.
                </td>
              </tr>
            ) : (
              enquiries.map((enquiry) => (
                <tr key={enquiry.id}>
                  <td>
                    <b>{enquiry.name}</b>
                    <br />
                    {enquiry.email ?? ""}
                    {enquiry.phone ? (
                      <>
                        <br />
                        {enquiry.phone}
                      </>
                    ) : null}
                  </td>
                  <td>
                    {enquiry.type}
                    {enquiry.courseName ? (
                      <>
                        <br />
                        Course: {enquiry.courseName}
                      </>
                    ) : null}
                    <br />
                    <small>{enquiry.timeline}</small>
                  </td>
                  <td style={{ maxWidth: 360, whiteSpace: "pre-wrap" }}>
                    {enquiry.message}
                  </td>
                  <td>
                    <EnquiryStatusSelect
                      id={enquiry.id}
                      status={enquiry.status}
                    />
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
