"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { insights, type Insight } from "@/data/insights";
import { NAV_GROUPS } from "@/lib/site-nav";
import { useSaved } from "@/lib/saved";
import { PageShell, CtaBand } from "@/components/site/PageShell";
import { AccessibilitySettings } from "@/components/widgets/AccessibilitySettings";
import { ShareButtons } from "@/components/widgets/ShareButtons";

export interface DbInsightCard {
  slug: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  bodyEn: string;
  bodyBn: string;
  dateLabel: string;
}

/**
 * A DB-published insight has no detail route yet (/insights/[slug] only
 * serves the static articles), so the card itself expands to the full
 * text instead of linking to a page that would 404.
 */
function DbInsightCardView({ post }: { post: DbInsightCard }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const title = lang === "bn" && post.titleBn ? post.titleBn : post.titleEn;
  const summary = lang === "bn" ? post.summaryBn : post.summaryEn;
  const body = lang === "bn" ? post.bodyBn || post.bodyEn : post.bodyEn || post.bodyBn;
  const paragraphs = body
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const intro = summary || paragraphs[0] || "";
  const rest = summary
    ? paragraphs.filter((p) => p !== summary.trim())
    : paragraphs.slice(1);
  const panelId = `db-insight-${post.slug}`;
  return (
    <article className="info-card">
      <p className="launcher-status">{post.dateLabel}</p>
      <h2>{title}</h2>
      {intro ? <p>{intro}</p> : null}
      {open && rest.length > 0 ? (
        <div id={panelId}>
          {rest.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      ) : null}
      {rest.length > 0 ? (
        <button
          type="button"
          className="card-link"
          style={{
            background: "none",
            border: "none",
            font: "inherit",
            cursor: "pointer",
            textAlign: "left",
          }}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          {open
            ? t(lang, "Show less ↑", "কম দেখান ↑")
            : t(lang, "Read article →", "লেখাটি পড়ুন →")}
        </button>
      ) : null}
    </article>
  );
}

export function InsightsIndex({ posts = [] }: { posts?: DbInsightCard[] }) {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Insights", bn: "ইনসাইটস" }]}
      kickerEn="WHYTRL Insights"
      kickerBn="WHYTRL ইনসাইটস"
      titleEn="Insights"
      titleBn="ইনসাইটস"
      leadEn="How WHYTRL thinks and builds — our method, our product family, and learning in public."
      leadBn="WHYTRL কীভাবে ভাবে ও বানায় — আমাদের পদ্ধতি, প্রোডাক্ট পরিবার, আর প্রকাশ্যে শেখা।"
    >
      <div className="card-grid">
        {posts.map((post) => (
          <DbInsightCardView key={post.slug} post={post} />
        ))}
        {insights.map((a) => {
          const copy = lang === "bn" ? a.bn : a.en;
          return (
            <article key={a.slug} className="info-card">
              <p className="launcher-status">{t(lang, a.dateLabel, a.dateLabel.replace("December 2026", "ডিসেম্বর ২০২৬"))}</p>
              <h2>{copy.title}</h2>
              <p>{copy.summary}</p>
              <Link className="card-link" href={`/insights/${a.slug}`}>
                {t(lang, "Read article →", "লেখাটি পড়ুন →")}
              </Link>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}

export function InsightArticle({ article }: { article: Insight }) {
  const { lang } = useLang();
  const copy = lang === "bn" ? article.bn : article.en;
  const others = insights.filter((a) => a.slug !== article.slug);
  return (
    <PageShell
      trail={[
        { href: "/insights", en: "Insights", bn: "ইনসাইটস" },
        { en: article.en.title, bn: article.bn.title },
      ]}
      kickerEn={`Insights · ${article.dateLabel} · WHYTRL`}
      kickerBn={`ইনসাইটস · ${article.dateLabel.replace("December 2026", "ডিসেম্বর ২০২৬")} · WHYTRL`}
      titleEn={article.en.title}
      titleBn={article.bn.title}
      leadEn={article.en.summary}
      leadBn={article.bn.summary}
    >
      <article className="prose insight-body">
        {copy.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </article>
      <ShareButtons title={copy.title} />
      <section className="page-section">
        <h2>{t(lang, "More insights", "আরও ইনসাইটস")}</h2>
        <div className="card-grid">
          {others.map((a) => {
            const c = lang === "bn" ? a.bn : a.en;
            return (
              <article key={a.slug} className="info-card">
                <p className="launcher-status">{t(lang, a.dateLabel, a.dateLabel.replace("December 2026", "ডিসেম্বর ২০২৬"))}</p>
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <Link className="card-link" href={`/insights/${a.slug}`}>
                  {t(lang, "Read article →", "লেখাটি পড়ুন →")}
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <CtaBand
        titleEn="Have a why of your own?"
        titleBn="আপনার নিজের কেন আছে?"
        bodyEn="Bring us the problem. We will ask the right questions, prototype, then build."
        bodyBn="সমস্যাটা নিয়ে আসুন। সঠিক প্রশ্ন করব, প্রোটোটাইপ বানাব, তারপর তৈরি করব।"
      />
    </PageShell>
  );
}

export function AccessibilityPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Accessibility", bn: "অ্যাক্সেসিবিলিটি" }]}
      kickerEn="Accessibility"
      kickerBn="অ্যাক্সেসিবিলিটি"
      titleEn="Accessibility at WHYTRL"
      titleBn="WHYTRL-এ অ্যাক্সেসিবিলিটি"
      leadEn="Technology should work for everyone. This page states our target, what we have built, and what still needs work."
      leadBn="প্রযুক্তি সবার জন্য কাজ করা উচিত। এই পেজে আমাদের লক্ষ্য, যা তৈরি করেছি, আর যা এখনো বাকি — সব স্পষ্ট করে বলা আছে।"
    >
      <section className="page-section prose">
        <h2>{t(lang, "Our target", "আমাদের লক্ষ্য")}</h2>
        <p>
          {t(
            lang,
            "We aim to meet WCAG 2.2 AA: keyboard navigation everywhere, visible focus, skip-to-content, labelled controls, sufficient contrast in light and dark modes, and respect for reduced-motion preferences.",
            "আমাদের লক্ষ্য WCAG 2.2 AA মানা: সব জায়গায় কীবোর্ড নেভিগেশন, দৃশ্যমান ফোকাস, skip-to-content, লেবেলযুক্ত কন্ট্রোল, লাইট ও ডার্ক দুই মোডেই যথেষ্ট কনট্রাস্ট, আর reduced-motion পছন্দের প্রতি সম্মান।",
          )}
        </p>
        <h2>{t(lang, "Reading settings", "পড়ার সেটিংস")}</h2>
        <p>
          {t(
            lang,
            "Adjust text size, motion and contrast below. Settings apply site-wide on this device.",
            "নিচে লেখার আকার, গতি ও কনট্রাস্ট ঠিক করুন। সেটিংস এই ডিভাইসে পুরো সাইটে প্রযোজ্য হবে।",
          )}
        </p>
        <AccessibilitySettings />
        <h2>{t(lang, "Known limitations", "জানা সীমাবদ্ধতা")}</h2>
        <p>
          {t(
            lang,
            "Honestly: some course logos are images without text equivalents beyond the course name beside them; the site assistant answers by text only; and full screen-reader testing with every assistive technology is still in progress. We would rather list these than pretend they do not exist.",
            "সৎভাবে বললে: কিছু কোর্স লোগো ছবি, পাশের কোর্সের নাম ছাড়া আলাদা টেক্সট বিকল্প নেই; সাইট সহকারী শুধু টেক্সটে উত্তর দেয়; আর সব assistive technology দিয়ে পূর্ণ screen-reader পরীক্ষা এখনো চলছে। এগুলো নেই বলে ভান করার চেয়ে তালিকা করে দেওয়াই ভালো।",
          )}
        </p>
        <h2>{t(lang, "Tell us what blocks you", "কী বাধা দিচ্ছে জানান")}</h2>
        <p>
          {t(
            lang,
            "If any part of WHYTRL is hard to use, email us and tell us the page and the problem. Accessibility feedback goes to the top of our list.",
            "WHYTRL-এর কোনো অংশ ব্যবহারে কঠিন হলে ইমেইল করে পেজ ও সমস্যাটা জানান। অ্যাক্সেসিবিলিটি মতামত আমাদের তালিকার সবার উপরে থাকে।",
          )}
        </p>
      </section>
    </PageShell>
  );
}

export function SavedPage() {
  const { lang } = useLang();
  const { items, remove } = useSaved();
  return (
    <PageShell
      trail={[{ en: "Saved", bn: "সেভ করা" }]}
      kickerEn="Your list"
      kickerBn="আপনার তালিকা"
      titleEn="Saved courses & products"
      titleBn="সেভ করা কোর্স ও প্রোডাক্ট"
      leadEn="Bookmarked on this device only — no account needed, nothing is sent anywhere."
      leadBn="শুধু এই ডিভাইসে বুকমার্ক করা — অ্যাকাউন্ট লাগে না, কোথাও পাঠানো হয় না।"
    >
      {items.length === 0 ? (
        <section className="page-section prose">
          <p>
            {t(
              lang,
              "Nothing saved yet. Tap the ☆ on any course or product to keep it here.",
              "এখনো কিছু সেভ হয়নি। যেকোনো কোর্স বা প্রোডাক্টে ☆ চাপলেই এখানে থাকবে।",
            )}
          </p>
          <p>
            <Link className="btn primary" href="/courses">
              {t(lang, "Browse courses →", "কোর্স দেখুন →")}
            </Link>{" "}
            <Link className="btn" href="/products">
              {t(lang, "Browse products →", "প্রোডাক্ট দেখুন →")}
            </Link>
          </p>
        </section>
      ) : (
        <div className="card-grid">
          {items.map((item) => (
            <article key={`${item.kind}-${item.id}`} className="info-card">
              <p className="launcher-status">
                {item.kind === "course"
                  ? t(lang, "Course", "কোর্স")
                  : t(lang, "Product", "প্রোডাক্ট")}
              </p>
              <h2>{item.title}</h2>
              <p>
                <Link className="card-link" href={item.href}>
                  {t(lang, "Open →", "খুলুন →")}
                </Link>{" "}
                <button
                  type="button"
                  className="saved-remove"
                  onClick={() => remove(item.kind, item.id)}
                >
                  {t(lang, "Remove", "সরান")}
                </button>
              </p>
            </article>
          ))}
        </div>
      )}
    </PageShell>
  );
}

interface HealthData {
  status: string;
  time: string;
  checks: Record<string, string>;
}

export function StatusPage() {
  const { lang } = useLang();
  const [health, setHealth] = useState<HealthData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/health")
      .then(async (res) => {
        const data = (await res.json()) as HealthData;
        setHealth(data);
      })
      .catch(() => setFailed(true));
  }, []);

  const label = (v: string) =>
    v === "ok"
      ? t(lang, "Operational", "চলছে")
      : v === "configured"
        ? t(lang, "Configured", "সেট করা আছে")
        : v === "not_configured"
          ? t(lang, "Not configured yet", "এখনো সেট হয়নি")
          : t(lang, "Problem detected", "সমস্যা ধরা পড়েছে");

  return (
    <PageShell
      trail={[{ en: "Status", bn: "স্ট্যাটাস" }]}
      kickerEn="System status"
      kickerBn="সিস্টেম স্ট্যাটাস"
      titleEn="WHYTRL status"
      titleBn="WHYTRL স্ট্যাটাস"
      leadEn="A live check of the WHYTRL platform, straight from our health endpoint — including anything not configured yet. No invented uptime numbers."
      leadBn="আমাদের health endpoint থেকে সরাসরি WHYTRL প্ল্যাটফর্মের লাইভ অবস্থা — যা এখনো সেট হয়নি তাওসহ। বানানো uptime সংখ্যা নেই।"
    >
      <section className="page-section" style={{ marginTop: 0 }}>
        <h2>{t(lang, "Current checks", "বর্তমান যাচাই")}</h2>
        {failed && (
          <p role="alert">
            {t(lang, "Could not reach the health endpoint — the API may be down.", "Health endpoint-এ পৌঁছানো যায়নি — API বন্ধ থাকতে পারে।")}
          </p>
        )}
        {!health && !failed && <p>{t(lang, "Checking…", "যাচাই হচ্ছে…")}</p>}
        {health && (
          <div className="card-grid">
            <article className="info-card">
              <h3>{t(lang, "Website & API", "ওয়েবসাইট ও API")}</h3>
              <p className="status-pill">{label(health.status)}</p>
              <p>
                <small>
                  {t(lang, "Checked at", "যাচাইয়ের সময়")}:{" "}
                  {new Date(health.time).toLocaleString(lang === "bn" ? "bn-BD" : "en-GB")}
                </small>
              </p>
            </article>
            {Object.entries(health.checks).map(([key, value]) => (
              <article key={key} className="info-card">
                <h3>
                  {
                    {
                      database: t(lang, "Database", "ডেটাবেস"),
                      googleAuth: "Google sign-in",
                      microsoftAuth: "Microsoft sign-in",
                      turnstile: t(lang, "Bot protection (Turnstile)", "বট সুরক্ষা (Turnstile)"),
                    }[key] ?? key
                  }
                </h3>
                <p className="status-pill">{label(value)}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="page-section">
        <h2>{t(lang, "How to read this page", "এই পেজ কীভাবে পড়বেন")}</h2>
        <p>
          {t(
            lang,
            "“Operational” means the check passed just now. “Configured” means that piece is switched on in this deployment. “Not configured yet” means it is not switched on here — we show that plainly instead of hiding it or claiming it works. This page reports the live check only; we do not publish an uptime percentage.",
            "“চলছে” মানে যাচাইটি এইমাত্র সফল হয়েছে। “সেট করা আছে” মানে ওই অংশটি এই deployment-এ চালু আছে। “এখনো সেট হয়নি” মানে এখানে তা চালু নেই — লুকিয়ে না রেখে বা কাজ করছে বলে দাবি না করে আমরা তা সোজাসুজি দেখাই। এই পেজ শুধু লাইভ যাচাই জানায়; আমরা uptime শতাংশ প্রকাশ করি না।",
          )}
        </p>
        <p>
          {t(
            lang,
            "Something not working for you? Tell us what you saw by email — our only public contact.",
            "আপনার ক্ষেত্রে কিছু কাজ না করলে যা দেখেছেন তা ইমেইলে জানান — এটাই আমাদের একমাত্র সবার জন্য যোগাযোগ।",
          )}
        </p>
        <div className="product-actions">
          <a className="btn primary" href="mailto:officialwhytrl@gmail.com?subject=Status%20report">
            {t(lang, "Email us", "ইমেইল করুন")}
          </a>
          <Link className="btn" href="/security">
            {t(lang, "How we protect the platform", "প্ল্যাটফর্ম কীভাবে রক্ষা করি")}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

const CHANGELOG: { date: string; dateBn: string; en: string; bn: string }[] = [
  {
    date: "January 2027",
    dateBn: "জানুয়ারি ২০২৭",
    en: "WHYTRL Code v3.6.0: import VS Code .vsix packages with an honest compatibility report, and the WHYTRL Extension Gallery grows to 21 extensions. On this site: self-hosted fonts, error pages, bilingual sign-in, and a full audit pass over every page in English and Bangla, light and dark.",
    bn: "WHYTRL Code v3.6.0: সৎ সামঞ্জস্য প্রতিবেদনসহ VS Code-এর .vsix প্যাকেজ আমদানি, আর WHYTRL Extension Gallery বেড়ে ২১টি এক্সটেনশন। এই সাইটে: নিজস্ব হোস্ট করা ফন্ট, ত্রুটি পেজ, দ্বিভাষিক সাইন ইন, আর ইংরেজি ও বাংলা, হালকা ও গাঢ় — সব পেজের পূর্ণ যাচাই।",
  },
  {
    date: "December 2026",
    dateBn: "ডিসেম্বর ২০২৬",
    en: "Course catalogue reaches 220 subjects with 906 learning resources and 355 PDFs, each course with its own detail page, levelled resources and an in-page PDF reader with a clear way back. WHYTRL Code goes live on the web with FIDARAR AI inside.",
    bn: "কোর্স তালিকা পৌঁছেছে ২২০ বিষয়ে, ৯০৬টি শেখার রিসোর্স ও ৩৫৫টি PDF সহ; প্রতিটি কোর্সের নিজস্ব বিস্তারিত পেজ, স্তর অনুযায়ী রিসোর্স আর স্পষ্ট ফেরার পথসহ পেজের ভেতরেই PDF পড়ার ব্যবস্থা। WHYTRL Code ভেতরে FIDARAR AI নিয়ে ওয়েবে লাইভ।",
  },
  {
    date: "December 2026",
    dateBn: "ডিসেম্বর ২০২৬",
    en: "Platform depth: admin analytics, content management, support tickets, privacy center, public API with API keys and signed webhooks, two-factor authentication, quote estimator, careers and partner applications, help center and consultation booking.",
    bn: "প্ল্যাটফর্মের গভীরতা: অ্যাডমিন বিশ্লেষণ, কনটেন্ট ব্যবস্থাপনা, সাপোর্ট টিকিট, গোপনীয়তা কেন্দ্র, API কী ও স্বাক্ষরিত ওয়েবহুকসহ পাবলিক API, দুই-স্তরের যাচাই, কোট অনুমান, ক্যারিয়ার ও পার্টনার আবেদন, সাহায্য কেন্দ্র ও পরামর্শ বুকিং।",
  },
  {
    date: "December 2026",
    dateBn: "ডিসেম্বর ২০২৬",
    en: "Phase 2 features: command palette (Ctrl/Cmd+K), site assistant, PWA install + offline page, account page, newsletter signup, insights articles, accessibility settings, cookie notice, page feedback, saved courses/products, status and changelog pages.",
    bn: "Phase 2 ফিচার: command palette (Ctrl/Cmd+K), সাইট সহকারী, PWA ইনস্টল + অফলাইন পেজ, অ্যাকাউন্ট পেজ, নিউজলেটার সাইনআপ, ইনসাইটস লেখা, অ্যাক্সেসিবিলিটি সেটিংস, কুকি নোটিশ, পেজ মতামত, সেভ করা কোর্স/প্রোডাক্ট, স্ট্যাটাস ও changelog পেজ।",
  },
  {
    date: "December 2026",
    dateBn: "ডিসেম্বর ২০২৬",
    en: "Multi-page company site: product pages for Cyberlocked, FIDARAR AI, FIDARAR Business and URDHO; services, courses, company, team, careers, newsroom, support, contact, security, developers, privacy and terms pages; mega menu, site search, dark mode and SEO structured data.",
    bn: "বহু-পেজের কোম্পানি সাইট: Cyberlocked, FIDARAR AI, FIDARAR Business ও URDHO-র প্রোডাক্ট পেজ; সেবা, কোর্স, কোম্পানি, টিম, ক্যারিয়ার, নিউজরুম, সাপোর্ট, যোগাযোগ, নিরাপত্তা, ডেভেলপার, গোপনীয়তা ও শর্ত পেজ; mega menu, সাইট সার্চ, ডার্ক মোড ও SEO structured data।",
  },
  {
    date: "December 2026",
    dateBn: "ডিসেম্বর ২০২৬",
    en: "Professional platform: Next.js codebase with admin panel, Google/Microsoft sign-in, Turnstile bot protection, PostgreSQL database, and Vercel/Render deployment configuration. All 118 logo images uploaded to GitHub.",
    bn: "প্রফেশনাল প্ল্যাটফর্ম: অ্যাডমিন প্যানেল, Google/Microsoft সাইন-ইন, Turnstile বট সুরক্ষা, PostgreSQL ডেটাবেস ও Vercel/Render deployment কনফিগারেশনসহ Next.js কোডবেস। সব ১১৮টি লোগো ছবি GitHub-এ আপলোড।",
  },
  {
    date: "December 2026",
    dateBn: "ডিসেম্বর ২০২৬",
    en: "WHYTRL official website launched in English and Bangla with the why / how identity, product family, 146-course catalogue with real logos, and direct email contact.",
    bn: "কেন / কীভাবে পরিচয়, প্রোডাক্ট পরিবার, আসল লোগোসহ ১৪৬ কোর্সের তালিকা আর সরাসরি ইমেইল যোগাযোগ নিয়ে ইংরেজি ও বাংলায় WHYTRL অফিসিয়াল ওয়েবসাইট চালু।",
  },
];

export function ChangelogPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Changelog", bn: "পরিবর্তনের তালিকা" }]}
      kickerEn="What's new"
      kickerBn="নতুন কী"
      titleEn="Changelog"
      titleBn="পরিবর্তনের তালিকা"
      leadEn="Real milestones in the WHYTRL platform, newest first."
      leadBn="WHYTRL প্ল্যাটফর্মের বাস্তব মাইলফলক, নতুন থেকে পুরনো।"
    >
      <div className="card-grid">
        {CHANGELOG.map((entry, i) => (
          <article key={i} className="info-card">
            <p className="launcher-status">{t(lang, entry.date, entry.dateBn)}</p>
            <p>{t(lang, entry.en, entry.bn)}</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}

export function SitemapPage() {
  const { lang } = useLang();
  const extra = [
    { href: "/insights", en: "Insights", bn: "ইনসাইটস" },
    { href: "/saved", en: "Saved", bn: "সেভ করা" },
    { href: "/account", en: "My account", bn: "আমার অ্যাকাউন্ট" },
    { href: "/accessibility", en: "Accessibility", bn: "অ্যাক্সেসিবিলিটি" },
    { href: "/status", en: "Status", bn: "স্ট্যাটাস" },
    { href: "/changelog", en: "Changelog", bn: "পরিবর্তনের তালিকা" },
    { href: "/privacy", en: "Privacy Policy", bn: "গোপনীয়তা নীতি" },
    { href: "/terms", en: "Terms of Use", bn: "ব্যবহারের শর্ত" },
  ];
  return (
    <PageShell
      trail={[{ en: "Sitemap", bn: "সাইটম্যাপ" }]}
      kickerEn="All pages"
      kickerBn="সব পেজ"
      titleEn="Sitemap"
      titleBn="সাইটম্যাপ"
      leadEn="Every public page on whytrl, grouped the way the menu groups them."
      leadBn="WHYTRL-এর সব পাবলিক পেজ, মেনুর গ্রুপ অনুযায়ী সাজানো।"
    >
      <div className="card-grid">
        {NAV_GROUPS.map((group) => (
          <article key={group.id} className="info-card">
            <h3>{t(lang, group.en, group.bn)}</h3>
            <ul className="sitemap-list">
              {group.links.map((l) => (
                <li key={l.href + l.en}>
                  <Link href={l.href}>{t(lang, l.en, l.bn)}</Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
        <article className="info-card">
          <h3>{t(lang, "More", "আরও")}</h3>
          <ul className="sitemap-list">
            {extra.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{t(lang, l.en, l.bn)}</Link>
              </li>
            ))}
            {insights.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`}>{t(lang, a.en.title, a.bn.title)}</Link>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </PageShell>
  );
}

export function OfflinePage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Offline", bn: "অফলাইন" }]}
      kickerEn="No connection"
      kickerBn="সংযোগ নেই"
      titleEn="You are offline"
      titleBn="আপনি অফলাইনে আছেন"
      leadEn="This page is saved on your device so WHYTRL still answers when the network does not."
      leadBn="নেটওয়ার্ক না থাকলেও WHYTRL যাতে সাড়া দেয়, এই পেজটি আপনার ডিভাইসে সংরক্ষিত আছে।"
    >
      <section className="page-section prose">
        <p>
          {t(
            lang,
            "Check your connection and try again. You can email us when you are back online.",
            "সংযোগ যাচাই করে আবার চেষ্টা করুন। অনলাইনে ফিরলে ইমেইল করতে পারবেন।",
          )}
        </p>
        <p>
          <button type="button" className="btn primary" onClick={() => window.location.reload()}>
            {t(lang, "Try again", "আবার চেষ্টা করুন")}
          </button>
        </p>
      </section>
    </PageShell>
  );
}

export function UnsubscribedPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[{ en: "Newsletter", bn: "নিউজলেটার" }]}
      kickerEn="Newsletter"
      kickerBn="নিউজলেটার"
      titleEn="You are unsubscribed"
      titleBn="আপনি unsubscribe করেছেন"
      leadEn="You will not receive WHYTRL newsletter emails. Changed your mind? Subscribe again any time from the footer."
      leadBn="WHYTRL নিউজলেটার ইমেইল আর পাবেন না। মত বদলালে ফুটার থেকে যেকোনো সময় আবার সাবস্ক্রাইব করতে পারবেন।"
    >
      <section className="page-section prose">
        <p>
          <Link className="btn primary" href="/">
            {t(lang, "Back to WHYTRL home →", "WHYTRL হোমে ফিরুন →")}
          </Link>
        </p>
      </section>
    </PageShell>
  );
}
