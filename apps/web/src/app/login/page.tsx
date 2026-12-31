import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth, configuredProviders } from "@/lib/auth";
import { env, features } from "@/lib/env";
import { LoginPanel } from "@/components/auth/LoginPanel";

export const metadata: Metadata = {
  title: "Log in — WHYTRL",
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
    <main className="auth-shell">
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

        <h1>Welcome back</h1>
        <p>
          Sign in with your Google or Microsoft account. WHYTRL never sees or
          stores your password.
        </p>

        {params.error ? (
          <div className="auth-error" role="alert">
            Sign-in could not be completed. Please try again, or contact{" "}
            <a href="mailto:officialwhytrl@gmail.com">
              officialwhytrl@gmail.com
            </a>
            .
          </div>
        ) : null}

        {providers.length === 0 ? (
          <div className="auth-setup">
            Login is not configured yet. The site owner needs to set the
            Google/Microsoft OAuth environment variables — see
            docs/DEPLOYMENT.md.
          </div>
        ) : (
          <LoginPanel
            providers={providers}
            turnstileSiteKey={env.turnstileSiteKey}
            callbackUrl={callbackUrl}
          />
        )}

        {!features.turnstile ? (
          <p className="auth-note">
            Note for the site owner: Cloudflare Turnstile keys are not set, so
            human verification is inactive outside production.
          </p>
        ) : null}

        <p className="auth-note">
          <Link href="/">← Back to whytrl home</Link>
        </p>
      </div>
    </main>
  );
}
