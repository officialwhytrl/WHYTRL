import type { Metadata } from "next";
import { BackHomeLink, UnauthorizedCopy } from "@/components/auth/AuthCopy";

export const metadata: Metadata = {
  title: "Access denied",
  robots: { index: false, follow: false },
};

export default function UnauthorizedPage() {
  return (
    <main id="main-content" className="auth-shell">
      <div className="auth-card">
        <UnauthorizedCopy />
        <BackHomeLink />
      </div>
    </main>
  );
}
