"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ENQUIRY_TIMELINES, ENQUIRY_TYPES } from "@whytrl/shared";
import { t, type Lang } from "@/lib/i18n";
import { TurnstileWidget } from "@/components/auth/TurnstileWidget";

export interface EnquiryPrefill {
  type: string;
  message: string;
  courseName?: string;
  nonce: number;
}

const TYPE_BN: Record<string, string> = {
  "Website for my shop / business": "আমার দোকান / ব্যবসার জন্য ওয়েবসাইট",
  "Website Development": "ওয়েবসাইট ডেভেলপমেন্ট",
  "Landing Page Development": "ল্যান্ডিং পেজ ডেভেলপমেন্ট",
  "Portfolio website": "পোর্টফোলিও ওয়েবসাইট",
  "Frontend Development": "ফ্রন্টএন্ড ডেভেলপমেন্ট",
  "Responsive Web Design": "রেসপন্সিভ ওয়েব ডিজাইন",
  "UI/UX Design": "UI/UX ডিজাইন",
  "Software Development / web tool": "সফটওয়্যার ডেভেলপমেন্ট / ওয়েব টুল",
  "Research & Prototyping": "গবেষণা ও প্রোটোটাইপিং",
  "Social Media Marketing": "সোশ্যাল মিডিয়া মার্কেটিং",
  "Cyberlocked — security platform enquiry": "Cyberlocked — সিকিউরিটি প্ল্যাটফর্ম সম্পর্কে",
  "FIDARAR AI enquiry": "FIDARAR AI সম্পর্কে",
  "FIDARAR Business enquiry": "FIDARAR Business সম্পর্কে",
  "WHYTRL Code enquiry": "WHYTRL Code সম্পর্কে",
  "Course enquiry": "কোর্স সম্পর্কে জানতে চাই",
  "Something else": "অন্য কিছু",
};

const TIMELINE_BN: Record<string, string> = {
  "No fixed deadline": "নির্দিষ্ট ডেডলাইন নেই",
  "Within 1 week": "১ সপ্তাহের মধ্যে",
  "Within 2–4 weeks": "২–৪ সপ্তাহের মধ্যে",
  "Within 1–2 months": "১–২ মাসের মধ্যে",
};

/**
 * Contact section with the Project Brief Builder.
 * Submissions go to /api/enquiries (Turnstile + honeypot + rate limit +
 * validation + database). Email button remains as direct
 * alternatives, exactly like the original website.
 */
