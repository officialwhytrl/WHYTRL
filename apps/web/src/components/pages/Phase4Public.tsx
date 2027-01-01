"use client";

/**
 * Phase 4 public components: course detail pages, the quote estimator
 * (effort range, never a price), partner applications and general career
 * applications (an introduction only — no open roles are claimed).
 */

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import {
  courseCategories,
  courseIcons,
  courseSlug,
  relatedCourses,
  type Course,
} from "@/data/courses";
import { CtaBand, PageShell } from "@/components/site/PageShell";
import { ShareButtons } from "@/components/widgets/ShareButtons";
import { SavedButton } from "@/components/widgets/SavedButton";
import { TurnstileWidget } from "@/components/auth/TurnstileWidget";
import {
  QUOTE_FEATURES,
  QUOTE_SITE_TYPES,
  estimateQuote,
} from "@/lib/quote";
import type { EnquiryPrefill } from "@/components/site/ContactSection";
// Type-only import: the 906-resource catalogue stays on the server and
// only this course's resources are passed in as props (bundle size).
import type { CourseResource } from "@/data/course-resources";

function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      type="text"
      name="website"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="honeypot"
    />
  );
}

/**
 * Bring a just-appeared block (PDF viewer, form success) into view and
 * move keyboard/screen-reader focus to it, so tapping on mobile
 * visibly does something instead of changing content off-screen.
 */
function focusAndScroll(el: HTMLElement | null) {
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
}

/* ------------------------------------------------------------------ */
/* Course detail                                                       */
/* ------------------------------------------------------------------ */

