"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";

/** "Was this page helpful?" — stored via /api/feedback. */
export function PageFeedback() {
  const { lang } = useLang();
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "comment" | "done">("idle");
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);
  const errorRef = useRef<HTMLSpanElement>(null);

  // Focus follows the step change: comment box, then the thank-you.
  useEffect(() => {
    if (state === "comment") inputRef.current?.focus();
    if (state === "done") doneRef.current?.focus();
  }, [state]);

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  const send = async (vote: boolean, withComment: boolean) => {
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: pathname,
          helpful: vote,
          comment: withComment ? comment : "",
          lang,
          website,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setState("done");
    } catch {
      // Inline error: the form stays put so the visitor can retry.
      setError(
        t(
          lang,
          "Could not save feedback right now — please try again, or use the contact page.",
          "এখন মতামত সংরক্ষণ করা যায়নি — আবার চেষ্টা করুন, অথবা যোগাযোগ পেজ ব্যবহার করুন।",
        ),
      );
    } finally {
      setSending(false);
    }
  };

  if (state === "done") {
    return (
      <p className="page-feedback done" role="status" tabIndex={-1} ref={doneRef}>
        {t(lang, "✓ Thank you — your feedback helps us improve WHYTRL.", "✓ ধন্যবাদ — আপনার মতামত WHYTRL-কে উন্নত করতে সাহায্য করে।")}
      </p>
    );
  }

  return (
    <div className="page-feedback">
      <span>{t(lang, "Was this page helpful?", "এই পেজটি কি উপকারী ছিল?")}</span>
      {state === "idle" && (
        <span className="page-feedback-btns">
          <button type="button" onClick={() => { setHelpful(true); setState("comment"); }}>
            {t(lang, "Yes", "হ্যাঁ")}
          </button>
          <button type="button" onClick={() => { setHelpful(false); setState("comment"); }}>
            {t(lang, "No", "না")}
          </button>
        </span>
      )}
      {state === "comment" && helpful !== null && (
        <form
          className="page-feedback-form"
          onSubmit={(e) => {
            e.preventDefault();
            void send(helpful, true);
          }}
        >
          <input
            ref={inputRef}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={1000}
            placeholder={t(lang, "Anything we should fix? (optional)", "কিছু ঠিক করা দরকার? (ঐচ্ছিক)")}
            aria-label={t(lang, "Feedback comment", "মতামত")}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "page-feedback-error" : undefined}
          />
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
          <button type="submit" className="btn small primary" disabled={sending}>
            {sending ? "…" : t(lang, "Send feedback", "মতামত পাঠান")}
          </button>
          <button type="button" className="btn small" disabled={sending} onClick={() => void send(helpful, false)}>
            {t(lang, "Skip comment", "মন্তব্য ছাড়াই")}
          </button>
        </form>
      )}
      {error && (
        <span
          className="form-error-inline"
          id="page-feedback-error"
          role="alert"
          tabIndex={-1}
          ref={errorRef}
        >
          {error}
        </span>
      )}
    </div>
  );
}