export function ContactSection({
  lang,
  prefill,
  turnstileSiteKey,
  onMessageChange,
}: {
  lang: Lang;
  prefill: EnquiryPrefill | null;
  turnstileSiteKey: string | undefined;
  /** Lets the homepage preserve a typed draft across Ask/Start navigation. */
  onMessageChange?: (message: string) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState<string>(ENQUIRY_TYPES[0]);
  const [timeline, setTimeline] = useState<string>(ENQUIRY_TIMELINES[0]);
  const [message, setMessage] = useState("");
  const [courseName, setCourseName] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<
    { kind: "ok" | "err"; text: string } | null
  >(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const statusRef = useRef<HTMLDivElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  // Move focus to the outcome so keyboard / screen-reader users hear it.
  useEffect(() => {
    if (status) statusRef.current?.focus();
  }, [status]);
  useEffect(() => {
    if (Object.keys(errors).length) errorSummaryRef.current?.focus();
  }, [errors]);

  function validate(): Record<string, string> {
    const next: Record<string, string> = {};
    if (name.trim().length < 2)
      next.bfName = t(lang, "Please enter your name (at least 2 characters).", "আপনার নাম লিখুন (কমপক্ষে ২ অক্ষর)।");
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.bfEmail = t(lang, "That email does not look complete — check it, or leave it empty.", "ইমেইলটি সম্পূর্ণ মনে হচ্ছে না — দেখুন, অথবা খালি রাখুন।");
    if (message.trim().length < 5)
      next.bfMsg = t(lang, "Tell us a little more (at least 5 characters) so we can reply usefully.", "আরেকটু বিস্তারিত বলুন (কমপক্ষে ৫ অক্ষর), যাতে কাজের উত্তর দিতে পারি।");
    return next;
  }

  // Remember the last message a prefill put in the box, so a later prefill
  // may replace its own text but never something the user wrote themselves.
  const appliedPrefillMessage = useRef<string | null>(null);
  useEffect(() => {
    if (!prefill) return;
    if ((ENQUIRY_TYPES as readonly string[]).includes(prefill.type)) {
      setType(prefill.type);
    }
    setMessage((prev) => {
      const userWrote =
        prev.trim() !== "" && prev !== appliedPrefillMessage.current;
      return userWrote ? prev : prefill.message;
    });
    appliedPrefillMessage.current = prefill.message;
    setCourseName(prefill.courseName ?? "");
    setStatus(null);
  }, [prefill]);

  const briefText = useMemo(() => {
    const lines =
      lang === "bn"
        ? [
            "আসসালামু আলাইকুম WHYTRL!",
            name ? `আমার নাম: ${name}` : null,
            `আমার দরকার: ${TYPE_BN[type] ?? type}`,
            `সময়: ${TIMELINE_BN[timeline] ?? timeline}`,
            message ? `বিস্তারিত: ${message}` : null,
          ]
        : [
            "Hello WHYTRL!",
            name ? `My name: ${name}` : null,
            `I need: ${type}`,
            `Timeline: ${timeline}`,
            message ? `Details: ${message}` : null,
          ];
    return lines.filter(Boolean).join("\n");
  }, [lang, name, type, timeline, message]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus(null);
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    if (turnstileSiteKey && !turnstileToken) {
      setStatus({
        kind: "err",
        text: t(
          lang,
          "Please complete the human verification first.",
          "আগে মানব যাচাই সম্পন্ন করুন।",
        ),
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          type,
          timeline,
          message,
          courseName,
          lang,
          website: honeypot,
          // In local dev without Turnstile keys the server bypasses;
          // the schema still requires a non-empty token field.
          turnstileToken: turnstileToken ?? "dev-bypass",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!res.ok) {
        throw new Error(
          data.error ??
            t(lang, "Submission failed. Please email us instead.",
              "পাঠানো যায়নি। ইমেইলে চেষ্টা করুন।"),
        );
      }
      setStatus({
        kind: "ok",
        text: t(
          lang,
          "Thank you! Your enquiry has been received. We will reply with next steps.",
          "ধন্যবাদ! আপনার বার্তা পেয়েছি। পরের ধাপসহ উত্তর দেব।",
        ),
      });
      setMessage("");
      onMessageChange?.("");
      setCourseName("");
    } catch (err) {
      setStatus({
        kind: "err",
        text:
          err instanceof Error
            ? err.message
            : t(lang, "Something went wrong.", "কিছু একটা ভুল হয়েছে।"),
      });
    } finally {
      setSubmitting(false);
      setTurnstileToken(null);
      setTurnstileReset((n) => n + 1);
    }
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(briefText);
      setStatus({
        kind: "ok",
        text: t(lang, "Brief copied.", "ব্রিফ কপি হয়েছে।"),
      });
    } catch {
      setStatus({
        kind: "err",
        text: t(lang, "Copy failed in this browser.", "এই ব্রাউজারে কপি করা যায়নি।"),
      });
    }
  }

  return (
    <section className="sec tint" id="contact" data-reveal>
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <div className="entry">
              <span className="no">09</span>
              <span>{t(lang, "Contact WHYTRL", "WHYTRL-এ যোগাযোগ")}</span>
            </div>
            <h2 className="title">
              {t(lang, "Have a", "আপনার নিজের একটা")}{" "}
              <span className="hl">{t(lang, "why?", "কেন?")}</span>{" "}
              {t(lang, "of your own?", "আছে?")}
            </h2>
            <p className="sub">
              {t(
                lang,
                "A business that needs a website, an organisation that needs a platform, an idea that needs a first version — message us directly and we will reply with next steps.",
                "একটি ব্যবসার ওয়েবসাইট দরকার, একটি প্রতিষ্ঠানের প্ল্যাটফর্ম দরকার, একটি আইডিয়ার প্রথম সংস্করণ দরকার — সরাসরি মেসেজ করুন, পরের ধাপসহ উত্তর দেব।",
              )}
            </p>

            <div className="contact-rows">
              <a className="c-row" href="mailto:officialwhytrl@gmail.com">
                <span className="c-ico blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="m3.5 7 8.5 6 8.5-6" />
                  </svg>
                </span>
                <span>
                  <small>{t(lang, "Email", "ইমেইল")}</small>
                  <b>{t(lang, "Email us", "ইমেইল করুন")}</b>
                  <span className="sub2">
                    {t(lang, "For projects, questions & documents", "প্রজেক্ট, প্রশ্ন ও ডকুমেন্টের জন্য")}
                  </span>
                </span>
                <span className="arr">↗</span>
              </a>

              <div className="c-row">
                <span className="c-ico">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
                    <circle cx="12" cy="10" r="2.6" />
                  </svg>
                </span>
                <span>
                  <small>{t(lang, "Location", "অবস্থান")}</small>
                  <b>{t(lang, "Dhaka, Bangladesh", "ঢাকা, বাংলাদেশ")}</b>
                  <span className="sub2">{t(lang, "Bangla / English", "বাংলা / English")}</span>
                </span>
              </div>

              <a
                className="c-row partner-row"
                href="https://urdho-official-team-website-portfol.vercel.app/"
                target="_blank"
                rel="noopener"
                aria-label="URDHO — our partner in digital products, see our shared work"
              >
                <span className="urdho-plate">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/brand/urdho-icon.jpg" alt="URDHO logo" width={470} height={478} loading="lazy" decoding="async" />
                </span>
                <span>
                  <small>{t(lang, "Partner", "পার্টনার")}</small>
                  <b className="partner-name">URDHO</b>
                  <span className="sub2">
                    {t(
                      lang,
                      "Our partner in digital products — see our shared work",
                      "ডিজিটাল প্রোডাক্টে আমাদের পার্টনার — যৌথ কাজ দেখুন",
                    )}
                  </span>
                </span>
                <span className="arr">↗</span>
              </a>
            </div>
          </div>

          <form className="brief" onSubmit={onSubmit} noValidate aria-busy={submitting}>
            <h3>{t(lang, "Project Brief Builder", "প্রজেক্ট ব্রিফ বিল্ডার")}</h3>
            <p>
              {t(
                lang,
                "Fill this in once — then send it to WHYTRL, or straight to our email, ready-written.",
                "একবার পূরণ করুন — তারপর WHYTRL-কে পাঠান, অথবা তৈরি লেখাসহ সরাসরি আমাদের ইমেইলে পাঠিয়ে দিন।",
              )}
            </p>

            {Object.keys(errors).length > 0 && (
              <div className="form-status err" role="alert" tabIndex={-1} ref={errorSummaryRef}>
                <strong>{t(lang, "Please fix:", "অনুগ্রহ করে ঠিক করুন:")}</strong>
                <ul className="error-summary-list">
                  {Object.entries(errors).map(([id, text]) => (
                    <li key={id}><a href={`#${id}`}>{text}</a></li>
                  ))}
                </ul>
              </div>
            )}
            <p className="field-required-note">{t(lang, "* Required. Email and phone are optional — we only use them to reply.", "* আবশ্যক। ইমেইল ও ফোন ঐচ্ছিক — শুধু উত্তর দেওয়ার জন্য ব্যবহার করি।")}</p>
            <label htmlFor="bfName">{t(lang, "Your name", "আপনার নাম")} <span aria-hidden="true">*</span></label>
            <input
              id="bfName"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahim Uddin"
              aria-invalid={!!errors.bfName}
              aria-describedby={errors.bfName ? "bfName-error" : undefined}
              onBlur={() => setErrors(validate())}
            />
            {errors.bfName && <p className="field-error" id="bfName-error">{errors.bfName}</p>}

            <div className="row2">
              <div>
                <label htmlFor="bfEmail">{t(lang, "Email (optional)", "ইমেইল (ঐচ্ছিক)")}</label>
                <input
                  id="bfEmail"
                  type="email"
                  autoComplete="email"
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={!!errors.bfEmail}
                  aria-describedby={errors.bfEmail ? "bfEmail-error" : undefined}
                  onBlur={() => setErrors(validate())}
                />
                {errors.bfEmail && <p className="field-error" id="bfEmail-error">{errors.bfEmail}</p>}
              </div>
              <div>
                <label htmlFor="bfPhone">{t(lang, "Phone / WhatsApp (optional)", "ফোন / WhatsApp (ঐচ্ছিক)")}</label>
                <input
                  id="bfPhone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={32}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                />
              </div>
            </div>

            <label htmlFor="bfType">{t(lang, "What do you need?", "আপনার কী দরকার?")}</label>
            <select id="bfType" value={type} onChange={(e) => setType(e.target.value)}>
              {ENQUIRY_TYPES.map((option) => (
                <option key={option} value={option}>
                  {lang === "bn" ? (TYPE_BN[option] ?? option) : option}
                </option>
              ))}
            </select>

            <label htmlFor="bfWhen">{t(lang, "When do you need it?", "কবে দরকার?")}</label>
            <select
              id="bfWhen"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
            >
              {ENQUIRY_TIMELINES.map((option) => (
                <option key={option} value={option}>
                  {lang === "bn" ? (TIMELINE_BN[option] ?? option) : option}
                </option>
              ))}
            </select>

            <label htmlFor="bfMsg">{t(lang, "Tell us about it", "বিস্তারিত বলুন")} <span aria-hidden="true">*</span></label>
            <textarea
              id="bfMsg"
              required
              minLength={5}
              maxLength={4000}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                onMessageChange?.(e.target.value);
              }}
              placeholder={t(
                lang,
                "What should it do? Who is it for?",
                "এটি কী করবে? কার জন্য?",
              )}
              aria-invalid={!!errors.bfMsg}
              aria-describedby={errors.bfMsg ? "bfMsg-error bfMsg-count" : "bfMsg-count"}
              onBlur={() => setErrors(validate())}
            />
            {errors.bfMsg && <p className="field-error" id="bfMsg-error">{errors.bfMsg}</p>}
            <p className="field-count" id="bfMsg-count" aria-live="off">{message.length} / 4000</p>

            {/* Honeypot: invisible to humans, bots fill it and get rejected. */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="bfWebsite">Website</label>
              <input
                id="bfWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <TurnstileWidget
              siteKey={turnstileSiteKey}
              onToken={setTurnstileToken}
              resetKey={turnstileReset}
            />

            <div className="brief-actions">
              <button type="submit" className="btn primary" disabled={submitting}>
                {submitting
                  ? t(lang, "Sending…", "পাঠানো হচ্ছে…")
                  : t(lang, "Send to WHYTRL", "WHYTRL-কে পাঠান")}
              </button>
              <div className="row2">
                <a
                  className="btn"
                  href={`mailto:officialwhytrl@gmail.com?subject=${encodeURIComponent(
                    `WHYTRL enquiry — ${type}`,
                  )}&body=${encodeURIComponent(briefText)}`}
                >
                  {t(lang, "Send via Email", "ইমেইলে পাঠান")}
                </a>
                <button type="button" className="btn" onClick={copyBrief}>
                  {t(lang, "Copy Brief", "ব্রিফ কপি করুন")}
                </button>
              </div>
            </div>

            {status ? (
              <div
                className={`form-status ${status.kind}`}
                role={status.kind === "err" ? "alert" : "status"}
                aria-live="polite"
                tabIndex={-1}
                ref={statusRef}
              >
                {status.text}
              </div>
            ) : null}

            <div className="brief-note">
              {t(
                lang,
                "Protected by Cloudflare Turnstile human verification. The email button opens your app with the brief pre-written.",
                "Cloudflare Turnstile মানব যাচাই দ্বারা সুরক্ষিত। ইমেইল বাটনে ব্রিফ তৈরি অবস্থায় আপনার অ্যাপ খুলবে।",
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
