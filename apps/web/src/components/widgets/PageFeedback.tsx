"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";

/** "Was this page helpful?" — stored via /api/feedback. */
export function PageFeedback() {
  const { lang } = useLang();
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "comment" | "done" | "error">("idle");
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");

  const send = async (vote: boolean, withComment: boolean) => {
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
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <p className="page-feedback done" role="status">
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
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={1000}
            placeholder={t(lang, "Anything we should fix? (optional)", "কিছু ঠিক করা দরকার? (ঐচ্ছিক)")}
            aria-label={t(lang, "Feedback comment", "মতামত")}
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
          <button type="submit" className="btn small primary">
            {t(lang, "Send feedback", "মতামত পাঠান")}
          </button>
          <button type="button" className="btn small" onClick={() => void send(helpful, false)}>
            {t(lang, "Skip comment", "মন্তব্য ছাড়াই")}
          </button>
        </form>
      )}
      {state === "error" && (
        <span role="alert">
          {t(lang, "Could not save feedback right now — please use the contact page.", "এখন মতামত সংরক্ষণ করা যায়নি — যোগাযোগ পেজ ব্যবহার করুন।")}
        </span>
      )}
    </div>
  );
}
