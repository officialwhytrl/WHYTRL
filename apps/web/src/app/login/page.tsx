import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth, configuredProviders } from "@/lib/auth";
import { env } from "@/lib/env";
import { LoginPanel } from "@/components/auth/LoginPanel";
import { BackHomeLink, LoginError, LoginHeading, LoginNotConfigured } from "@/components/auth/AuthCopy";

export const metadata: Metadata = {
  title: "Log in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function safeCallbackUrl(value: string | undefined): string {
  if (!value) return "/admin";
  // Only same-site relative paths — never open-redirect to another origin.
  if (!value.startsWith("/") || value.startsWith("//")) return "/admin";
  return value;
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const params = await searchParams;
  const callbackUrl = safeCallbackUrl(params.callbackUrl);

  const session = await auth();
  if (session?.user) redirect(callbackUrl);

  const providers = configuredProviders.map((p) => ({ id: p.id, name: p.name }));

  return (
    <main id="main-content" className="auth-shell">
      <div className="auth-card">
        <Link className="brand" href="/" aria-label="WHYTRL home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/brand/whytrl-logo.jpg"
            alt="WHYTRL logo — interlocking blue and silver W"
            width={601}
            height={480}
            decoding="async"
          />
          <span>
            <span className="bname">WHYTRL</span>
            <span className="bsub">Why Technology And Research Labs</span>
          </span>
        </Link>

        <LoginHeading />

        {params.error ? <LoginError /> : null}

        {providers.length === 0 ? (
          <LoginNotConfigured />
        ) : (
          <LoginPanel
            providers={providers}
            turnstileSiteKey={env.turnstileSiteKey}
            callbackUrl={callbackUrl}
          />
        )}


        <BackHomeLink />
      </div>
    </main>
  );
}
