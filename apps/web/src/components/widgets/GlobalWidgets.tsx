"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import dynamic from "next/dynamic";

// Lazy-loaded: the palette and the FIDARAR AI site assistant are not needed
// for first paint, so they ship in separate chunks loaded after hydration.
const CommandPalette = dynamic(
  () => import("./CommandPalette").then((m) => m.CommandPalette),
  { ssr: false },
);
const AssistantWidget = dynamic(
  () => import("./AssistantWidget").then((m) => m.AssistantWidget),
  { ssr: false },
);
import { CookieNotice } from "./CookieNotice";
import { promptInstall, useInstallState } from "./InstallApp";
import { applyA11y, readA11y } from "./AccessibilitySettings";

/**
 * Site-wide widgets mounted once in the root layout: command palette
 * (Ctrl/Cmd+K), site assistant, cookie notice, PWA service-worker
 * registration + install prompt, saved accessibility settings.
 * Hidden inside the admin panel to keep it clean.
 */
export function GlobalWidgets() {
  const { lang } = useLang();
  const pathname = usePathname();
  // Shared install state (single beforeinstallprompt listener in
  // InstallApp.tsx): the banner, header menu and footer all use the
  // same deferred prompt. The banner is only a delayed nudge — the
  // permanent path is the "Install app" menu item.
  const { canPrompt, installed } = useInstallState();
  const [bannerReady, setBannerReady] = useState(false);
  const [installDismissed, setInstallDismissed] = useState(false);
  // Assume the cookie notice may show until it reports otherwise, so
  // the install prompt never overlaps it: cookie first, then install.
  const [cookieVisible, setCookieVisible] = useState(true);
  const onCookieVisibility = useCallback((visible: boolean) => {
    setCookieVisible(visible);
  }, []);

  useEffect(() => {
    applyA11y(readA11y());
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // PWA is progressive enhancement; failure must not break the site.
      });
    }
  }, []);

  useEffect(() => {
    if (!canPrompt || installed) return;
    // Do not cover content on arrival: only offer install after the
    // visitor has had time to read, and remember a dismissal for 30 days.
    // (The menu item stays available even while the banner is dismissed.)
    try {
      const until = Number(localStorage.getItem("whytrl-install-dismissed-until") ?? 0);
      if (Date.now() < until) return;
    } catch { /* storage unavailable: still delay */ }
    const id = window.setTimeout(() => setBannerReady(true), 30000);
    return () => window.clearTimeout(id);
  }, [canPrompt, installed]);

  const dismissInstall = () => {
    setInstallDismissed(true);
    try {
      localStorage.setItem(
        "whytrl-install-dismissed-until",
        String(Date.now() + 30 * 24 * 60 * 60 * 1000),
      );
    } catch { /* ignore */ }
  };

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <CommandPalette />
      <AssistantWidget />
      <CookieNotice onVisibilityChange={onCookieVisibility} />
      {bannerReady && canPrompt && !installed && !installDismissed && !cookieVisible && (
        <div className="install-prompt" role="region" aria-live="polite" aria-label={t(lang, "Install WHYTRL app", "WHYTRL অ্যাপ ইনস্টল করুন")}>
          <span>{t(lang, "Install WHYTRL for offline reading.", "অফলাইন পড়ার জন্য WHYTRL ইনস্টল করুন।")}</span>
          <button
            type="button"
            className="btn small primary"
            onClick={async () => {
              const outcome = await promptInstall();
              if (outcome === "dismissed") dismissInstall();
            }}
          >
            {t(lang, "Install", "ইনস্টল")}
          </button>
          <button type="button" className="btn small" onClick={dismissInstall}>
            {t(lang, "Not now", "এখন নয়")}
          </button>
        </div>
      )}
    </>
  );
}
