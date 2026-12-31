"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { lockBodyScroll } from "./ScrollReveal";

/**
 * Shared PWA install state — ONE beforeinstallprompt listener for the
 * whole site. The header (desktop nav + mobile hamburger menu), the
 * footer link and the delayed install banner all read from this store,
 * so they always share the same deferred prompt and installed state.
 */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export interface InstallState {
  /** A deferred native install prompt is ready to show. */
  canPrompt: boolean;
  /** Already running as an installed app (standalone display mode). */
  installed: boolean;
  /** iOS Safari: no beforeinstallprompt — needs manual instructions. */
  ios: boolean;
}

const SERVER_STATE: InstallState = { canPrompt: false, installed: false, ios: false };

let state: InstallState = SERVER_STATE;
let deferred: BeforeInstallPromptEvent | null = null;
let initialised = false;
const listeners = new Set<() => void>();

function setState(patch: Partial<InstallState>) {
  const next = { ...state, ...patch };
  if (
    next.canPrompt === state.canPrompt &&
    next.installed === state.installed &&
    next.ios === state.ios
  ) {
    return;
  }
  state = next;
  listeners.forEach((fn) => fn());
}

function detectInstalled(): boolean {
  if (window.matchMedia("(display-mode: standalone)").matches) return true;
  // iOS Safari home-screen apps report navigator.standalone instead.
  return (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function detectIos(): boolean {
  const ua = window.navigator.userAgent;
  if (/iphone|ipad|ipod/i.test(ua)) return true;
  // iPadOS 13+ reports as Macintosh but has touch points.
  return /macintosh/i.test(ua) && window.navigator.maxTouchPoints > 1;
}

function ensureInit() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;

  setState({ installed: detectInstalled(), ios: detectIos() });

  window.addEventListener("beforeinstallprompt", (e) => {
    // Keep the event so the menu/footer/banner can offer install at a
    // moment the visitor chooses, instead of the browser's own timing.
    e.preventDefault();
    deferred = e as BeforeInstallPromptEvent;
    setState({ canPrompt: true });
  });

  window.addEventListener("appinstalled", () => {
    deferred = null;
    setState({ canPrompt: false, installed: true });
  });

  const mq = window.matchMedia("(display-mode: standalone)");
  const onModeChange = () => setState({ installed: detectInstalled() });
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", onModeChange);
  }
}

function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function getSnapshot(): InstallState {
  return state;
}

function getServerSnapshot(): InstallState {
  return SERVER_STATE;
}

/** Live install state, shared by header, footer and banner. */
export function useInstallState(): InstallState {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(() => {
    ensureInit();
  }, []);
  return snapshot;
}

/**
 * Show the native install dialog from the deferred prompt.
 * The deferred event is single-use, so it is cleared either way.
 */
export async function promptInstall(): Promise<"accepted" | "dismissed" | "unavailable"> {
  ensureInit();
  if (!deferred) return "unavailable";
  const ev = deferred;
  deferred = null;
  setState({ canPrompt: false });
  try {
    await ev.prompt();
    const choice = await ev.userChoice;
    if (choice.outcome === "accepted") {
      setState({ installed: true });
      return "accepted";
    }
    return "dismissed";
  } catch {
    return "dismissed";
  }
}

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="install-icon"
    >
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4 21h16" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="install-icon"
    >
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="install-icon"
    >
      <path d="M12 15V3" />
      <path d="m7 8 5-5 5 5" />
      <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
    </svg>
  );
}

export type InstallVariant = "nav" | "mobile" | "footer";

/**
 * Permanent "Install app" menu item.
 * - Android/desktop Chrome with a deferred prompt: native install dialog.
 * - iOS Safari (no beforeinstallprompt): Share → Add to Home Screen steps.
 * - Other browsers without a ready prompt: browser-menu instructions.
 * - Already installed: disabled "Installed" state.
 */
