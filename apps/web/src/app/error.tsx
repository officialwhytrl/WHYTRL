"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLang } from "@/lib/language";
import { t } from "@/lib/i18n";

/** Route error boundary: never show the default Next.js error page. */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang } = useLang();
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main id="main-content" className="auth-shell">
      <div className="auth-card">
        <h1>{t(lang, "Something went wrong", "কিছু একটা ভুল হয়েছে")}</h1>
        <p>
          {t(
            lang,
            "This page could not be loaded. Try again, or go back home — if it keeps happening, tell us through the contact page.",
            "এই পেজটি লোড করা যায়নি। আবার চেষ্টা করুন, অথবা হোমে ফিরে যান — বারবার হলে যোগাযোগ পেজ দিয়ে আমাদের জানান।",
          )}
        </p>
        <p className="auth-note">
          <button type="button" className="btn primary" onClick={reset}>
            {t(lang, "Try again", "আবার চেষ্টা করুন")}
          </button>{" "}
          <Link href="/">{t(lang, "← Back to WHYTRL home", "← WHYTRL হোমে ফিরে যান")}</Link>
        </p>
      </div>
    </main>
  );
}
