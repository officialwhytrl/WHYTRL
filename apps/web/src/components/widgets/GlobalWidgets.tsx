"use client";

import { useEffect, useState } from "react";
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
import { applyA11y, readA11y } from "./AccessibilitySettings";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * Site-wide widgets mounted once in the root layout: command palette
 * (Ctrl/Cmd+K), site assistant, cookie notice, PWA service-worker
 * registration + install prompt, saved accessibility settings.
 * Hidden inside the admin panel to keep it clean.
 */
export function GlobalWidgets() {
  const { lang } = useLang();
  const pathname = usePathname();
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [installDismissed, setInstallDismissed] = useState(false);

  useEffect(() => {
    applyA11y(readA11y());
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // PWA is progressive enhancement; failure must not break the site.
      });
    }
    const onPrompt = (e: Event) => {
      e.preventDefault();
      // Do not cover content on arrival: only offer install after the
      // visitor has had time to read, and remember a dismissal for 30 days.
      try {
        const until = Number(localStorage.getItem("whytrl-install-dismissed-until") ?? 0);
        if (Date.now() < until) return;
      } catch { /* storage unavailable: still delay */ }
      const ev = e as BeforeInstallPromptEvent;
      window.setTimeout(() => setInstallEvent(ev), 30000);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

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
      <CookieNotice />
      {installEvent && !installDismissed && (
        <div className="install-prompt" role="region" aria-label={t(lang, "Install WHYTRL app", "WHYTRL অ্যাপ ইনস্টল করুন")}>
          <span>{t(lang, "Install WHYTRL for offline reading.", "অফলাইন পড়ার জন্য WHYTRL ইনস্টল করুন।")}</span>
          <button
            type="button"
            className="btn small primary"
            onClick={async () => {
              await installEvent.prompt();
              const choice = await installEvent.userChoice;
              if (choice.outcome === "accepted") setInstallEvent(null);
              else dismissInstall();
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
