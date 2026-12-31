import type { Lang } from "@/lib/i18n";

/**
 * HeroSection — migrated from the original WHYTRL website markup.
 * Bilingual copy is selected with the `lang` prop (EN / বাংলা).
 */
export function HeroSection({ lang }: { lang: Lang }) {
  return (
<>
<section className={"hero"} id={"home"}>
  <div className={"hero-ambient"} aria-hidden={"true"}><span className={"glow glow-a"}></span><span className={"glow glow-b"}></span><span className={"glow glow-c"}></span><span className={"hero-sweep"}></span></div>
  <div className={"ghost-q"} aria-hidden={"true"}>{lang === "en" ? "Why?" : "কেন?"}</div>
  <div className={"wrap hero-in"}>
    <div>
      <span className={"lab-tag"}><i></i><span>{lang === "en" ? "Technology & Research · Dhaka, Bangladesh · Open for new projects" : "টেকনোলজি ও গবেষণা · ঢাকা, বাংলাদেশ · নতুন প্রজেক্টের জন্য উন্মুক্ত"}</span></span>
      <h1>
        <span>{lang === "en" ? "Ask" : "আগে"}</span> <span className={"bn-word"}>{lang === "en" ? "why?" : "কেন?"}</span>
        <span className={"line2"}><span>{lang === "en" ? "Build" : "তারপর"}</span> <span className={"bn-word"}>{lang === "en" ? "how." : "কীভাবে।"}</span></span>
      </h1>
      <p className={"lead"}>
        <b>WHYTRL — Why Technology And Research Labs.</b>{" "}
        <span>{lang === "en" ? "A technology and research company built around one idea: every great product starts with a question. We research the problem, design the solution, and engineer websites, software and digital tools for businesses and organisations." : "একটি টেকনোলজি ও গবেষণা কোম্পানি, যার ভিত্তি একটি ধারণা: প্রতিটি দারুণ প্রোডাক্ট শুরু হয় একটি প্রশ্ন থেকে। আমরা সমস্যাটি গবেষণা করি, সমাধান ডিজাইন করি, এবং ব্যবসা ও প্রতিষ্ঠানের জন্য ওয়েবসাইট, সফটওয়্যার ও ডিজিটাল টুল তৈরি করি।"}</span>
      </p>
      <div className={"cta"}>
        <a className={"btn primary"} href={"#contact"}><span>{lang === "en" ? "Start a Project" : "প্রজেক্ট শুরু করুন"}</span> →</a>
        <a className={"btn"} href={"#work"}>{lang === "en" ? "See Our Work" : "আমাদের কাজ দেখুন"}</a>
      </div>
      <div className={"hero-contact"}>
        <a href={"mailto:officialwhytrl@gmail.com"}>{lang === "en" ? "Email us ↗" : "ইমেইল করুন ↗"}</a>
      </div>
      <div className={"stats"} aria-label={"WHYTRL in numbers"}>
        <div className={"stat"}><b>04</b><small>{lang === "en" ? "Team members" : "টিম সদস্য"}</small></div>
        <div className={"stat"}><b>06</b><small>{lang === "en" ? "Products & projects" : "প্রোডাক্ট ও প্রজেক্ট"}</small></div>
        <div className={"stat"}><b>02</b><small>{lang === "en" ? "Languages" : "ভাষা"}</small></div>
        <div className={"stat"}><b>01<em>?</em></b><small>{lang === "en" ? "Big question" : "বড় প্রশ্ন"}</small></div>
      </div>
    </div>
    <figure className={"fig"}>
      <div className={"fig-head"}>
        <span>Fig. 01</span>
        <span>{lang === "en" ? "The WHYTRL mark" : "WHYTRL-এর চিহ্ন"}</span>
      </div>
      <img src={"/assets/brand/whytrl-logo.jpg"} alt={"WHYTRL logo — a blue and a silver ribbon interlocking to form a W"} width={601} height={480} fetchPriority="high" decoding="async" />
      <figcaption>
        <span className={"cap-name"}>WHYTRL</span>
        <span className={"legend"}>
          <span><i className={"dot-blue"}></i><span>{lang === "en" ? "Blue ribbon — why, the question" : "নীল ফিতা — কেন, প্রশ্ন"}</span></span>
          <span><i className={"dot-silver"}></i><span>{lang === "en" ? "Silver ribbon — how, the research" : "সিলভার ফিতা — কীভাবে, গবেষণা"}</span></span>
        </span>
      </figcaption>
    </figure>
  </div>
</section>
<div className={"marquee"} aria-hidden={"true"}>
  <div className={"marquee-track"} id={"marqueeTrack"}></div>
</div>
</>
  );
}