export function CourseDetail({ course, resources }: { course: Course; resources: CourseResource[] }) {
  const { lang } = useLang();
  const router = useRouter();
  const [logoFailed, setLogoFailed] = useState(false);
  const category = courseCategories.find((c) => c.id === course.category);
  const related = relatedCourses(course, 8);
  const slug = courseSlug(course.name);

  const ask = () => {
    try {
      window.sessionStorage.setItem(
        "whytrl-enquiry-prefill",
        JSON.stringify({
          type: "Course enquiry",
          courseName: course.name,
          message:
            lang === "bn"
              ? `আমি ${course.name} কোর্সটি সম্পর্কে জানতে চাই।`
              : `I would like to know about the ${course.name} course.`,
          nonce: Date.now(),
        } satisfies EnquiryPrefill),
      );
    } catch {
      // storage unavailable — contact page still works without prefill
    }
    router.push("/contact");
  };

  return (
    <PageShell
      trail={[
        { href: "/courses", en: "Our Courses", bn: "আমাদের কোর্সসমূহ" },
        { en: course.name, bn: course.name },
      ]}
      kickerEn={category ? `Our Courses · ${category.en}` : "Our Courses"}
      kickerBn={category ? `আমাদের কোর্সসমূহ · ${category.bn}` : "আমাদের কোর্সসমূহ"}
      titleEn={`${course.name} course`}
      titleBn={`${course.name} কোর্স`}
      leadEn={`Ask WHYTRL about learning ${course.name}. Tell us your why — what you want to build with it — and we will reply with how the course can work for you.`}
      leadBn={`${course.name} শেখা সম্পর্কে WHYTRL-কে জিজ্ঞেস করুন। আপনার কেন জানান — এটি দিয়ে কী বানাতে চান — আমরা উত্তর দেব কোর্সটি আপনার জন্য কীভাবে কাজ করতে পারে।`}
    >
      <div className="p4-course-hero">
        <div className="prose">
          <p>
            {t(
              lang,
              `${course.name} is one of 220 subjects in the WHYTRL course catalogue${category ? `, in the ${category.en} category` : ""}. We do not publish prices or fixed durations here, because the right pace and scope depend on your goal — ask us and we will agree the details with you directly.`,
              `${course.name} WHYTRL কোর্স ক্যাটালগের ২২০টি বিষয়ের একটি${category ? `, ${category.bn} ক্যাটাগরিতে` : ""}। এখানে আমরা দাম বা নির্দিষ্ট মেয়াদ প্রকাশ করি না, কারণ সঠিক গতি ও পরিধি আপনার লক্ষ্যের ওপর নির্ভর করে — জিজ্ঞেস করুন, বিবরণ সরাসরি আপনার সাথে ঠিক করে নেব।`,
            )}
          </p>
          <div className="product-actions">
            <button type="button" className="btn primary" onClick={ask}>
              {t(lang, `Ask about ${course.name}`, `${course.name} সম্পর্কে জানতে চাই`)} →
            </button>
            <a className="btn" href="mailto:officialwhytrl@gmail.com">
              ✉ {t(lang, "Email us", "ইমেইল করুন")}
            </a>
            <SavedButton
              item={{
                kind: "course",
                id: course.name,
                title: course.name,
                href: `/courses/${slug}`,
              }}
            />
          </div>
          <ShareButtons title={`${course.name} course — WHYTRL`} />
          <p className="p4-muted">
            {t(
              lang,
              "All product names and logos belong to their respective owners; listing a course does not imply endorsement or partnership.",
              "সব পণ্যের নাম ও লোগো তাদের নিজ নিজ মালিকের সম্পত্তি; কোর্স তালিকাভুক্ত করা মানে সমর্থন বা পার্টনারশিপ নয়।",
            )}
          </p>
        </div>
        <div className={`p4-course-plate${course.logo && course.lightPlate ? " light" : ""}`}>
          {course.logo && !logoFailed ? (
            <Image
              src={course.logo}
              alt={`${course.name} logo`}
              width={360}
              height={360}
              sizes="180px"
              onError={() => setLogoFailed(true)}
            />
          ) : course.icon ? (
            <svg
              viewBox="0 0 24 24"
              width={140}
              height={140}
              fill="none"
              stroke={course.color}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              role="img"
              aria-label={`${course.name} icon`}
              dangerouslySetInnerHTML={{
                __html: courseIcons[course.icon] ?? courseIcons.code ?? "",
              }}
            />
          ) : (
            <span className="p4-course-glyph" style={{ color: course.color }} aria-hidden="true">
              {course.symbol}
            </span>
          )}
        </div>
      </div>

      <CourseResources course={course} slug={slug} externalResources={resources} />

      <section className="page-section">
        <h2>{t(lang, "Related courses", "সম্পর্কিত কোর্স")}</h2>
        <div className="p4-related-grid">
          {related.map((rel) => (
            <Link
              key={rel.name}
              className="p4-related-card"
              href={`/courses/${courseSlug(rel.name)}`}
            >
              {rel.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={rel.logo} alt="" aria-hidden="true" width={72} height={72} loading="lazy" decoding="async" />
              ) : (
                <span className="p4-related-glyph" style={{ color: rel.color }} aria-hidden="true">
                  {rel.symbol}
                </span>
              )}
              <span>{rel.name}</span>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 20 }}>
          <Link className="btn small" href="/courses">
            {t(lang, "← All 220 courses", "← সব ২২০টি কোর্স")}
          </Link>
        </p>
      </section>
      <CtaBand
        titleEn="Not sure where to start?"
        titleBn="কোথা থেকে শুরু করবেন বুঝতে পারছেন না?"
        bodyEn="Tell us what you want to build. We will suggest a learning path — why first, then how."
        bodyBn="কী বানাতে চান জানান। আমরা একটি শেখার পথ সাজিয়ে দেব — আগে কেন, তারপর কীভাবে।"
      />
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */
/* Course PDFs & learning resources                                    */
/* ------------------------------------------------------------------ */

function CourseResources({
  course,
  slug,
  externalResources,
}: {
  course: Course;
  slug: string;
  externalResources: CourseResource[];
}) {
  const { lang } = useLang();
  const [viewing, setViewing] = useState<CourseResource | null>(null);
  const [showAll, setShowAll] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // The viewer renders below the resource grid, so on mobile a tap
  // looked like it did nothing. Scroll it into view and focus it.
  useEffect(() => {
    if (viewing) focusAndScroll(viewerRef.current);
  }, [viewing]);

  const closeViewer = () => {
    setViewing(null);
    // Return focus to the button that opened the viewer.
    window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  };

  // Full-screen viewer: lock page scroll, Esc closes, and the phone/browser
  // Back button closes the PDF instead of leaving the course page.
  useEffect(() => {
    if (!viewing) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.history.pushState({ whytrlPdfViewer: true }, "");
    const onPop = () => setViewing(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer();
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
      if (window.history.state?.whytrlPdfViewer) window.history.back();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewing]);
  const outline: CourseResource = {
    title: t(
      lang,
      `WHYTRL ${course.name} course outline`,
      `WHYTRL ${course.name} কোর্স আউটলাইন`,
    ),
    url: `/api/courses/${slug}/outline.pdf`,
    kind: "pdf",
    source: "WHYTRL",
    language: "English",
    level: "beginner",
  };
  const levelOrder = { beginner: 0, intermediate: 1, advanced: 2 } as const;
  const resources = [outline, ...externalResources].sort(
    (a, b) => levelOrder[a.level] - levelOrder[b.level],
  );
  const levelLabel = (l: CourseResource["level"]) =>
    l === "beginner"
      ? t(lang, "Beginner", "শুরু")
      : l === "intermediate"
        ? t(lang, "Intermediate", "মাঝারি")
        : t(lang, "Advanced", "উন্নত");
  const kindLabel = (k: CourseResource["kind"]) =>
    k === "pdf" ? "PDF" : k === "book" ? t(lang, "Book", "বই") : t(lang, "Docs", "ডক্স");
  // Only same-origin files (the WHYTRL outline) can truly download via
  // the `download` attribute; publisher PDFs open on the publisher site.
  const isOwnFile = (url: string) => url.startsWith("/");
  const downloadLink = (r: CourseResource) =>
    isOwnFile(r.url) ? (
      <a className="btn small" href={r.url} download>
        {t(lang, "Download PDF", "PDF ডাউনলোড")}
      </a>
    ) : (
      <a
        className="btn small"
        href={r.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t(lang, "Download at publisher", "প্রকাশকের সাইট থেকে ডাউনলোড")} ↗
      </a>
    );

  return (
    <section className="page-section" aria-labelledby="course-resources-h">
      <h2 id="course-resources-h">
        {t(lang, "PDFs & learning resources", "PDF ও শেখার রিসোর্স")}
      </h2>
      <p className="p4-muted">
        {t(
          lang,
          `Free ${course.name} PDFs, official documentation and books — linked to their original publishers, arranged step by step from beginner to advanced. Tap a PDF to read it here.`,
          `${course.name}-এর ফ্রি PDF, অফিসিয়াল ডকুমেন্টেশন ও বই — মূল প্রকাশকের লিংকসহ, শুরু থেকে উন্নত ধাপে ধাপে সাজানো। PDF-তে চাপ দিলে এখানেই পড়তে পারবেন।`,
        )}
      </p>
      <div className="p4-resource-grid">
        {(showAll ? resources : resources.slice(0, 6)).map((r) => (
          <article key={r.url} className="p4-resource-card">
            <div className="p4-resource-meta">
              <span className={`p4-resource-badge ${r.kind}`}>
                {kindLabel(r.kind)}
              </span>
              <span className={`p4-resource-level ${r.level}`}>
                {levelLabel(r.level)}
              </span>
              <span>{r.language}</span>
            </div>
            <h3>{r.title}</h3>
            <p>{r.source}</p>
            <div className="p4-resource-actions">
              {r.kind === "pdf" ? (
                <button
                  type="button"
                  className="btn primary small"
                  aria-expanded={viewing?.url === r.url}
                  aria-controls="course-pdf-viewer"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setViewing(r);
                  }}
                >
                  {t(lang, "Read PDF here", "এখানে PDF পড়ুন")}
                </button>
              ) : null}
              <a
                className="btn small"
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(lang, "Open", "খুলুন")} ↗
              </a>
              {r.kind === "pdf" ? downloadLink(r) : null}
            </div>
          </article>
        ))}
      </div>

      {resources.length > 6 ? (
        <button
          type="button"
          className="btn small"
          aria-expanded={showAll}
          onClick={() => setShowAll((v) => !v)}
        >
          {showAll
            ? t(lang, "Show fewer resources", "কম রিসোর্স দেখান")
            : t(
                lang,
                `Show all ${resources.length} resources`,
                `সব ${resources.length}টি রিসোর্স দেখান`,
              )}
        </button>
      ) : null}

      {viewing ? (
        <div
          id="course-pdf-viewer"
          ref={viewerRef}
          tabIndex={-1}
          style={{ scrollMarginTop: 96 }}
          className="p4-pdf-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={viewing.title}
        >
          <div className="p4-pdf-bar">
            <button
              type="button"
              className="btn small primary p4-pdf-back"
              onClick={closeViewer}
              aria-label={t(lang, "Back to resources", "রিসোর্সে ফিরে যান")}
            >
              ← {t(lang, "Back", "ফিরে যান")}
            </button>
            <strong>{viewing.title}</strong>
            <span className="p4-pdf-bar-actions">
              <a
                className="btn small"
                href={viewing.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(lang, "Open in new tab", "নতুন ট্যাবে খুলুন")} ↗
              </a>
              {downloadLink(viewing)}
              <button
                type="button"
                className="btn small"
                onClick={closeViewer}
              >
                {t(lang, "Close", "বন্ধ করুন")} ✕
              </button>
            </span>
          </div>
          <iframe
            key={viewing.url}
            src={viewing.url}
            title={viewing.title}
            className="p4-pdf-frame"
            loading="lazy"
          />
          <p className="p4-muted">
            {t(
              lang,
              "If the PDF does not appear above, the publisher blocks embedding — use “Open in new tab”.",
              "উপরে PDF না দেখা গেলে প্রকাশক embed ব্লক করেছে — “নতুন ট্যাবে খুলুন” ব্যবহার করুন।",
            )}
          </p>
        </div>
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Quote estimator                                                     */
/* ------------------------------------------------------------------ */

const QUOTE_ENQUIRY_TYPE: Record<string, string> = {
  landing: "Landing Page Development",
  portfolio: "Portfolio website",
  business: "Website Development",
  shop: "Website for my shop / business",
  webapp: "Software Development / web tool",
  redesign: "Responsive Web Design",
};

export function QuotePage() {
  const { lang } = useLang();
  const [siteType, setSiteType] = useState("business");
  const [pages, setPages] = useState(8);
  const [features, setFeatures] = useState<string[]>(["contact-form"]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const successRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (state === "done") focusAndScroll(successRef.current);
  }, [state]);

  const estimate = useMemo(
    () => estimateQuote({ siteType, pages, features }),
    [siteType, pages, features],
  );

  const toggleFeature = (id: string) =>
    setFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          type: QUOTE_ENQUIRY_TYPE[siteType] ?? "Website Development",
          timeline: "No fixed deadline",
          message: `${estimate.summaryEn}\n\n${message}`,
          lang,
          website,
          turnstileToken: token ?? "not-configured",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setState("done");
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error
          ? err.message
          : t(lang, "Request failed. Please try again.", "অনুরোধ ব্যর্থ হয়েছে। আবার চেষ্টা করুন।"),
      );
    } finally {
      setToken(null);
      setResetKey((k) => k + 1);
    }
  };

  return (
    <PageShell
      trail={[{ en: "Quote estimator", bn: "কোট এস্টিমেটর" }]}
      kickerEn="WHYTRL Services"
      kickerBn="WHYTRL সেবা"
      titleEn="Estimate your project"
      titleBn="আপনার প্রজেক্টের ধারণা নিন"
      leadEn="Choose the scope and see an honest effort range. This is not a price — the final quote is agreed after we discuss your why."
      leadBn="কাজের পরিধি বেছে নিন এবং সৎ পরিশ্রমের ধারণা দেখুন। এটি কোনো দাম নয় — আপনার কেন নিয়ে আলোচনার পর চূড়ান্ত কোট ঠিক হবে।"
    >
      {state === "done" ? (
        <div
          className="p4-success"
          role="status"
          ref={successRef}
          tabIndex={-1}
          style={{ scrollMarginTop: 96 }}
        >
          <h2>{t(lang, "✓ Estimate sent", "✓ এস্টিমেট পাঠানো হয়েছে")}</h2>
          <p>
            {t(
              lang,
              "Thank you. Your scope and estimate summary reached us as an enquiry. We will reply to discuss the details and agree a final quote — nothing is charged or confirmed by this form.",
              "ধন্যবাদ। আপনার কাজের পরিধি ও এস্টিমেটের সারাংশ জিজ্ঞাসা হিসেবে আমাদের কাছে পৌঁছেছে। বিবরণ আলোচনা করে চূড়ান্ত কোট ঠিক করতে আমরা উত্তর দেব — এই ফর্মে কোনো চার্জ বা নিশ্চিতকরণ হয় না।",
            )}
          </p>
        </div>
      ) : (
        <form className="p4-form" onSubmit={submit}>
          <fieldset className="p4-radio-row">
            <legend>{t(lang, "What are we building?", "কী বানাচ্ছি?")}</legend>
            {QUOTE_SITE_TYPES.map((option) => (
              <label key={option.id} className="p4-radio">
                <input
                  type="radio"
                  name="siteType"
                  value={option.id}
                  checked={siteType === option.id}
                  onChange={() => setSiteType(option.id)}
                />
                {t(lang, option.en, option.bn)}
              </label>
            ))}
          </fieldset>

          <label className="p4-field">
            <span>
              {t(lang, `Number of pages / screens: ${pages}`, `পেজ / স্ক্রিনের সংখ্যা: ${pages}`)}
            </span>
            <input
              type="range"
              min={1}
              max={60}
              value={pages}
              onChange={(e) => setPages(Number(e.target.value))}
              aria-label={t(lang, "Number of pages", "পেজের সংখ্যা")}
            />
          </label>

          <fieldset className="p4-checks">
            <legend>{t(lang, "Features you need", "যেসব ফিচার দরকার")}</legend>
            {QUOTE_FEATURES.map((feature) => (
              <label key={feature.id} className="p4-check">
                <input
                  type="checkbox"
                  checked={features.includes(feature.id)}
                  onChange={() => toggleFeature(feature.id)}
                />
                <span>{t(lang, feature.en, feature.bn)}</span>
              </label>
            ))}
          </fieldset>

          <div className="p4-estimate" role="status" aria-live="polite">
            <p className="p4-muted" style={{ margin: 0 }}>
              {t(lang, "Estimated build effort", "আনুমানিক তৈরির পরিশ্রম")}
            </p>
            <p className="p4-estimate-range">{t(lang, estimate.labelEn, estimate.labelBn)}</p>
            <p className="p4-muted">
              {t(
                lang,
                `Roughly ${estimate.minDays}–${estimate.maxDays} working days of design, build, review and launch work. This is an effort range, not a price and not a delivery promise — the final quote and timeline are agreed in writing after discussion.`,
                `মোটামুটি ${estimate.minDays}–${estimate.maxDays} কর্মদিবসের ডিজাইন, তৈরি, রিভিউ ও লঞ্চের কাজ। এটি পরিশ্রমের ধারণা, কোনো দাম নয় এবং ডেলিভারির প্রতিশ্রুতিও নয় — চূড়ান্ত কোট ও সময় আলোচনার পর লিখিতভাবে ঠিক হবে।`,
              )}
            </p>
          </div>

          <div className="p4-form-grid">
            <label className="p4-field">
              <span>{t(lang, "Your name", "আপনার নাম")}</span>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </label>
            <label className="p4-field">
              <span>{t(lang, "Email address", "ইমেইল ঠিকানা")}</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" />
            </label>
            <label className="p4-field">
              <span>{t(lang, "Phone / WhatsApp (optional)", "ফোন / WhatsApp (ঐচ্ছিক)")}</span>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
            </label>
          </div>
          <label className="p4-field">
            <span>{t(lang, "About your project — the why", "আপনার প্রজেক্ট সম্পর্কে — কেন-টা")}</span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t(
                lang,
                "What should this do for your business or audience, and why now?",
                "এটি আপনার ব্যবসা বা দর্শকদের জন্য কী করবে, আর এখনই কেন?",
              )}
            />
          </label>
          <Honeypot value={website} onChange={setWebsite} />
          <TurnstileWidget siteKey={siteKey} onToken={setToken} resetKey={resetKey} />
          {state === "error" && (
            <p className="p4-error" role="alert">{error}</p>
          )}
          <button type="submit" className="btn primary" disabled={state === "sending"}>
            {state === "sending"
              ? t(lang, "Sending…", "পাঠানো হচ্ছে…")
              : t(lang, "Send estimate request", "এস্টিমেট অনুরোধ পাঠান")}
          </button>
          <p className="p4-muted">
            {t(
              lang,
              "Sending attaches the scope summary above to your enquiry. Reach us through the contact page.",
              "পাঠালে উপরের কাজের পরিধির সারাংশ আপনার জিজ্ঞাসার সাথে যুক্ত হবে। আমাদের ইমেইল করুন।",
            )}
          </p>
        </form>
      )}
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */
/* Applications (career + partner)                                     */
/* ------------------------------------------------------------------ */

export interface ApplicationAreaOption {
  value: string;
  en: string;
  bn: string;
}

function ApplicationForm({
  kind,
  areas,
  areaLabelEn,
  areaLabelBn,
  nameLabelEn,
  nameLabelBn,
  messagePlaceholderEn,
  messagePlaceholderBn,
  successEn,
  successBn,
}: {
  kind: "CAREER" | "PARTNER";
  areas: ApplicationAreaOption[];
  areaLabelEn: string;
  areaLabelBn: string;
  nameLabelEn: string;
  nameLabelBn: string;
  messagePlaceholderEn: string;
  messagePlaceholderBn: string;
  successEn: string;
  successBn: string;
}) {
  const { lang } = useLang();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState(areas[0]!.value);
  const [message, setMessage] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const successRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (state === "done") focusAndScroll(successRef.current);
  }, [state]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name,
          email,
          area,
          message,
          portfolioUrl,
          lang,
          website,
          turnstileToken: token ?? "not-configured",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setState("done");
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error
          ? err.message
          : t(lang, "Request failed. Please try again.", "অনুরোধ ব্যর্থ হয়েছে। আবার চেষ্টা করুন।"),
      );
    } finally {
      setToken(null);
      setResetKey((k) => k + 1);
    }
  };

  if (state === "done") {
    return (
      <div
        className="p4-success"
        role="status"
        ref={successRef}
        tabIndex={-1}
        style={{ scrollMarginTop: 96 }}
      >
        <h2>{t(lang, "✓ Application received", "✓ আবেদন পৌঁছেছে")}</h2>
        <p>{t(lang, successEn, successBn)}</p>
      </div>
    );
  }

  return (
    <form className="p4-form" onSubmit={submit}>
      <div className="p4-form-grid">
        <label className="p4-field">
          <span>{t(lang, nameLabelEn, nameLabelBn)}</span>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <label className="p4-field">
          <span>{t(lang, "Email address", "ইমেইল ঠিকানা")}</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" />
        </label>
        <label className="p4-field">
          <span>{t(lang, areaLabelEn, areaLabelBn)}</span>
          <select value={area} onChange={(e) => setArea(e.target.value)}>
            {areas.map((a) => (
              <option key={a.value} value={a.value}>
                {t(lang, a.en, a.bn)}
              </option>
            ))}
          </select>
        </label>
        <label className="p4-field">
          <span>{t(lang, "Portfolio / website URL (optional)", "পোর্টফোলিও / ওয়েবসাইট URL (ঐচ্ছিক)")}</span>
          <input type="url" value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} placeholder="https://" />
        </label>
      </div>
      <label className="p4-field">
        <span>{t(lang, "Your message", "আপনার বার্তা")}</span>
        <textarea
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t(lang, messagePlaceholderEn, messagePlaceholderBn)}
        />
      </label>
      <Honeypot value={website} onChange={setWebsite} />
      <TurnstileWidget siteKey={siteKey} onToken={setToken} resetKey={resetKey} />
      {state === "error" && (
        <p className="p4-error" role="alert">{error}</p>
      )}
      <button type="submit" className="btn primary" disabled={state === "sending"}>
        {state === "sending"
          ? t(lang, "Sending…", "পাঠানো হচ্ছে…")
          : t(lang, "Send application", "আবেদন পাঠান")}
      </button>
    </form>
  );
}

