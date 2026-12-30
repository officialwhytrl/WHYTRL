import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { PrivacyActions } from "@/components/pages/Phase3Account";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy & your data",
  description:
    "See, export and delete the WHYTRL data matched to your account email.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/**
 * Privacy / data controls. Signed-out visitors are sent to login;
 * signed-in users see counts of records matched to their account
 * email, a JSON export, delete actions and a deletion-request form.
 */
export default async function AccountPrivacyPage() {
  const session = await auth();
  const user = session?.user;
  if (!user) {
    redirect("/login?callbackUrl=/account/privacy");
  }

  const db = getDb();
  const email = user.email ?? null;

  let enquiryCount = 0;
  let ticketCount = 0;
  let bookingCount = 0;
  let subscriberStatus: string | null = null;
  let deletionRequested = false;

  if (db && email) {
    const [enquiries, tickets, bookings, subscriber, deletion] =
      await Promise.all([
        db.enquiry.count({ where: { email } }),
        db.supportTicket.count({ where: { email } }),
        db.bookingRequest.count({ where: { email } }),
        db.newsletterSubscriber.findUnique({
          where: { email },
          select: { status: true },
        }),
        user.id
          ? db.accountDeletionRequest.findFirst({
              where: { userId: user.id, status: "REQUESTED" },
              select: { id: true },
            })
          : db.accountDeletionRequest.findFirst({
              where: { email, status: "REQUESTED" },
              select: { id: true },
            }),
      ]);
    enquiryCount = enquiries;
    ticketCount = tickets;
    bookingCount = bookings;
    subscriberStatus = subscriber?.status ?? null;
    deletionRequested = deletion !== null;
  }

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="page-main">
        <div className="wrap">
          <div className="page-hero">
            <p className="page-kicker">WHYTRL Account</p>
            <h1 className="page-title">Privacy &amp; your data</h1>
            <p className="page-lead">
              Records matched to {email ?? "your account"}, what you can
              export, and what you can delete.
            </p>
          </div>

          {!db ? (
            <section className="page-section prose">
              <p>
                The database is not configured yet, so there are no stored
                records to show, export or delete right now.
              </p>
            </section>
          ) : !email ? (
            <section className="page-section prose">
              <p>
                Your sign-in did not provide an email address, so records
                cannot be matched to your account here. Contact WHYTRL
                through the <Link href="/contact">contact page</Link> if you
                need help with your data.
              </p>
            </section>
          ) : (
            <>
              <section className="page-section">
                <h2>Your data at a glance</h2>
                <div className="card-grid">
                  <article className="info-card">
                    <h3>{enquiryCount}</h3>
                    <p>Enquiries matched to {email}</p>
                  </article>
                  <article className="info-card">
                    <h3>{ticketCount}</h3>
                    <p>Support tickets matched to {email}</p>
                  </article>
                  <article className="info-card">
                    <h3>{bookingCount}</h3>
                    <p>Consultation requests matched to {email}</p>
                  </article>
                  <article className="info-card">
                    <h3>
                      {subscriberStatus === "ACTIVE"
                        ? "Subscribed"
                        : subscriberStatus === "UNSUBSCRIBED"
                          ? "Unsubscribed"
                          : "Not subscribed"}
                    </h3>
                    <p>Newsletter status for {email}</p>
                  </article>
                </div>
                <p>
                  <a
                    className="btn small primary"
                    href="/api/account/privacy/export"
                    download
                  >
                    Download my data (JSON)
                  </a>
                </p>
              </section>

              <section className="page-section">
                <h2>Delete data</h2>
                <PrivacyActions
                  enquiryCount={enquiryCount}
                  ticketCount={ticketCount}
                  deletionRequested={deletionRequested}
                />
              </section>
            </>
          )}

          <section className="page-section prose">
            <h2>Cookies &amp; consent</h2>
            <p>
              WHYTRL uses essential cookies only — for sign-in, security and
              your language/theme choices. There are no advertising or
              tracking cookies to consent to. See the{" "}
              <Link href="/privacy">Privacy Policy</Link> for details.
            </p>
            <p>
              {subscriberStatus === "ACTIVE"
                ? "You are subscribed to the WHYTRL newsletter with this email. Newsletter messages include an unsubscribe link; using it stops future messages to this address."
                : subscriberStatus === "UNSUBSCRIBED"
                  ? "This email was subscribed before and is now unsubscribed, so newsletter messages are not sent to it."
                  : "This email is not subscribed to the WHYTRL newsletter. Signing up is always optional and separate from your account."}
            </p>
            <p>
              <Link href="/account">← Back to my account</Link>
              {" · "}
              <Link href="/account/sessions">Manage sessions</Link>
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