export function InstallAppButton({
  variant,
  onAction,
}: {
  variant: InstallVariant;
  /** Called when the item is activated (e.g. close the mobile menu). */
  onAction?: () => void;
}) {
  const { lang } = useLang();
  const { canPrompt, installed, ios } = useInstallState();
  const [helpOpen, setHelpOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const closeHelp = useCallback(() => {
    setHelpOpen(false);
    // Return focus to the trigger; if it is no longer visible (the
    // mobile menu closed behind the modal), fall back to the burger
    // button, then the brand link, so focus is never lost to <body>.
    const trigger = triggerRef.current;
    const visible = (el: HTMLElement | null | undefined) =>
      Boolean(el && document.contains(el) && el.getClientRects().length > 0);
    if (visible(trigger)) {
      trigger?.focus({ preventScroll: true });
    } else {
      const fallback =
        document.querySelector<HTMLElement>(".burger") ??
        document.querySelector<HTMLElement>(".brand");
      if (visible(fallback)) fallback?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    if (!helpOpen) return;
    const unlock = lockBodyScroll();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeHelp();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlock();
    };
  }, [helpOpen, closeHelp]);

  const className = `install-btn install-btn-${variant}`;

  if (installed) {
    return (
      <button type="button" className={`${className} is-installed`} disabled aria-disabled="true">
        <CheckIcon />
        {t(lang, "Installed", "ইনস্টল করা আছে")}
      </button>
    );
  }

  const onClick = async () => {
    onAction?.();
    if (canPrompt) {
      const outcome = await promptInstall();
      if (outcome !== "unavailable") return;
    }
    // iOS Safari, or a browser that has not offered a prompt (yet):
    // show the manual steps instead of doing nothing.
    setHelpOpen(true);
  };

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className={className}
        aria-haspopup="dialog"
        onClick={onClick}
      >
        <DownloadIcon />
        {t(lang, "Install app", "অ্যাপ ইনস্টল করুন")}
      </button>
      {helpOpen &&
        createPortal(
          <div
            className="install-modal-backdrop"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeHelp();
            }}
          >
            <div
              className="install-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onKeyDown={(e) => {
                if (e.key !== "Tab") return;
                const focusables = e.currentTarget.querySelectorAll<HTMLElement>(
                  "button:not([disabled]), a[href]",
                );
                if (focusables.length === 0) return;
                const first = focusables[0]!;
                const last = focusables[focusables.length - 1]!;
                if (e.shiftKey && document.activeElement === first) {
                  e.preventDefault();
                  last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                  e.preventDefault();
                  first.focus();
                }
              }}
            >
              <button
                type="button"
                ref={closeRef}
                className="install-modal-close"
                aria-label={t(lang, "Close", "বন্ধ করুন")}
                onClick={closeHelp}
              >
                ✕
              </button>
              <h2 id={titleId}>{t(lang, "Install the WHYTRL app", "WHYTRL অ্যাপ ইনস্টল করুন")}</h2>
              {ios ? (
                <>
                  <p>
                    {t(
                      lang,
                      "On iPhone and iPad, add WHYTRL to your Home Screen from Safari:",
                      "iPhone ও iPad-এ Safari থেকে WHYTRL হোম স্ক্রিনে যোগ করুন:",
                    )}
                  </p>
                  <ol className="install-steps">
                    <li>
                      <ShareIcon />
                      {t(
                        lang,
                        "Tap the Share button in Safari's toolbar.",
                        "Safari-র টুলবারে Share বোতামে ট্যাপ করুন।",
                      )}
                    </li>
                    <li>
                      {t(
                        lang,
                        "Scroll down and tap “Add to Home Screen”.",
                        "নিচে স্ক্রল করে “Add to Home Screen”-এ ট্যাপ করুন।",
                      )}
                    </li>
                    <li>
                      {t(
                        lang,
                        "Tap “Add” — WHYTRL will open like an app from your Home Screen.",
                        "“Add”-এ ট্যাপ করুন — WHYTRL হোম স্ক্রিন থেকে অ্যাপের মতো খুলবে।",
                      )}
                    </li>
                  </ol>
                </>
              ) : (
                <>
                  <p>
                    {t(
                      lang,
                      "Your browser has not offered the one-tap install yet. You can still install WHYTRL from the browser menu:",
                      "আপনার ব্রাউজার এখনো এক-ট্যাপে ইনস্টলের সুযোগ দেয়নি। ব্রাউজারের মেনু থেকে WHYTRL ইনস্টল করতে পারেন:",
                    )}
                  </p>
                  <ol className="install-steps">
                    <li>
                      {t(
                        lang,
                        "Open your browser menu (⋮ or ☰).",
                        "ব্রাউজারের মেনু খুলুন (⋮ বা ☰)।",
                      )}
                    </li>
                    <li>
                      {t(
                        lang,
                        "Tap “Install app” or “Add to Home screen”.",
                        "“Install app” বা “Add to Home screen”-এ ট্যাপ করুন।",
                      )}
                    </li>
                    <li>
                      {t(
                        lang,
                        "Confirm — WHYTRL will open like an app.",
                        "নিশ্চিত করুন — WHYTRL অ্যাপের মতো খুলবে।",
                      )}
                    </li>
                  </ol>
                </>
              )}
              <button type="button" className="btn small primary" onClick={closeHelp}>
                {t(lang, "Got it", "বুঝেছি")}
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
