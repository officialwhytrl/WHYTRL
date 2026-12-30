import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import {
  RevokeOthersButton,
  RevokeSessionButton,
} from "@/components/pages/Phase3Account";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "Sessions",
  description: "See and revoke the signed-in sessions on your WHYTRL account.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/**
 * Session management. Database sessions are listed by expiry and a
 * short id suffix only — session tokens are never fetched or shown.
 * The stored record has no device/browser fields, so the current
 * session cannot be reliably identified here, and the page says so.
 */
export default async function AccountSessionsPage() {
  const session = await auth();
  const user = session?.user;
  if (!user) {
    redirect("/login?callbackUrl=/account/sessions");
  }

  const db = getDb();
  const sessions =
    db && user.id
      ? await db.session.findMany({
          where: { userId: user.id },
          orderBy: { expires: "desc" },
          select: { id: true, expires: true },
        })
      : null;
  const now = new Date();
  const activeCount =
    sessions?.filter((s) => s.expires > now).length ?? 0;

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="page-main">
        <div className="wrap">
          <div className="page-hero">
            <p className="page-kicker">WHYTRL Account</p>
            <h1 className="page-title">Sessions</h1>
            <p className="page-lead">
              Signed-in sessions stored for your account, and how to revoke
              them.
            </p>
          </div>

          <section className="page-section">
            {!db ? (
              <div className="prose">
                <p>
                  The database is not configured yet, so sign-in currently
                  uses a token stored in your browser (a JWT session)
                  instead of a server-side session record. There is nothing
                  stored on the server to list or revoke individually —
                  signing out on a device ends the session on that device.
                </p>
                <p>
                  <Link href="/account">← Back to my account</Link>
                </p>
              </div>
            ) : !user.id ? (
              <div className="prose">
                <p>
                  Your current sign-in does not include an account id, so
                  stored sessions cannot be matched to you here. Signing
                  out and back in usually fixes this.
                </p>
                <p>
                  <Link href="/account">← Back to my account</Link>
                </p>
              </div>
            ) : (
              <>
                <p className="p3a-muted">
                  {sessions && sessions.length > 0
                    ? `${sessions.length} stored session${sessions.length === 1 ? "" : "s"}, ${activeCount} not yet expired. `
                    : "No stored sessions found for your account. "}
                  Stored sessions record only an expiry time — no device,
                  browser or location — so this page cannot reliably tell
                  which one is the session you are using right now. If you
                  revoke the session you are currently using, you will be
                  signed out.
                </p>

                {sessions && sessions.length > 0 ? (
                  <div className="admin-panel">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Session</th>
                          <th>Expires</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sessions.map((s) => {
                          const expired = s.expires <= now;
                          return (
                            <tr key={s.id}>
                              <td>
                                <code>…{s.id.slice(-6)}</code>
                              </td>
                              <td>{s.expires.toLocaleString()}</td>
                              <td>
                                <span className="role-pill">
                                  {expired ? "EXPIRED" : "ACTIVE"}
                                </span>
                              </td>
                              <td>
                                <RevokeSessionButton
                                  sessionId={s.id}
                                  disabled={expired}
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : null}

                {activeCount > 1 ? (
                  <div className="p3a-stack">
                    <RevokeOthersButton />
                    <p className="p3a-muted">
                      Revoking other sessions signs those devices out the
                      next time they contact WHYTRL.
                    </p>
                  </div>
                ) : null}

                <p>
                  <Link href="/account">← Back to my account</Link>
                  {" · "}
                  <Link href="/account/privacy">Privacy &amp; your data</Link>
                </p>
              </>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
