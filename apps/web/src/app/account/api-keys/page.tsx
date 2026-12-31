import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ApiKeysManager } from "@/components/pages/Phase4Account";

export const metadata: Metadata = {
  title: "Developer API keys",
  description: "Create and revoke WHYTRL developer API keys for the public API v1.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ApiKeysPage() {
  const session = await auth();
  const user = session?.user;
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="page-main">
        <div className="wrap">
          <div className="page-hero">
            <p className="page-kicker">WHYTRL Account · Developers</p>
            <h1 className="page-title">Developer API keys</h1>
            <p className="page-lead">
              {user
                ? "Keys for the public API v1 — higher rate limits, scoped to courses and/or products."
                : "Sign in with Google or Microsoft to create developer API keys for the public API v1."}
            </p>
          </div>
          {user ? (
            <ApiKeysManager />
          ) : (
            <section className="page-section prose">
              <p>
                <Link className="btn primary" href="/login?callbackUrl=/account/api-keys">
                  Sign in →
                </Link>{" "}
                <Link className="btn" href="/developers">
                  About the API
                </Link>
              </p>
              <p>
                The public API works without a key (120 requests/minute). A key
                raises your limit to 600/minute and is tied to your account, so
                you can revoke it any time.
              </p>
            </section>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