const CAREER_AREAS_UI: ApplicationAreaOption[] = [
  { value: "Software development", en: "Software development", bn: "সফটওয়্যার ডেভেলপমেন্ট" },
  { value: "Web design / UI-UX", en: "Web design / UI-UX", bn: "ওয়েব ডিজাইন / UI-UX" },
  { value: "Research & prototyping", en: "Research & prototyping", bn: "গবেষণা ও প্রোটোটাইপিং" },
  { value: "Marketing & community", en: "Marketing & community", bn: "মার্কেটিং ও কমিউনিটি" },
  { value: "Operations & support", en: "Operations & support", bn: "অপারেশন ও সাপোর্ট" },
  { value: "Something else", en: "Something else", bn: "অন্য কিছু" },
];

export function CareersApplyPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[
        { href: "/company", en: "Company", bn: "কোম্পানি" },
        { href: "/company/careers", en: "Careers", bn: "ক্যারিয়ার" },
        { en: "General application", bn: "সাধারণ আবেদন" },
      ]}
      kickerEn="Company · Careers"
      kickerBn="কোম্পানি · ক্যারিয়ার"
      titleEn="Introduce yourself to WHYTRL"
      titleBn="WHYTRL-এর কাছে নিজের পরিচয় দিন"
      leadEn="This is a general application — an introduction, not an application for a specific vacancy. There are no open roles listed right now; when positions open, they will appear on the careers page. We read every introduction."
      leadBn="এটি একটি সাধারণ আবেদন — নিজের পরিচয়, কোনো নির্দিষ্ট শূন্যপদের জন্য আবেদন নয়। এই মুহূর্তে কোনো খোলা পদ তালিকাভুক্ত নেই; পদ খুললে ক্যারিয়ার পেজেই আসবে। প্রতিটি পরিচয় আমরা পড়ি।"
    >
      <ApplicationForm
        kind="CAREER"
        areas={CAREER_AREAS_UI}
        areaLabelEn="Area of interest"
        areaLabelBn="আগ্রহের ক্ষেত্র"
        nameLabelEn="Your name"
        nameLabelBn="আপনার নাম"
        messagePlaceholderEn="Who you are, what you have made, and what you want to build next — and your why for joining WHYTRL."
        messagePlaceholderBn="আপনি কে, কী বানিয়েছেন, আর এরপর কী বানাতে চান — এবং WHYTRL-এ যোগ দেওয়ার আপনার কেন।"
        successEn="Thank you for introducing yourself. This does not confirm any role or interview — if a fitting opportunity opens, we will write to your email. You can also reach us by email."
        successBn="পরিচয় দেওয়ার জন্য ধন্যবাদ। এটি কোনো পদ বা সাক্ষাৎকার নিশ্চিত করে না — উপযুক্ত সুযোগ এলে আপনার ইমেইলে লিখব। ইমেইলেও যোগাযোগ করতে পারেন।"
      />
      <p className="p4-muted" style={{ marginTop: 20 }}>
        {t(lang, "See how the lab works first:", "আগে দেখুন ল্যাব কীভাবে কাজ করে:")}{" "}
        <Link href="/company/careers">{t(lang, "Careers", "ক্যারিয়ার")}</Link> ·{" "}
        <Link href="/company/team">{t(lang, "Team", "টিম")}</Link> ·{" "}
        <Link href="/insights">{t(lang, "Insights", "ইনসাইটস")}</Link>
      </p>
    </PageShell>
  );
}

