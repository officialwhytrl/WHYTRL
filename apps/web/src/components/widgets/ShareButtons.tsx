"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";

/**
 * Share a page: copy link, WhatsApp, Facebook, X. No trackers.
 * The hrefs carry the complete page URL (filled in after hydration,
 * refreshed on route change) so copy-link-address, middle-click and
 * long-press all share the real page, not a bare sharer endpoint.
 */
export function ShareButtons({ title }: { title: string }) {
  const { lang } = useLang();
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);
  // Complete URL even in server-rendered HTML; the effect below then
  // swaps in the exact address-bar URL (query/hash included).
  const [pageUrl, setPageUrl] = useState(
    () =>
      `${(process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "")}${pathname}`,
  );

  useEffect(() => {
    setPageUrl(window.location.href);
  }, [pathname]);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl || window.location.href);
      setCopied(true);
    } catch {
      // clipboard unavailable
    }
  };

  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="share-buttons" aria-label={t(lang, "Share this page", "এই পেজ শেয়ার করুন")}>
      <span>{t(lang, "Share:", "শেয়ার:")}</span>
      <button type="button" onClick={copy}>
        {copied ? t(lang, "✓ Copied", "✓ কপি হয়েছে") : t(lang, "Copy link", "লিংক কপি")}
      </button>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${pageUrl}`)}`}
        target="_blank"
        rel="noopener"
      >
        WhatsApp
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener"
      >
        Facebook
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener"
      >
        X
      </a>
      <button type="button" onClick={() => window.print()}>
        {t(lang, "Print", "প্রিন্ট")}
      </button>
    </div>
  );
}
