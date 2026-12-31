"use client";

import { useEffect, useId, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { TurnstileWidget } from "@/components/auth/TurnstileWidget";

/**
 * Newsletter signup (footer + newsroom). Stores the subscriber via
 * /api/newsletter with Turnstile + honeypot; sending email needs a
 * provider later, and the copy says so honestly.
 */
export function NewsletterForm({ source }: { source: "footer" | "newsroom" }) {
  const { lang } = useLang();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const inputRef = useRef<HTMLInputElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);
  const errorId = useId();

  useEffect(() => {
    if (state === "done") doneRef.current?.focus();
  }, [state]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Inline validation first: error text under the field, focus back
    // into the field, instead of a browser bubble or a server round-trip.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setState("error");
      setError(
        t(
          lang,
          "Please enter a valid email address.",
          "সঠিক ইমেইল ঠিকানা লিখুন।",
        ),
      );
      inputRef.current?.focus();
      return;
    }
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          lang,
          source,
          website,
          // In dev without Turnstile keys the server bypasses; in
          // production a real token is required and enforced server-side.
          turnstileToken: token ?? "not-configured",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Signup failed");
      setState("done");
      setEmail("");
    } catch (err) {
      setState("error");
      // Server messages are English; Bangla mode gets a Bangla line.
      setError(
        lang === "bn"
          ? "সাবস্ক্রাইব করা যায়নি — কিছুক্ষণ পর আবার চেষ্টা করুন।"
          : err instanceof Error
            ? err.message
            : "Signup failed. Please try again.",
      );
      requestAnimationFrame(() => errorRef.current?.focus());
    } finally {
      setToken(null);
      setResetKey((k) => k + 1);
    }
  };

  if (state === "done") {
    return (
      <p className="newsletter-done" role="status" tabIndex={-1} ref={doneRef}>
        {t(
          lang,
          "✓ You are on the list. We will email only when there is real WHYTRL news — and every email will carry an unsubscribe link.",
          "✓ তালিকায় যোগ হয়েছেন। বাস্তব WHYTRL খবর থাকলেই ইমেইল করব — আর প্রতিটি ইমেইলে unsubscribe লিংক থাকবে।",
        )}
      </p>
    );
  }

  return (
    <form className="newsletter-form" onSubmit={submit} noValidate>
      <label>
        <span>{t(lang, "WHYTRL news, occasionally", "WHYTRL-এর খবর, মাঝে মাঝে")}</span>
        <span className="newsletter-row">
          <input
            ref={inputRef}
            type="email"
            required
            value={email}
            aria-invalid={state === "error" ? true : undefined}
            aria-describedby={state === "error" ? errorId : undefined}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state === "error") {
                setState("idle");
                setError("");
              }
            }}
            placeholder={t(lang, "Your email address", "আপনার ইমেইল ঠিকানা")}
            aria-label={t(lang, "Email address for newsletter", "নিউজলেটারের জন্য ইমেইল ঠিকানা")}
          />
          <button type="submit" className="btn small primary" disabled={state === "sending"}>
            {state === "sending" ? "…" : t(lang, "Subscribe", "সাবস্ক্রাইব")}
          </button>
        </span>
      </label>
      {/* Honeypot: hidden from humans, bots fill it. */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="honeypot"
      />
      <TurnstileWidget siteKey={siteKey} onToken={setToken} resetKey={resetKey} />
      {state === "error" && error && (
        <p
          className="form-error form-error-inline"
          id={errorId}
          role="alert"
          tabIndex={-1}
          ref={errorRef}
        >
          {error}
        </p>
      )}
    </form>
  );
}
