import type { Lang } from "@/lib/i18n";

/**
 * LabSection — migrated from the original WHYTRL website markup.
 * Bilingual copy is selected with the `lang` prop (EN / বাংলা).
 */
export function LabSection({ lang }: { lang: Lang }) {
  return (
<section className={"sec tint"} id={"lab"} data-reveal>
  <div className={"wrap"}>
    <div className={"sec-head"}>
      <div>
        <div className={"entry"}><span className={"no"}>02</span><span>{lang === "en" ? "How we work" : "আমরা কীভাবে কাজ করি"}</span></div>
        <h2 className={"title"}><span>{lang === "en" ? "How a question becomes" : "একটি প্রশ্ন কীভাবে হয়"}</span> <span className={"hl"}>{lang === "en" ? "a product." : "একটি প্রোডাক্ট।"}</span></h2>
      </div>
      <p className={"sub"}>{lang === "en" ? "This is the WHYTRL method — the same five steps for our own experiments and for client work. No mystery, no jargon: you always know which step your project is on." : "এটাই WHYTRL-এর পদ্ধতি — নিজেদের পরীক্ষা আর ক্লায়েন্টের কাজ, দুটোতেই একই পাঁচ ধাপ। কোনো রহস্য নয়, কোনো জটিল শব্দ নয়: আপনার প্রজেক্ট কোন ধাপে আছে, সবসময় জানবেন।"}</p>
    </div>
    <div className={"method"}>
      <div className={"m-step"}>
        <span className={"m-no"}>{lang === "en" ? "STEP 1" : "ধাপ ১"}</span>
        <div className={"m-q"}>{lang === "en" ? "Why?" : "কেন?"}</div>
        <h3>{lang === "en" ? "Ask why" : "কেন জিজ্ঞেস করি"}</h3>
        <p>{lang === "en" ? "What problem are we solving, and for whom? If the why is weak, we say so before building anything." : "কোন সমস্যার সমাধান করছি, আর কার জন্য? কেন-টা দুর্বল হলে কিছু বানানোর আগেই বলে দিই।"}</p>
      </div>
      <div className={"m-step"}>
        <span className={"m-no"}>{lang === "en" ? "STEP 2" : "ধাপ ২"}</span>
        <div className={"m-q"}>{lang === "en" ? "How?" : "কীভাবে?"}</div>
        <h3>{lang === "en" ? "Research how" : "কীভাবে গবেষণা করি"}</h3>
        <p>{lang === "en" ? "We study how similar things work, pick the simplest tools that fit, and plan the build on paper first." : "একই ধরনের জিনিস কীভাবে কাজ করে তা দেখি, মানানসই সবচেয়ে সহজ টুল বাছি, আর আগে কাগজে পরিকল্পনা করি।"}</p>
      </div>
      <div className={"m-step"}>
        <span className={"m-no"}>{lang === "en" ? "STEP 3" : "ধাপ ৩"}</span>
        <div className={"m-q"}>{lang === "en" ? "Prototype" : "নমুনা"}</div>
        <h3>{lang === "en" ? "Prototype" : "প্রোটোটাইপ বানাই"}</h3>
        <p>{lang === "en" ? "A quick first version you can click and react to — before anyone commits to the full build." : "দ্রুত একটি প্রথম সংস্করণ, যাতে ক্লিক করে মতামত দিতে পারেন — পুরো কাজে রাজি হওয়ার আগেই।"}</p>
      </div>
      <div className={"m-step"}>
        <span className={"m-no"}>{lang === "en" ? "STEP 4" : "ধাপ ৪"}</span>
        <div className={"m-q"}>{lang === "en" ? "Build" : "বানাও"}</div>
        <h3>{lang === "en" ? "Build & ship" : "বানিয়ে ডেলিভারি দিই"}</h3>
        <p>{lang === "en" ? "We build it properly — mobile-first, in Bangla and English if you need both — and put it online." : "ঠিকমতো বানাই — মোবাইল-ফার্স্ট, প্রয়োজনে বাংলা ও ইংরেজি দুই ভাষাতেই — আর অনলাইনে তুলে দিই।"}</p>
      </div>
      <div className={"m-step"}>
        <span className={"m-no"}>{lang === "en" ? "STEP 5" : "ধাপ ৫"}</span>
        <div className={"m-q"}>{lang === "en" ? "Learn" : "শেখো"}</div>
        <h3>{lang === "en" ? "Learn & improve" : "শিখি ও উন্নত করি"}</h3>
        <p>{lang === "en" ? "What worked, what did not, what we would do better next time. Every delivery makes WHYTRL stronger." : "কী কাজ করেছে, কী করেনি, পরের বার কী ভালো করব। প্রতিটি ডেলিভারি WHYTRL-কে শক্তিশালী করে।"}</p>
      </div>
    </div>
    <div className={"bench"}>
      <div className={"bench-head"}>
        <h3>{lang === "en" ? "Our capabilities" : "আমাদের সক্ষমতা"}</h3>
        <span>{lang === "en" ? "Focus areas across the team" : "টিমের ফোকাস এলাকা"}</span>
      </div>
      <div className={"bench-row"}>
        <b>{lang === "en" ? "Product direction & company vision" : "প্রোডাক্টের দিকনির্দেশনা ও কোম্পানির ভিশন"}</b>
        <span className={"who"}>MD. Bayojid Bostami</span>
        <span className={"tag"}>{lang === "en" ? "Leadership" : "নেতৃত্ব"}</span>
      </div>
      <div className={"bench-row"}>
        <b>{lang === "en" ? "Coding & website design" : "কোডিং ও ওয়েবসাইট ডিজাইন"}</b>
        <span className={"who"}>MD Ashraful Islam Hridoy</span>
        <span className={"tag"}>{lang === "en" ? "Core" : "কোর"}</span>
      </div>
      <div className={"bench-row"}>
        <b>{lang === "en" ? "Social media marketing" : "সোশ্যাল মিডিয়া মার্কেটিং"}</b>
        <span className={"who"}>Fardin-Rahad</span>
        <span className={"tag blue"}>{lang === "en" ? "Running" : "চলছে"}</span>
      </div>
      <div className={"bench-row"}>
        <b>{lang === "en" ? "Lead development — URDHO website & tools" : "লিড ডেভেলপমেন্ট — URDHO ওয়েবসাইট ও টুল"}</b>
        <span className={"who"}>MD Fahimul Islam Srabon</span>
        <span className={"tag blue"}>{lang === "en" ? "Shipping" : "ডেলিভারি চলছে"}</span>
      </div>
    </div>
  </div>
</section>
  );
}
