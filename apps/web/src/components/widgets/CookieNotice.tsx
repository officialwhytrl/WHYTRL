"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";

const KEY = "whytrl-cookie-notice";

/** Honest cookie notice: WHYTRL uses essential cookies only. */
export function CookieNotice() {
  const { lang } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(window.localStorage.getItem(KEY) !== "dismissed");
    } catch {
      setVisible(false);
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    try {
      window.localStorage.setItem(KEY, "dismissed");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <div className="cookie-notice" role="region" aria-label={t(lang, "Cookie notice", "কুকি নোটিশ")}>
      <p>
        {t(
          lang,
          "WHYTRL uses essential cookies only — for sign-in, security and your language/theme choices. No advertising or tracking cookies.",
          "WHYTRL শুধু প্রয়োজনীয় কুকি ব্যবহার করে — সাইন-ইন, নিরাপত্তা ও ভাষা/থিম পছন্দের জন্য। বিজ্ঞাপন বা ট্র্যাকিং কুকি নেই।",
        )}{" "}
        <Link href="/privacy">{t(lang, "Privacy Policy", "গোপনীয়তা নীতি")}</Link>
      </p>
      <button type="button" className="btn small primary" onClick={dismiss}>
        {t(lang, "Got it", "বুঝেছি")}
      </button>
    </div>
  );
}
