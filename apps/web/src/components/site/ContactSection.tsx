"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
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
 * validation + database). WhatsApp/email buttons remain as direct
 * alternatives, exactly like the original website.
 */
export function ContactSection({
  lang,
  prefill,
  turnstileSiteKey,
}: {
  lang: Lang;
  prefill: EnquiryPrefill | null;
  turnstileSiteKey: string | undefined;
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

  useEffect(() => {
    if (!prefill) return;
    setType(prefill.type);
    setMessage(prefill.message);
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
            t(lang, "Submission failed. Please try WhatsApp instead.",
              "পাঠানো যায়নি। WhatsApp-এ চেষ্টা করুন।"),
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
    <section className="sec tint" id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <div className="entry">
              <span className="no">09</span>
              <span>{t(lang, "Contact WHYTRL", "WHYTRL-এ যোগাযোগ")}</span>
            </div>
            <h2 className="title">
              {t(lang, "Have a", "আপনার নিজের একটা")}{" "}
              <span className="hl">কেন?</span>{" "}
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
              <a
                className="c-row"
                href="https://wa.me/8801595163116?text=Hello%20WHYTRL!%20I%20would%20like%20to%20start%20a%20project."
                target="_blank"
                rel="noopener"
              >
                <span className="c-ico green">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.24-8.23 8.24Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
                  </svg>
                </span>
                <span>
                  <small>WhatsApp</small>
                  <b>01595-163116</b>
                  <span className="sub2">
                    {t(lang, "Fastest reply — tap to chat", "সবচেয়ে দ্রুত উত্তর — চ্যাট করতে ট্যাপ করুন")}
                  </span>
                </span>
                <span className="arr">↗</span>
              </a>

              <a className="c-row" href="mailto:officialwhytrl@gmail.com">
                <span className="c-ico blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="m3.5 7 8.5 6 8.5-6" />
                  </svg>
                </span>
                <span>
                  <small>{t(lang, "Email", "ইমেইল")}</small>
                  <b>officialwhytrl@gmail.com</b>
                  <span className="sub2">
                    {t(lang, "For project details & documents", "প্রজেক্টের বিস্তারিত ও ডকুমেন্টের জন্য")}
                  </span>
                </span>
                <span className="arr">↗</span>
              </a>

              <a className="c-row" href="tel:+8801595163116">
                <span className="c-ico">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                  </svg>
                </span>
                <span>
                  <small>{t(lang, "Call", "কল করুন")}</small>
                  <b>+880 1595-163116</b>
                  <span className="sub2">
                    {t(lang, "Dhaka, Bangladesh · বাংলা / English", "ঢাকা, বাংলাদেশ · বাংলা / English")}
                  </span>
                </span>
                <span className="arr">↗</span>
              </a>

              <a
                className="c-row partner-row"
                href="https://urdho-official-team-website-portfol.vercel.app/"
                target="_blank"
                rel="noopener"
                aria-label="URDHO — our partner in digital products, see our shared work"
              >
                <span className="urdho-plate">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/brand/urdho-icon.jpg" alt="URDHO logo" width={470} height={478} />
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

          <form className="brief" onSubmit={onSubmit} noValidate>
            <h3>{t(lang, "Project Brief Builder", "প্রজেক্ট ব্রিফ বিল্ডার")}</h3>
            <p>
              {t(
                lang,
                "Fill this in once — then send it to WHYTRL, or straight to our WhatsApp or email, ready-written.",
                "একবার পূরণ করুন — তারপর WHYTRL-কে পাঠান, অথবা তৈরি লেখাসহ সরাসরি আমাদের WhatsApp বা ইমেইলে পাঠিয়ে দিন।",
              )}
            </p>

            <label htmlFor="bfName">{t(lang, "Your name", "আপনার নাম")}</label>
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
            />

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
                />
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

            <label htmlFor="bfMsg">{t(lang, "Tell us about it", "বিস্তারিত বলুন")}</label>
            <textarea
              id="bfMsg"
              required
              minLength={5}
              maxLength={4000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t(
                lang,
                "What should it do? Who is it for?",
                "এটি কী করবে? কার জন্য?",
              )}
            />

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
              <a
                className="btn wa"
                href={`https://wa.me/8801595163116?text=${encodeURIComponent(briefText)}`}
                target="_blank"
                rel="noopener"
              >
                {t(lang, "Send via WhatsApp", "WhatsApp-এ পাঠান")}
              </a>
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
                role="status"
                aria-live="polite"
              >
                {status.text}
              </div>
            ) : null}

            <div className="brief-note">
              {t(
                lang,
                "Protected by Cloudflare Turnstile human verification. WhatsApp/email buttons open your app with the brief pre-written.",
                "Cloudflare Turnstile মানব যাচাই দ্বারা সুরক্ষিত। WhatsApp/ইমেইল বাটনে ব্রিফ তৈরি অবস্থায় আপনার অ্যাপ খুলবে।",
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
