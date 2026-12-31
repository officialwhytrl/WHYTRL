"use client";

import Link from "next/link";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/language";
import { members } from "@/data/members";
import { CtaBand, PageShell } from "@/components/site/PageShell";
import { NewsletterForm } from "@/components/widgets/NewsletterForm";

export function CompanyIndex() {
  const { lang } = useLang();
  const pillars = [
    {
      en: { h: "Mission", p: "To research real problems and engineer websites, software and digital products that answer them — starting from কেন, always." },
      bn: { h: "মিশন", p: "বাস্তব সমস্যা গবেষণা করে তার উত্তর হিসেবে ওয়েবসাইট, সফটওয়্যার ও ডিজিটাল প্রোডাক্ট তৈরি করা — সবসময় কেন থেকে শুরু করে।" },
    },
    {
      en: { h: "Vision", p: "To grow from Dhaka, Bangladesh into a global technology company serving people in every country, in the manner of Google and Microsoft." },
      bn: { h: "ভিশন", p: "ঢাকা, বাংলাদেশ থেকে বেড়ে Google ও Microsoft-এর মতো পৃথিবীর সব দেশের মানুষকে সেবা দেওয়া বৈশ্বিক প্রযুক্তি কোম্পানি হয়ে ওঠা।" },
    },
    {
      en: { h: "Philosophy", p: "কেন (why) before কীভাবে (how). Every great product starts with a question; we research the problem, prototype quickly, build, and learn." },
      bn: { h: "দর্শন", p: "কীভাবে-র আগে কেন। প্রতিটি দারুণ প্রোডাক্ট শুরু হয় একটি প্রশ্ন থেকে; আমরা সমস্যা গবেষণা করি, দ্রুত প্রোটোটাইপ বানাই, তৈরি করি এবং শিখি।" },
    },
  ];
  return (
    <PageShell
      trail={[{ en: "Company", bn: "কোম্পানি" }]}
      kickerEn="Company"
      kickerBn="কোম্পানি"
      titleEn="Ask কেন? Build কীভাবে।"
      titleBn="আগে কেন? তারপর কীভাবে।"
      leadEn="WHYTRL — Why Technology And Research Labs — is a technology and research company based in Dhaka, Bangladesh, building websites, software and a growing family of products."
      leadBn="WHYTRL — Why Technology And Research Labs — ঢাকা, বাংলাদেশ-ভিত্তিক একটি টেকনোলজি ও গবেষণা কোম্পানি, যা ওয়েবসাইট, সফটওয়্যার ও বাড়তে থাকা প্রোডাক্ট পরিবার তৈরি করছে।"
    >
      <div className="card-grid">
        {pillars.map((pillar) => {
          const copy = lang === "bn" ? pillar.bn : pillar.en;
          return (
            <article key={pillar.en.h} className="info-card">
              <h2>{copy.h}</h2>
              <p>{copy.p}</p>
            </article>
          );
        })}
      </div>

      <section className="page-section">
        <h2>{t(lang, "How we work", "আমরা কীভাবে কাজ করি")}</h2>
        <p>
          {t(
            lang,
            "Five steps, every time: কেন — understand the problem; কীভাবে — design the approach; prototype — show something real early; build — engineer it properly; learn — measure, improve, repeat. That is the R in WHYTRL: research is not a department, it is the method.",
            "প্রতিবার পাঁচটি ধাপ: কেন — সমস্যা বোঝা; কীভাবে — পদ্ধতি ডিজাইন করা; প্রোটোটাইপ — আগেভাগে বাস্তব কিছু দেখানো; বানাও — ঠিকমতো তৈরি করা; শেখো — মাপা, উন্নত করা, আবার করা। এটাই WHYTRL-এর R: গবেষণা কোনো বিভাগ নয়, এটাই পদ্ধতি।",
          )}
        </p>
        <div className="card-grid" style={{ marginTop: 24 }}>
          <article className="info-card">
            <h3>{t(lang, "Our team", "আমাদের টিম")}</h3>
            <p>{t(lang, "The four people behind WHYTRL and our partner URDHO.", "WHYTRL ও আমাদের পার্টনার URDHO-র পেছনের চারজন মানুষ।")}</p>
            <Link className="card-link" href="/company/team">
              {t(lang, "Meet the team →", "টিমের সাথে পরিচিত হোন →")}
            </Link>
          </article>
          <article className="info-card">
            <h3>{t(lang, "Our products", "আমাদের প্রোডাক্ট")}</h3>
            <p>{t(lang, "Cyberlocked, FIDARAR AI, FIDARAR Business, WHYTRL Code and partner URDHO.", "Cyberlocked, FIDARAR AI, FIDARAR Business, WHYTRL Code ও পার্টনার URDHO।")}</p>
            <Link className="card-link" href="/products">
              {t(lang, "Explore products →", "প্রোডাক্ট দেখুন →")}
            </Link>
          </article>
          <article className="info-card">
            <h3>{t(lang, "Work with us", "আমাদের সাথে কাজ করুন")}</h3>
            <p>{t(lang, "Careers, collaboration and the newsroom.", "ক্যারিয়ার, সহযোগিতা ও নিউজরুম।")}</p>
            <Link className="card-link" href="/company/careers">
              {t(lang, "Careers →", "ক্যারিয়ার →")}
            </Link>
          </article>
        </div>
      </section>

      <CtaBand
        titleEn="Have a কেন of your own?"
        titleBn="আপনার নিজের একটি কেন আছে?"
        bodyEn="Bring us the problem. We will research it, prototype an answer, and build it with you."
        bodyBn="সমস্যাটা নিয়ে আসুন। আমরা গবেষণা করব, উত্তরের প্রোটোটাইপ বানাব, এবং আপনার সাথে তৈরি করব।"
      />
    </PageShell>
  );
}