const PARTNER_TYPES_UI: ApplicationAreaOption[] = [
  { value: "Technology partner", en: "Technology partner", bn: "টেকনোলজি পার্টনার" },
  { value: "Education / training partner", en: "Education / training partner", bn: "শিক্ষা / প্রশিক্ষণ পার্টনার" },
  { value: "Business / client referral partner", en: "Business / client referral partner", bn: "ব্যবসা / ক্লায়েন্ট রেফারেল পার্টনার" },
  { value: "Community partner", en: "Community partner", bn: "কমিউনিটি পার্টনার" },
  { value: "Something else", en: "Something else", bn: "অন্য কিছু" },
];

export function PartnersPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Partners", bn: "পার্টনার" }]}
      kickerEn="WHYTRL Partners"
      kickerBn="WHYTRL পার্টনার"
      titleEn="Build with WHYTRL"
      titleBn="WHYTRL-এর সাথে বানান"
      leadEn="WHYTRL grows with partners — like URDHO, our partner team. If your organisation and WHYTRL could build something neither could build alone, introduce yourself below."
      leadBn="WHYTRL পার্টনারদের সাথে বাড়ে — যেমন URDHO, আমাদের পার্টনার টিম। আপনার প্রতিষ্ঠান ও WHYTRL মিলে এমন কিছু বানাতে পারলে যা একা কেউ পারবে না, নিচে পরিচয় দিন।"
    >
      <div className="card-grid" style={{ marginBottom: 40 }}>
        <article className="info-card">
          <h3>URDHO</h3>
          <p>
            {t(
              lang,
              "Our partner team, building websites, software and IoT projects alongside WHYTRL.",
              "আমাদের পার্টনার টিম, WHYTRL-এর পাশাপাশি ওয়েবসাইট, সফটওয়্যার ও IoT প্রজেক্ট বানাচ্ছে।",
            )}
          </p>
          <Link className="card-link" href="/products/urdho">
            {t(lang, "About URDHO →", "URDHO সম্পর্কে →")}
          </Link>
        </article>
        <article className="info-card">
          <h3>{t(lang, "How partnership starts", "পার্টনারশিপ কীভাবে শুরু হয়")}</h3>
          <p>
            {t(
              lang,
              "With a conversation about why — the problem worth solving together — then a small prototype before any bigger commitment. Terms are agreed in writing, case by case; there is no standard programme to join automatically.",
              "কেন নিয়ে কথোপকথন দিয়ে — একসাথে সমাধানের মতো সমস্যা — তারপর বড় কোনো অঙ্গীকারের আগে ছোট একটি প্রোটোটাইপ। শর্ত প্রতিটি ক্ষেত্রে লিখিতভাবে ঠিক হয়; স্বয়ংক্রিয়ভাবে যোগ দেওয়ার কোনো স্ট্যান্ডার্ড প্রোগ্রাম নেই।",
            )}
          </p>
        </article>
      </div>
      <section className="page-section" style={{ marginTop: 0 }}>
        <h2>{t(lang, "Partner application", "পার্টনার আবেদন")}</h2>
        <ApplicationForm
          kind="PARTNER"
          areas={PARTNER_TYPES_UI}
          areaLabelEn="Partnership type"
          areaLabelBn="পার্টনারশিপের ধরন"
          nameLabelEn="Your name / organisation"
          nameLabelBn="আপনার নাম / প্রতিষ্ঠান"
          messagePlaceholderEn="Who you are, what you do, and the why behind partnering with WHYTRL."
          messagePlaceholderBn="আপনি কে, কী করেন, এবং WHYTRL-এর সাথে পার্টনার হওয়ার পেছনের কেন।"
          successEn="Thank you. We will read your application and reply by email to start the conversation. Submitting does not create a partnership — that is agreed together, in writing."
          successBn="ধন্যবাদ। আপনার আবেদন পড়ে কথোপকথন শুরু করতে ইমেইলে উত্তর দেব। জমা দিলেই পার্টনারশিপ হয় না — সেটি একসাথে লিখিতভাবে ঠিক হয়।"
        />
      </section>
    </PageShell>
  );
}
