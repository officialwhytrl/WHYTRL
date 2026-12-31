"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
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

const COURSE_PREVIEW = 24;

/**
 * Our Courses catalogue: 146 subjects with search + category filters.
 * 114 cards show the real brand/project logo from /public/assets/logos;
 * 32 general subjects use a generic line icon (no single official logo).
 */
export function CoursesSection({
  lang,
  onAsk,
}: {
  lang: Lang;
  onAsk: (courseName: string) => void;
}) {
  const [category, setCategory] = useState<CourseCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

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
    <section className="sec courses-sec" id="courses">
      <div className="wrap">
        <div className="sec-head">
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
              "A catalogue of 146 courses — programming languages from HTML5, Python and Rust to COBOL and Fortran, plus frameworks, tools and design subjects. Search, filter by category, and tap any course to ask us about it.",
              "১৪৬টি কোর্সের ক্যাটালগ — HTML5, Python ও Rust থেকে COBOL ও Fortran পর্যন্ত প্রোগ্রামিং ভাষা, সাথে ফ্রেমওয়ার্ক, টুল ও ডিজাইন বিষয়। খুঁজুন, ক্যাটাগরি অনুযায়ী বাছুন, আর যেকোনো কোর্সে ট্যাপ করে আমাদের কাছে জানতে চান।",
            )}
          </p>
        </div>
        <p style={{ margin: "0 0 22px" }}>
          <Link className="btn small" href="/courses">
            {t(lang, "Open the full course catalogue →", "সম্পূর্ণ কোর্স ক্যাটালগ খুলুন →")}
          </Link>
        </p>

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

        <div className="course-grid">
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
              <CourseCard
                key={course.name}
                course={course}
                lang={lang}
                onAsk={onAsk}
              />
            ))
          )}
        </div>

        {showToggle ? (
          <div className="course-more">
            <button
              type="button"
              onClick={() => {
                setExpanded((value) => !value);
                if (expanded) {
                  document
                    .getElementById("courses")
                    ?.scrollIntoView({ behavior: "smooth" });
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
            "Tap a course and we will pre-fill the contact form below — then send it to us on WhatsApp or email.",
            "একটি কোর্সে ট্যাপ করুন, নিচের যোগাযোগ ফর্মটি তৈরি করে দেব — তারপর WhatsApp বা ইমেইলে পাঠিয়ে দিন।",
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

function CourseCard({
  course,
  lang,
  onAsk,
}: {
  course: Course;
  lang: Lang;
  onAsk: (courseName: string) => void;
}) {
  const [logoFailed, setLogoFailed] = useState(false);
  const showLogo = Boolean(course.logo) && !logoFailed;

  return (
    <div className="course-card-wrap">
    <button
      type="button"
      className="course-card"
      aria-label={
        (lang === "bn" ? "কোর্স সম্পর্কে জানতে চাই: " : "Ask about the course: ") +
        course.name
      }
      onClick={() => onAsk(course.name)}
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
            alt=""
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
    </button>
    <SavedButton
      item={{
        kind: "course",
        id: course.name,
        title: course.name,
        href: `/courses/${courseSlug(course.name)}`,
      }}
    />
    <Link
      className="p4-course-detail-link"
      href={`/courses/${courseSlug(course.name)}`}
      aria-label={
        (lang === "bn" ? "কোর্সের বিবরণ: " : "Course details: ") + course.name
      }
    >
      {t(lang, "Details →", "বিবরণ →")}
    </Link>
    </div>
  );
}