export function TeamPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[
        { href: "/company", en: "Company", bn: "কোম্পানি" },
        { en: "Team", bn: "টিম" },
      ]}
      kickerEn="Company · Team"
      kickerBn="কোম্পানি · টিম"
      titleEn="The people behind WHYTRL"
      titleBn="WHYTRL-এর পেছনের মানুষেরা"
      leadEn="Four people, one shared goal: build a technology company that serves people in every country."
      leadBn="চারজন মানুষ, একটি ভাগ করা লক্ষ্য: এমন প্রযুক্তি কোম্পানি গড়া যা পৃথিবীর সব দেশের মানুষকে সেবা দেয়।"
    >
      <div className="people-grid">
        {members.map((m) => {
          const copy = lang === "bn" ? m.bn : m.en;
          return (
            <article key={m.name} className="member-card">
              <div className="member-init" aria-hidden="true">{m.init}</div>
              <h2>{m.name}</h2>
              <p className="member-role">{copy.role}</p>
              <p>{copy.bio}</p>
              <p className="member-meta">{copy.focus}</p>
              <p className="member-meta">{copy.where}</p>
            </article>
          );
        })}
      </div>
      <CtaBand
        titleEn="Want this team on your project?"
        titleBn="এই টিমকে আপনার প্রজেক্টে চান?"
        bodyEn="Tell us what you are building. We reply with questions, a plan and a prototype path."
        bodyBn="কী বানাচ্ছেন জানান। প্রশ্ন, পরিকল্পনা ও প্রোটোটাইপের পথ নিয়ে উত্তর দেব।"
      />
    </PageShell>
  );
}

export function CareersPage() {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[
        { href: "/company", en: "Company", bn: "কোম্পানি" },
        { en: "Careers", bn: "ক্যারিয়ার" },
      ]}
      kickerEn="Company · Careers"
      kickerBn="কোম্পানি · ক্যারিয়ার"
      titleEn="Build the lab with us"
      titleBn="আমাদের সাথে ল্যাব গড়ুন"
      leadEn="WHYTRL is growing from Dhaka toward every country. We hire for curiosity first: people who ask কেন before কীভাবে."
      leadBn="WHYTRL ঢাকা থেকে সব দেশের দিকে বাড়ছে। আমরা আগে কৌতূহল দেখি: যারা কীভাবে-র আগে কেন জিজ্ঞেস করে।"
    >
      <section className="page-section" style={{ marginTop: 0 }}>
        <h2>{t(lang, "Open roles", "খোলা পদ")}</h2>
        <p>
          {t(
            lang,
            "There are no open roles listed right now. We would rather post nothing than post a role that is not real. When positions open, they will appear on this page.",
            "এই মুহূর্তে কোনো খোলা পদ তালিকাভুক্ত নেই। অবাস্তব পদ দেওয়ার চেয়ে কিছু না দেওয়াই ভালো মনে করি। পদ খুললে এই পেজেই আসবে।",
          )}
        </p>
      </section>
      <section className="page-section">
        <h2>{t(lang, "Introduce yourself anyway", "তবু নিজের পরিচয় দিন")}</h2>
        <p>
          {t(
            lang,
            "If you build, design, research or grow communities — and the কেন / কীভাবে way of working sounds like you — write to officialwhytrl@gmail.com with who you are, what you have made, and what you want to build next. We read every introduction.",
            "আপনি যদি বানান, ডিজাইন করেন, গবেষণা করেন বা কমিউনিটি বাড়ান — আর কেন / কীভাবে পদ্ধতি আপনার মতো শোনায় — officialwhytrl@gmail.com-এ লিখুন: আপনি কে, কী বানিয়েছেন, আর এরপর কী বানাতে চান। প্রতিটি পরিচয় আমরা পড়ি।",
          )}
        </p>
        <div className="product-actions">
          <a className="btn primary" href="mailto:officialwhytrl@gmail.com?subject=Introducing%20myself%20to%20WHYTRL">
            officialwhytrl@gmail.com
          </a>
          <Link className="btn" href="/company/careers/apply">
            {t(lang, "General application form", "সাধারণ আবেদন ফর্ম")}
          </Link>
          <Link className="btn" href="/company/team">
            {t(lang, "Meet the team", "টিমের সাথে পরিচিত হোন")}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

