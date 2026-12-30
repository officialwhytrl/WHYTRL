import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Access denied — WHYTRL",
  robots: { index: false, follow: false },
};

export default function UnauthorizedPage() {
  return (
    <main className="auth-shell">
      <div className="auth-card">
        <h1>Access denied</h1>
        <p>
          Your account does not have permission to open the WHYTRL admin panel.
          If you believe this is a mistake, contact{" "}
          <a href="mailto:officialwhytrl@gmail.com">officialwhytrl@gmail.com</a>.
        </p>
        <p className="auth-note">
          <Link href="/">← Back to WHYTRL home</Link>
        </p>
      </div>
    </main>
  );
}
