import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SecurityManager } from "@/components/pages/Phase4Account";

export const metadata: Metadata = {
  title: "Account security",
  description: "Two-factor authentication (TOTP) for your WHYTRL account.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AccountSecurityPage() {
  const session = await auth();
  const user = session?.user;
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="page-main">
        <div className="wrap">
          <div className="page-hero">
            <p className="page-kicker">WHYTRL Account · Security</p>
            <h1 className="page-title">Account security</h1>
            <p className="page-lead">
              {user
                ? "Two-factor authentication with an authenticator app, plus recovery codes."
                : "Sign in with Google or Microsoft to manage two-factor authentication."}
            </p>
          </div>
          {user ? (
            <SecurityManager />
          ) : (
            <section className="page-section prose">
              <p>
                <Link className="btn primary" href="/login?callbackUrl=/account/security">
                  Sign in →
                </Link>{" "}
                <Link className="btn" href="/security">
                  How WHYTRL protects you
                </Link>
              </p>
              <p>
                WHYTRL sign-in already uses your Google or Microsoft account.
                Two-factor authentication adds an authenticator-app code on top,
                and admin accounts are asked for a fresh code once per session.
              </p>
            </section>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