export interface DbPostCard {
  slug: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  bodyEn: string;
  bodyBn: string;
  dateLabel: string;
}

export function NewsroomPage({ posts = [] }: { posts?: DbPostCard[] }) {
  const { lang } = useLang();
  return (
    <PageShell
      trail={[
        { href: "/company", en: "Company", bn: "কোম্পানি" },
        { en: "Newsroom", bn: "নিউজরুম" },
      ]}
      kickerEn="Company · Newsroom"
      kickerBn="কোম্পানি · নিউজরুম"
      titleEn="Newsroom"
      titleBn="নিউজরুম"
      leadEn="Announcements from WHYTRL — published here when there is something real to announce, not before."
      leadBn="WHYTRL-এর ঘোষণা — ঘোষণা করার মতো বাস্তব কিছু থাকলেই এখানে প্রকাশ হবে, তার আগে নয়।"
    >
      <div className="card-grid">
        {posts.map((post) => (
          <article key={post.slug} className="info-card">
            <p className="launcher-status">{post.dateLabel}</p>
            <h2>{lang === "bn" && post.titleBn ? post.titleBn : post.titleEn}</h2>
            <p>{lang === "bn" && (post.summaryBn || post.bodyBn) ? post.summaryBn || post.bodyBn : post.summaryEn || post.bodyEn}</p>
          </article>
        ))}
        <article className="info-card">
          <p className="launcher-status">December 2026</p>
          <h3>{t(lang, "WHYTRL platform takes shape", "WHYTRL প্ল্যাটফর্ম রূপ নিচ্ছে")}</h3>
          <p>
            {t(
              lang,
              "WHYTRL's official website has grown into a full platform: a multi-page company site in English and বাংলা, product pages for Cyberlocked, FIDARAR AI and FIDARAR Business, an admin panel, Google/Microsoft sign-in and bot protection — built to deploy on Vercel and Render.",
              "WHYTRL-এর অফিসিয়াল ওয়েবসাইট পূর্ণ প্ল্যাটফর্মে রূপ নিয়েছে: ইংরেজি ও বাংলায় বহু-পেজের কোম্পানি সাইট, Cyberlocked, FIDARAR AI ও FIDARAR Business-এর প্রোডাক্ট পেজ, অ্যাডমিন প্যানেল, Google/Microsoft সাইন-ইন ও বট সুরক্ষা — Vercel ও Render-এ deploy করার জন্য তৈরি।",
            )}
          </p>
        </article>
        <article className="info-card">
          <p className="launcher-status">December 2026</p>
          <h3>{t(lang, "Partner URDHO, live on the web", "পার্টনার URDHO, ওয়েবে লাইভ")}</h3>
          <p>
            {t(
              lang,
              "Our partner URDHO's official website is live, presenting its team, services and projects — including a Bangla/English text Encrypter that runs in the browser.",
              "আমাদের পার্টনার URDHO-র অফিসিয়াল ওয়েবসাইট লাইভ আছে, যেখানে তাদের টিম, সেবা ও প্রজেক্ট তুলে ধরা হয়েছে — ব্রাউজারে চলা বাংলা/ইংরেজি টেক্সট Encrypterসহ।",
            )}
          </p>
          <a
            className="card-link"
            href="https://urdho-official-team-website-portfol.vercel.app/"
            target="_blank"
            rel="noopener"
          >
            {t(lang, "Visit URDHO ↗", "URDHO দেখুন ↗")}
          </a>
        </article>
      </div>
      <section className="page-section">
        <h2>{t(lang, "Get WHYTRL news by email", "ইমেইলে WHYTRL-এর খবর পান")}</h2>
        <NewsletterForm source="newsroom" />
      </section>
      <section className="page-section">
        <h2>{t(lang, "Press & media enquiries", "প্রেস ও মিডিয়া জিজ্ঞাসা")}</h2>
        <p>
          {t(
            lang,
            "For interviews, quotes or background on WHYTRL, Cyberlocked, FIDARAR AI or FIDARAR Business, email officialwhytrl@gmail.com or message us on WhatsApp at 01595-163116.",
            "WHYTRL, Cyberlocked, FIDARAR AI বা FIDARAR Business নিয়ে সাক্ষাৎকার, উদ্ধৃতি বা পটভূমির জন্য officialwhytrl@gmail.com-এ ইমেইল করুন বা WhatsApp-এ 01595-163116 নম্বরে মেসেজ করুন।",
          )}
        </p>
      </section>
    </PageShell>
  );
}
