"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * WorkSection — migrated from the original WHYTRL website markup.
 * Bilingual copy is selected with the `lang` prop (EN / বাংলা).
 */
export function WorkSection({ lang, onAsk }: { lang: Lang; onAsk?: (brief: string) => void }) {
  const [filter, setFilter] = useState("all");
  return (
<section className={"sec tint"} id={"work"}>
  <div className={"wrap"}>
    <div className={"sec-head"}>
      <div>
        <div className={"entry"}><span className={"no"}>04</span><span>{lang === "en" ? "Products & selected work" : "প্রোডাক্ট ও নির্বাচিত কাজ"}</span></div>
        <h2 className={"title"}><span>{lang === "en" ? "One lab." : "একটি ল্যাব।"}</span> <span className={"hl"}>{lang === "en" ? "A growing product family." : "বাড়তে থাকা প্রোডাক্ট পরিবার।"}</span></h2>
      </div>
      <p className={"sub"}>{lang === "en" ? "Cyberlocked, FIDARAR AI, FIDARAR Business and WHYTRL Code form the WHYTRL product ecosystem — alongside the platforms we have built with our partner URDHO." : "Cyberlocked, FIDARAR AI, FIDARAR Business ও WHYTRL Code মিলে WHYTRL-এর প্রোডাক্ট ইকোসিস্টেম — পাশাপাশি আছে পার্টনার URDHO-র সাথে তৈরি আমাদের প্ল্যাটফর্মগুলো।"}</p>
    </div>
    <div className={"filters"} role={"group"} aria-label={"Filter projects"}>
      <button type={"button"} className={filter === "all" ? "on" : undefined} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>{lang === "en" ? "All" : "সব"}</button>
      <button type={"button"} className={filter === "product" ? "on" : undefined} aria-pressed={filter === "product"} onClick={() => setFilter("product")}>{lang === "en" ? "WHYTRL Products" : "WHYTRL প্রোডাক্ট"}</button>
      <button type={"button"} className={filter === "web" ? "on" : undefined} aria-pressed={filter === "web"} onClick={() => setFilter("web")}>{lang === "en" ? "Websites" : "ওয়েবসাইট"}</button>
      <button type={"button"} className={filter === "tool" ? "on" : undefined} aria-pressed={filter === "tool"} onClick={() => setFilter("tool")}>{lang === "en" ? "Tools" : "টুলস"}</button>
    </div>
    <div className={"eco-bar"} aria-label={"WHYTRL product ecosystem"}>
      <span className={"eco-label"}>{lang === "en" ? "WHYTRL Ecosystem" : "WHYTRL ইকোসিস্টেম"}</span>
      <span className={"eco-names"}>Cyberlocked<i>✦</i>FIDARAR AI<i>✦</i>FIDARAR Business<i>✦</i>WHYTRL Code</span>
    </div>
    <div className={"work-list"}>
      <article className={`proj${filter === "all" || filter === "product" ? "" : " hide"}`} data-cat={"product"} id={"cyberlocked"}>
        <div className={"thumb product-cyber"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 02 — WHYTRL Product" : "Fig. 02 — WHYTRL প্রোডাক্ট"}</span>
          <div className={"product-visual"}>
            <img className={"cyberlocked-logo"} src={"/assets/brand/cyberlocked-logo.jpg"} alt={"Cyberlocked logo — dark navy shield with a blue check mark"} width={2048} height={2048} />
            <span className={"product-kicker"}>{lang === "en" ? "Security Platform" : "নিরাপত্তা প্ল্যাটফর্ম"}</span>
            <span className={"product-name"}>CYBER<span>LOCKED</span></span>
          </div>
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status product"}>{lang === "en" ? "WHYTRL Project" : "WHYTRL প্রজেক্ট"}</span>
            <span className={"cat"}>{lang === "en" ? "Advanced Security System" : "অ্যাডভান্সড সিকিউরিটি সিস্টেম"}</span>
          </div>
          <h3>Cyberlocked</h3>
          <p>{lang === "en" ? "An advanced security system platform under WHYTRL — built around a simple কেন: how do we protect people and their digital work with greater confidence? Cyberlocked is WHYTRL’s security-focused product direction, shaped by research-first engineering." : "WHYTRL-এর অধীনে একটি অ্যাডভান্সড সিকিউরিটি সিস্টেম প্ল্যাটফর্ম — যার কেন্দ্রে একটি সহজ কেন: মানুষ ও তাদের ডিজিটাল কাজকে কীভাবে আরও আত্মবিশ্বাসের সাথে সুরক্ষিত রাখা যায়? Cyberlocked হলো WHYTRL-এর নিরাপত্তা-কেন্দ্রিক প্রোডাক্ট দিক, যা গড়ে উঠছে গবেষণা-প্রথম ইঞ্জিনিয়ারিংয়ে।"}</p>
          <div className={"tags"}><span>WHYTRL</span><span>{lang === "en" ? "Security" : "নিরাপত্তা"}</span><span>{lang === "en" ? "Platform" : "প্ল্যাটফর্ম"}</span></div>
          <button type={"button"} className={"btn primary small product-ask"} onClick={() => onAsk?.("Cyberlocked — security platform enquiry")}><span>{lang === "en" ? "Ask About Cyberlocked" : "Cyberlocked সম্পর্কে জিজ্ঞেস করুন"}</span> →</button>
          <a className={"btn small"} href={"/products/cyberlocked"}><span>{lang === "en" ? "Learn more" : "আরও জানুন"}</span> →</a>
        </div>
      </article>
      <article className={`proj${filter === "all" || filter === "product" ? "" : " hide"}`} data-cat={"product"} id={"fidarar-ai"}>
        <div className={"thumb product-ai"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 03 — WHYTRL Product" : "Fig. 03 — WHYTRL প্রোডাক্ট"}</span>
          <div className={"product-visual"} aria-hidden={"true"}>
            <svg viewBox={"0 0 220 190"} fill={"none"} role={"img"}>
              <g stroke={"#8fd2ff"} stroke-opacity={".55"} strokeWidth={"2"}>
                <path d={"M110 95 48 48M110 95l66-48M110 95l-58 50M110 95l62 48M48 48h128M52 145h120M48 48l4 97M176 47l-4 96"} />
              </g>
              <circle cx={"110"} cy={"95"} r={"34"} fill={"rgba(124,92,255,.28)"} stroke={"#c4b5fd"} strokeWidth={"3"} />
              <circle cx={"110"} cy={"95"} r={"17"} fill={"#7c5cff"} stroke={"#ede9fe"} strokeWidth={"2.5"} />
              <path d={"M104 84h13M104 84v23M104 95h10"} stroke={"#fff"} strokeWidth={"4"} strokeLinecap={"round"} />
              <g fill={"#eaf3fc"} stroke={"#2ea3f2"} strokeWidth={"2.5"}>
                <circle cx={"48"} cy={"48"} r={"11"} /><circle cx={"176"} cy={"47"} r={"11"} /><circle cx={"52"} cy={"145"} r={"11"} /><circle cx={"172"} cy={"143"} r={"11"} />
              </g>
              <g fill={"#2ea3f2"}><circle cx={"48"} cy={"48"} r={"4"} /><circle cx={"176"} cy={"47"} r={"4"} /><circle cx={"52"} cy={"145"} r={"4"} /><circle cx={"172"} cy={"143"} r={"4"} /></g>
              <path d={"M110 18l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z"} fill={"#c4b5fd"} />
            </svg>
            <span className={"product-kicker"}>{lang === "en" ? "Artificial Intelligence" : "কৃত্রিম বুদ্ধিমত্তা"}</span>
            <span className={"product-name"}>FIDARAR <span>AI</span></span>
          </div>
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status product"}>{lang === "en" ? "WHYTRL Project" : "WHYTRL প্রজেক্ট"}</span>
            <span className={"cat"}>{lang === "en" ? "Artificial Intelligence" : "কৃত্রিম বুদ্ধিমত্তা"}</span>
          </div>
          <h3>FIDARAR AI</h3>
          <p>{lang === "en" ? "WHYTRL’s artificial intelligence project — our dedicated direction for researching and building with AI. FIDARAR AI carries the WHYTRL question into intelligent technology: কেন first, then কীভাবে." : "WHYTRL-এর কৃত্রিম বুদ্ধিমত্তা প্রজেক্ট — AI নিয়ে গবেষণা ও তৈরির জন্য আমাদের নির্দিষ্ট দিক। FIDARAR AI WHYTRL-এর প্রশ্নটিকে বুদ্ধিমান প্রযুক্তির জগতে নিয়ে যায়: আগে কেন, তারপর কীভাবে।"}</p>
          <div className={"tags"}><span>WHYTRL</span><span>AI</span><span>{lang === "en" ? "Research" : "গবেষণা"}</span></div>
          <button type={"button"} className={"btn primary small product-ask"} onClick={() => onAsk?.("FIDARAR AI enquiry")}><span>{lang === "en" ? "Ask About FIDARAR AI" : "FIDARAR AI সম্পর্কে জিজ্ঞেস করুন"}</span> →</button>
          <a className={"btn small"} href={"/products/fidarar-ai"}><span>{lang === "en" ? "Learn more" : "আরও জানুন"}</span> →</a>
        </div>
      </article>
      <article className={`proj${filter === "all" || filter === "product" ? "" : " hide"}`} data-cat={"product"} id={"fidarar-business"}>
        <div className={"thumb product-biz"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 04 — WHYTRL Product" : "Fig. 04 — WHYTRL প্রোডাক্ট"}</span>
          <div className={"product-visual"} aria-hidden={"true"}>
            <svg viewBox={"0 0 220 190"} fill={"none"} role={"img"}>
              <rect x={"62"} y={"14"} width={96} height={162} rx={"20"} fill={"rgba(6,56,47,.72)"} stroke={"#6ee7b7"} stroke-opacity={".65"} strokeWidth={"2.5"} />
              <path d={"M98 27h24"} stroke={"#a7f3d0"} strokeWidth={"4"} strokeLinecap={"round"} />
              <circle cx={"82"} cy={"52"} r={"9"} fill={"#34d399"} /><path d={"M97 47h34M97 58h22"} stroke={"#d1fae5"} strokeWidth={"4"} strokeLinecap={"round"} />
              <path d={"M76 78h54a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10H92l-14 12v-12h-2a10 10 0 0 1-10-10v-8a10 10 0 0 1 10-10Z"} fill={"#eafaf3"} />
              <path d={"M78 90h42M78 99h28"} stroke={"#128c4b"} strokeWidth={"4"} strokeLinecap={"round"} />
              <path d={"M94 118h46a10 10 0 0 1 10 10v6a10 10 0 0 1-10 10h-4v11l-13-11H94a10 10 0 0 1-10-10v-6a10 10 0 0 1 10-10Z"} fill={"#128c4b"} />
              <path d={"M96 130h36M96 139h22"} stroke={"#fff"} strokeWidth={"4"} strokeLinecap={"round"} />
              <circle cx={"42"} cy={"74"} r={"17"} fill={"rgba(52,211,153,.18)"} stroke={"#34d399"} strokeWidth={"2.5"} />
              <path d={"M35 74h14M42 67v14"} stroke={"#a7f3d0"} strokeWidth={"3.5"} strokeLinecap={"round"} />
              <circle cx={"180"} cy={"116"} r={"17"} fill={"rgba(52,211,153,.18)"} stroke={"#34d399"} strokeWidth={"2.5"} />
              <path d={"M172 116l6 6 11-12"} stroke={"#a7f3d0"} strokeWidth={"3.5"} strokeLinecap={"round"} strokeLinejoin={"round"} />
            </svg>
            <span className={"product-kicker"}>{lang === "en" ? "Business Communication" : "বিজনেস কমিউনিকেশন"}</span>
            <span className={"product-name"}>FIDARAR <span>BUSINESS</span></span>
          </div>
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status product"}>{lang === "en" ? "WHYTRL Project" : "WHYTRL প্রজেক্ট"}</span>
            <span className={"cat"}>{lang === "en" ? "Chat-First Business Platform" : "চ্যাট-ফার্স্ট বিজনেস প্ল্যাটফর্ম"}</span>
          </div>
          <h3>FIDARAR Business</h3>
          <p>{lang === "en" ? "A chat-first business communication platform under WHYTRL, designed around the familiar ease of everyday messaging — so businesses can connect and converse in a way that already feels natural." : "WHYTRL-এর অধীনে একটি চ্যাট-ফার্স্ট বিজনেস কমিউনিকেশন প্ল্যাটফর্ম, যা প্রতিদিনের মেসেজিংয়ের পরিচিত সহজ অভিজ্ঞতা ঘিরে ডিজাইন করা — যাতে ব্যবসাগুলো স্বাভাবিক মনে হওয়া উপায়েই যুক্ত হতে ও কথা বলতে পারে।"}</p>
          <div className={"tags"}><span>WHYTRL</span><span>{lang === "en" ? "Business" : "বিজনেস"}</span><span>{lang === "en" ? "Chat-First" : "চ্যাট-ফার্স্ট"}</span></div>
          <button type={"button"} className={"btn primary small product-ask"} onClick={() => onAsk?.("FIDARAR Business enquiry")}><span>{lang === "en" ? "Ask About FIDARAR Business" : "FIDARAR Business সম্পর্কে জিজ্ঞেস করুন"}</span> →</button>
          <a className={"btn small"} href={"/products/fidarar-business"}><span>{lang === "en" ? "Learn more" : "আরও জানুন"}</span> →</a>
        </div>
      </article>
      <article className={`proj${filter === "all" || filter === "product" ? "" : " hide"}`} data-cat={"product"} id={"whytrl-code"}>
        <div className={"thumb product-code"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 05 — WHYTRL Product" : "Fig. 05 — WHYTRL প্রোডাক্ট"}</span>
          <div className={"product-visual"} aria-hidden={"true"}>
            <svg viewBox={"0 0 220 190"} fill={"none"} role={"img"}>
              <rect x={"24"} y={"22"} width={172} height={146} rx={"14"} fill={"rgba(7,24,47,.82)"} stroke={"#2ea3f2"} stroke-opacity={".7"} strokeWidth={"2.5"} />
              <path d={"M24 52h172"} stroke={"#2ea3f2"} stroke-opacity={".45"} strokeWidth={"2"} />
              <circle cx={"42"} cy={"37"} r={"5"} fill={"#2ea3f2"} /><circle cx={"60"} cy={"37"} r={"5"} fill={"#8fd2ff"} /><circle cx={"78"} cy={"37"} r={"5"} fill={"#c4b5fd"} />
              <path d={"M24 52v102a14 14 0 0 0 14 14h24V52"} fill={"rgba(46,163,242,.14)"} />
              <path d={"M36 72h14M36 88h14M36 104h10"} stroke={"#8fd2ff"} strokeWidth={"4"} strokeLinecap={"round"} />
              <path d={"M96 76l-18 18 18 18M140 76l18 18-18 18M126 68l-16 52"} stroke={"#eaf3fc"} strokeWidth={"6"} strokeLinecap={"round"} strokeLinejoin={"round"} />
              <path d={"M84 140h34M128 140h44"} stroke={"#34d399"} strokeWidth={"4"} strokeLinecap={"round"} />
            </svg>
            <span className={"product-kicker"}>{lang === "en" ? "Code Editor" : "কোড এডিটর"}</span>
            <span className={"product-name"}>WHYTRL <span>CODE</span></span>
          </div>
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status product"}>{lang === "en" ? "WHYTRL Product · Web version" : "WHYTRL প্রোডাক্ট · ওয়েব সংস্করণ"}</span>
            <span className={"cat"}>{lang === "en" ? "Code Editor for the Web" : "ওয়েবের জন্য কোড এডিটর"}</span>
          </div>
          <h3>WHYTRL Code</h3>
          <p>{lang === "en" ? "WHYTRL’s code editor for the web — FIDARAR AI, WHYTRL’s AI assistant, with Ask, Plan and Agent modes and diff review, local source control with GitHub import, a JavaScript debugger, a VS Code-style extension system with the WHYTRL Extension Gallery, a test runner, terminal, themes and auto-save. JavaScript runs and debugs in the editor and HTML previews live; Python and C++ can be edited today and run after download." : "ওয়েবের জন্য WHYTRL-এর কোড এডিটর — Ask, Plan ও Agent mode এবং diff review সহ FIDARAR AI, WHYTRL-এর AI assistant, GitHub import সহ local source control, JavaScript debugger, WHYTRL Extension Gallery সহ VS Code-ধাঁচের extension system, test runner, terminal, theme ও auto-save। JavaScript এডিটরেই চলে ও debug হয়, HTML live preview হয়; Python ও C++ এখন edit করা যায়, download করে চালাতে হয়।"}</p>
          <div className={"tags"}><span>WHYTRL</span><span>{lang === "en" ? "Code Editor" : "কোড এডিটর"}</span><span>Web app</span></div>
          <button type={"button"} className={"btn primary small product-ask"} onClick={() => onAsk?.("WHYTRL Code enquiry")}><span>{lang === "en" ? "Ask About WHYTRL Code" : "WHYTRL Code সম্পর্কে জিজ্ঞেস করুন"}</span> →</button>
          <a className={"btn small"} href={"/products/whytrl-code"}><span>{lang === "en" ? "Learn more" : "আরও জানুন"}</span> →</a>
        </div>
      </article>
      <article className={`proj${filter === "all" || filter === "web" ? "" : " hide"}`} data-cat={"web"}>
        <div className={"thumb urdho-panel"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 06 — Partner" : "Fig. 06 — পার্টনার"}</span>
          <img className={"urdho-logo"} src={"/assets/brand/urdho-icon.jpg"} alt={"URDHO logo"} width={470} height={478} />
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status"}>{lang === "en" ? "Completed · Live" : "সম্পন্ন · লাইভ"}</span>
            <span className={"cat"}>{lang === "en" ? "Web Development" : "ওয়েব ডেভেলপমেন্ট"}</span>
          </div>
          <h3>URDHO</h3>
          <p>{lang === "en" ? "The official website of our partner URDHO, presenting its team, services and projects. WHYTRL and URDHO work side by side — shared expertise, two brands, one direction." : "আমাদের পার্টনার URDHO-র অফিসিয়াল ওয়েবসাইট, যেখানে তাদের টিম, সেবা ও প্রজেক্ট তুলে ধরা হয়েছে। WHYTRL ও URDHO পাশাপাশি কাজ করে — ভাগ করা দক্ষতা, দুটি ব্র্যান্ড, একটি দিক।"}</p>
          <div className={"tags"}><span>React</span><span>Vite</span><span>Three.js</span><span>GSAP</span></div>
          <a className={"btn small"} href={"/products/urdho"}><span>{lang === "en" ? "Learn more" : "আরও জানুন"}</span> →</a>
          <a className={"btn primary small"} href={"https://urdho-official-team-website-portfol.vercel.app/"} target={"_blank"} rel={"noopener"}><span>{lang === "en" ? "Visit Website" : "ওয়েবসাইট দেখুন"}</span> ↗</a>
        </div>
      </article>
      <article className={`proj${filter === "all" || filter === "tool" ? "" : " hide"}`} data-cat={"tool"}>
        <div className={"thumb"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 07 — Tool" : "Fig. 07 — টুল"}</span>
          <span className={"glyph"}>{"{"} কেন? {"}"}</span>
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status"}>{lang === "en" ? "Completed" : "সম্পন্ন"}</span>
            <span className={"cat"}>{lang === "en" ? "Web Tool" : "ওয়েব টুল"}</span>
          </div>
          <h3>urdho. Encrypter</h3>
          <p>{lang === "en" ? "Encrypt and decrypt Bangla or English text with a secret key, right in your browser. A focused security tool that demonstrates our research-led approach in miniature: understand the cipher, then build the product." : "গোপন কী দিয়ে বাংলা বা ইংরেজি লেখা এনক্রিপ্ট ও ডিক্রিপ্ট করুন, সরাসরি ব্রাউজারেই। একটি নির্দিষ্ট নিরাপত্তা টুল, যা ছোট আকারে আমাদের গবেষণা-নির্ভর পদ্ধতি দেখায়: আগে সাইফার বোঝো, তারপর প্রোডাক্ট বানাও।"}</p>
          <div className={"tags"}><span>Web app</span><span>XOR cipher</span><span>Bangla + English</span></div>
          <a className={"btn primary small"} href={"https://urdho-official-team-website-portfol.vercel.app/"} target={"_blank"} rel={"noopener"}><span>{lang === "en" ? "See It on URDHO" : "URDHO-তে দেখুন"}</span> ↗</a>
        </div>
      </article>
      <article className={`proj${filter === "all" || filter === "web" ? "" : " hide"}`} data-cat={"web"}>
        <div className={"thumb light"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 08 — This site" : "Fig. 08 — এই সাইট"}</span>
          <img src={"/assets/brand/whytrl-logo.jpg"} alt={"WHYTRL logo"} />
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status live"}>{lang === "en" ? "Just Launched" : "সদ্য চালু"}</span>
            <span className={"cat"}>{lang === "en" ? "Web Development" : "ওয়েব ডেভেলপমেন্ট"}</span>
          </div>
          <h3>{lang === "en" ? "WHYTRL — Official Website" : "WHYTRL — অফিসিয়াল ওয়েবসাইট"}</h3>
          <p>{lang === "en" ? "The official home of Why Technology And Research Labs, designed around our blue-and-silver mark: blueprint paper, research entries, and কেন / কীভাবে as the visual language. Fully bilingual, with direct WhatsApp and email contact." : "Why Technology And Research Labs-এর অফিসিয়াল ঠিকানা, আমাদের নীল-সিলভার চিহ্ন ঘিরে ডিজাইন করা: ব্লুপ্রিন্ট কাগজ, গবেষণা এন্ট্রি, আর কেন / কীভাবে-ই দৃশ্যের ভাষা। পুরোপুরি দুই ভাষায়, সরাসরি WhatsApp ও ইমেইল যোগাযোগসহ।"}</p>
          <div className={"tags"}><span>{lang === "en" ? "Web platforms" : "ওয়েব প্ল্যাটফর্ম"}</span><span>{lang === "en" ? "Software engineering" : "সফটওয়্যার ইঞ্জিনিয়ারিং"}</span><span>EN + বাংলা</span></div>
          <a className={"btn small"} href={"#home"}><span>{lang === "en" ? "You Are Here" : "আপনি এখানেই আছেন"}</span> ↑</a>
        </div>
      </article>
    </div>
  </div>
</section>
  );
}
