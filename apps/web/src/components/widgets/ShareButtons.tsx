"use client";

import { useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";

/** Share a page: copy link, WhatsApp, Facebook, X. No trackers. */
export function ShareButtons({ title }: { title: string }) {
  const { lang } = useLang();
  const [copied, setCopied] = useState(false);

  const url = () => window.location.href;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="share-buttons" aria-label={t(lang, "Share this page", "এই পেজ শেয়ার করুন")}>
      <span>{t(lang, "Share:", "শেয়ার:")}</span>
      <button type="button" onClick={copy}>
        {copied ? t(lang, "✓ Copied", "✓ কপি হয়েছে") : t(lang, "Copy link", "লিংক কপি")}
      </button>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener"
        onClick={(e) => {
          e.preventDefault();
          window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url()}`)}`, "_blank", "noopener");
        }}
      >
        WhatsApp
      </a>
      <a
        href="https://www.facebook.com/sharer/sharer.php"
        target="_blank"
        rel="noopener"
        onClick={(e) => {
          e.preventDefault();
          window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`,
            "_blank",
            "noopener",
          );
        }}
      >
        Facebook
      </a>
      <a
        href="https://twitter.com/intent/tweet"
        target="_blank"
        rel="noopener"
        onClick={(e) => {
          e.preventDefault();
          window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url())}`,
            "_blank",
            "noopener",
          );
        }}
      >
        X
      </a>
      <button type="button" onClick={() => window.print()}>
        {t(lang, "Print", "প্রিন্ট")}
      </button>
    </div>
  );
}
