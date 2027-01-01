"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  courseCategories,
  courseIcons,
  courseSlug,
  courses,
  type Course,
  type CourseCategory,
} from "@/data/courses";
import { t, type Lang } from "@/lib/i18n";
import { SavedButton } from "@/components/widgets/SavedButton";
import { prefersReducedMotion } from "@/components/widgets/ScrollReveal";

const COURSE_PREVIEW = 24;

/**
 * Our Courses catalogue: 220 subjects with search + category filters.
 * 145 cards show the real brand/project logo from /public/assets/logos;
 * 32 general subjects use a generic line icon (no single official logo).
 */
export function CoursesSection({
  lang,
  standalone = false,
}: {
  lang: Lang;
  /** On /courses the page shell already carries the heading. */
  standalone?: boolean;
  // Kept for callers; cards now open the course detail page, where the
  // ask-about action lives.
  onAsk?: (courseName: string) => void;
}) {
  const [category, setCategory] = useState<CourseCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter(
      (course) =>
        (category === "all" || course.category === category) &&
        (!q || course.name.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const capped = category === "all" && !query.trim() && !expanded;
  const shown = capped ? matches.slice(0, COURSE_PREVIEW) : matches;
  const showToggle = category === "all" && !query.trim();

  return (
    <section className="sec courses-sec" id="courses" data-reveal>
      <div className="wrap">
        {!standalone && (<div className="sec-head">
          <div>
            <div className="entry">
              <span className="no">06</span>
              <span>{t(lang, "Learn with WHYTRL", "WHYTRL-এর সাথে শিখুন")}</span>
            </div>
            <h2 className="title">
              {t(lang, "Our", "আমাদের")}{" "}
              <span className="hl">{t(lang, "Courses", "কোর্সসমূহ")}</span>
            </h2>
          </div>
          <p className="sub">
            {t(
              lang,
              "A catalogue of 220 courses — programming languages from HTML5, Python and Rust to COBOL and Fortran, plus frameworks, tools and design subjects. Search, filter by category, and tap any course to see its details.",
              "২২০টি কোর্সের ক্যাটালগ — HTML5, Python ও Rust থেকে COBOL ও Fortran পর্যন্ত প্রোগ্রামিং ভাষা, সাথে ফ্রেমওয়ার্ক, টুল ও ডিজাইন বিষয়। খুঁজুন, ক্যাটাগরি অনুযায়ী বাছুন, আর যেকোনো কোর্সে ট্যাপ করে তার বিবরণ দেখুন।",
            )}
          </p>
        </div>)}
        {!standalone && (<p style={{ margin: "0 0 22px" }}>
          <Link className="btn small" href="/courses">
            {t(lang, "Open the full course catalogue →", "সম্পূর্ণ কোর্স ক্যাটালগ খুলুন →")}
          </Link>
        </p>)}

        <div className="course-tools">
          <div className="course-search">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setExpanded(false);
              }}
              placeholder={t(
                lang,
                "Search courses — e.g. Python, Rust, Flutter",
                "কোর্স খুঁজুন — যেমন Python, Rust, Flutter",
              )}
              aria-label={t(lang, "Search courses", "কোর্স খুঁজুন")}
            />
          </div>

          <div className="course-chips" role="group" aria-label="Course categories">
            {courseCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={category === cat.id ? "on" : undefined}
                aria-pressed={category === cat.id}
                onClick={() => {
                  setCategory(cat.id);
                  setExpanded(false);
                }}
              >
                {t(lang, cat.en, cat.bn)}
              </button>
            ))}
          </div>
        </div>

        <p className="course-count" role="status">
          {lang === "bn"
            ? `${shown.length} / ${courses.length}টি কোর্স দেখানো হচ্ছে`
            : `Showing ${shown.length} of ${courses.length} courses`}
        </p>

        <div className="course-grid" id="course-grid">
          {shown.length === 0 ? (
            <p className="course-empty">
              {t(
                lang,
                "No course found — try a different name.",
                "কোনো কোর্স পাওয়া যায়নি — অন্য নাম দিয়ে খুঁজে দেখুন।",
              )}
            </p>
          ) : (
            shown.map((course) => (
              <CourseCard key={course.name} course={course} lang={lang} />
            ))
          )}
        </div>

        {showToggle ? (
          <div className="course-more">
            <button
              type="button"
              ref={toggleRef}
              aria-expanded={expanded}
              aria-controls="course-grid"
              onClick={() => {
                const collapsing = expanded;
                setExpanded(!expanded);
                if (collapsing) {
                  // The grid shrinks under the button: return to the
                  // section top (instantly under reduced motion) and
                  // keep focus on the toggle, not lost in removed cards.
                  requestAnimationFrame(() => {
                    document.getElementById("courses")?.scrollIntoView({
                      behavior: prefersReducedMotion() ? "auto" : "smooth",
                      block: "start",
                    });
                    toggleRef.current?.focus({ preventScroll: true });
                  });
                }
              }}
            >
              {expanded
                ? t(lang, "Show less ↑", "কম দেখুন ↑")
                : lang === "bn"
                  ? `সব ${courses.length}টি কোর্স দেখুন ↓`
                  : `Show all ${courses.length} courses ↓`}
            </button>
          </div>
        ) : null}

        <p className="course-hint">
          {t(
            lang,
            "Tap any course to open its বিস্তারিত পেজ — with PDFs and learning resources inside.",
            "যেকোনো কোর্সে চাপ দিলে তার বিস্তারিত পেজ খুলবে — ভিতরে PDF ও শেখার রিসোর্সসহ।",
          )}
        </p>
        <p className="course-note">
          {t(
            lang,
            "All product names and logos belong to their respective owners.",
            "সব পণ্যের নাম ও লোগো তাদের নিজ নিজ মালিকের সম্পত্তি।",
          )}
        </p>
      </div>
    </section>
  );
}

function CourseCard({ course, lang }: { course: Course; lang: Lang }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const showLogo = Boolean(course.logo) && !logoFailed;

  return (
    <div className="course-card-wrap">
    <Link
      className="course-card"
      href={`/courses/${courseSlug(course.name)}`}
      aria-label={
        (lang === "bn" ? "কোর্সের বিবরণ দেখুন: " : "View course details: ") +
        course.name
      }
    >
      <span
        className={`course-tile${showLogo && course.lightPlate ? " light" : ""}`}
        style={{
          color: course.color,
          background:
            showLogo && course.lightPlate ? undefined : `${course.color}26`,
          fontSize: showLogo
            ? undefined
            : course.symbol.length <= 1
              ? "1.5rem"
              : course.symbol.length === 2
                ? "1.12rem"
                : course.symbol.length === 3
                  ? ".95rem"
                  : ".82rem",
        }}
      >
        {showLogo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={course.logo}
            alt="" aria-hidden="true"
            width={96}
            height={96}
            loading="lazy"
            decoding="async"
            onError={() => setLogoFailed(true)}
          />
        ) : course.icon ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            dangerouslySetInnerHTML={{
              __html: courseIcons[course.icon] ?? courseIcons.code ?? "",
            }}
          />
        ) : (
          course.symbol
        )}
      </span>
      <span className="course-name">{course.name}</span>
      <span className="course-details-hint">
        {t(lang, "Details →", "বিবরণ →")}
      </span>
    </Link>
    <SavedButton
      item={{
        kind: "course",
        id: course.name,
        title: course.name,
        href: `/courses/${courseSlug(course.name)}`,
      }}
    />
    </div>
  );
}
