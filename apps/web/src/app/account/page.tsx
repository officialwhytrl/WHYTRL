import type { Metadata } from "next";
import Link from "next/link";
import { auth, signOut } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { hasRole } from "@whytrl/shared";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "My account",
  description: "Your WHYTRL account: profile, role and enquiries.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/**
 * Account page. Signed-out visitors get a login call-to-action;
 * signed-in users see profile, role, their own enquiries (matched by
 * session email) and admin access when their role allows it.
 */
export default async function AccountPage() {
  const session = await auth();
  const user = session?.user;

  let enquiries: {
    id: string;
    type: string;
    courseName: string | null;
    status: string;
    createdAt: Date;
  }[] = [];
  const db = getDb();
  let tickets: { id: string; reference: string; subject: string; status: string; createdAt: Date }[] = [];
  if (user?.email && db) {
    tickets = await db.supportTicket.findMany({
      where: { OR: [{ email: user.email.toLowerCase() }, { userId: user.id }] },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: { id: true, reference: true, subject: true, status: true, createdAt: true },
    }).catch(() => []);
    enquiries = await db.enquiry.findMany({
      where: { email: user.email },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: { id: true, type: true, courseName: true, status: true, createdAt: true },
    });
  }

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="page-main">
        <div className="wrap">
          <div className="page-hero">
            <p className="page-kicker">WHYTRL Account</p>
            <h1 className="page-title">{user ? "My account" : "Sign in to WHYTRL"}</h1>
            <p className="page-lead">
              {user
                ? "Your profile, role and enquiries in one place."
                : "Sign in with Google or Microsoft to see your profile, role and enquiries."}
            </p>
          </div>

          {!user && (
            <section className="page-section prose">
              <p>
                <Link className="btn primary" href="/login?callbackUrl=/account">
                  Sign in →
                </Link>{" "}
                <Link className="btn" href="/saved">
                  Saved courses & products
                </Link>
              </p>
              <p>
                No password to remember: WHYTRL uses your existing Google or
                Microsoft account, protected by human verification.
              </p>
            </section>
          )}

          {user && (
            <>
              <div className="card-grid">
                <article className="info-card">
                  <h2>Profile</h2>
                  {user.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.image} alt={`${user.name ?? "WHYTRL user"} profile photo`} width={64} height={64} decoding="async" className="account-avatar" />
                  )}
                  <p>
                    <b>{user.name ?? "WHYTRL user"}</b>
                    <br />
                    {user.email}
                  </p>
                  <p>
                    Role: <span className="role-pill">{user.role}</span>
                  </p>
                  <form
                    action={async () => {
                      "use server";
                      await signOut({ redirectTo: "/" });
                    }}
                  >
                    <button type="submit" className="btn small">
                      Sign out
                    </button>
                  </form>
                </article>
                <article className="info-card">
                  <h2>Quick links</h2>
                  <ul className="sitemap-list">
                    <li><Link href="/saved">Saved courses & products</Link></li>
                    <li><Link href="/courses">Our Courses</Link></li>
                    <li><Link href="/products">Products</Link></li>
                    <li><Link href="/contact">Start a project</Link></li>
                    <li><Link href="/support/tickets">Support tickets</Link></li>
                    <li><Link href="/book">Book a consultation</Link></li>
                    <li><Link href="/account/privacy">Privacy center</Link></li>
                    <li><Link href="/account/sessions">Sessions</Link></li>
                    <li><Link href="/account/api-keys">Developer API keys</Link></li>
                    <li><Link href="/account/security">Account security (2FA)</Link></li>
                    {hasRole(user.role, "ADMIN") && (
                      <li><Link href="/admin">Admin panel</Link></li>
                    )}
                  </ul>
                </article>
              </div>
              <section className="page-section">
                <h2>Your enquiries</h2>
                {enquiries.length === 0 ? (
                  <p>
                    No enquiries matched to {user.email} yet. Send one from the{" "}
                    <Link href="/contact">contact page</Link> using this email and
                    it will appear here.
                  </p>
                ) : (
                  <div className="card-grid">
                    {enquiries.map((e) => (
                      <article key={e.id} className="info-card">
                        <p className="launcher-status">{e.status}</p>
                        <h3>{e.courseName ?? e.type}</h3>
                        <p>
                          <small>{e.createdAt.toLocaleDateString()}</small>
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </section>
              <section className="page-section">
                <h2>Your support tickets</h2>
                {tickets.length === 0 ? (
                  <p>No tickets yet. Open one from the <Link href="/support/tickets">support tickets page</Link>.</p>
                ) : (
                  <div className="card-grid">
                    {tickets.map((ticket) => (
                      <article key={ticket.id} className="info-card">
                        <p className="launcher-status">{ticket.status} · {ticket.reference}</p>
                        <h3>{ticket.subject}</h3>
                        <p><small>{ticket.createdAt.toLocaleDateString()}</small></p>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
