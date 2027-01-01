"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { products, type ProductCopy } from "@/data/products";

/**
 * WorkSection — migrated from the original WHYTRL website markup.
 * Bilingual copy is selected with the `lang` prop (EN / বাংলা).
 */
export function WorkSection({ lang, onAsk }: { lang: Lang; onAsk?: (brief: string, message: string) => void }) {
  const [filter, setFilter] = useState("all");
  // Product copy comes from data/products.ts — the same source as /products,
  // the mega menu, search and the public API. No duplicated descriptions here.
  const copyOf = (slug: string): ProductCopy => {
    const product = products.find((item) => item.slug === slug);
    if (!product) throw new Error(`Unknown product slug: ${slug}`);
    return lang === "bn" ? product.bn : product.en;
  };
  const cyberlocked = copyOf("cyberlocked");
  const fidararAi = copyOf("fidarar-ai");
  const fidararBusiness = copyOf("fidarar-business");
  const whytrlCode = copyOf("whytrl-code");
  const urdho = copyOf("urdho");
  return (
<section className={"sec tint"} id={"work"} data-reveal>
  <div className={"wrap"}>
    <div className={"sec-head"}>
      <div>
        <div className={"entry"}><span className={"no"}>04</span><span>{lang === "en" ? "Products & selected work" : "প্রোডাক্ট ও নির্বাচিত কাজ"}</span></div>
        <h2 className={"title"}><span>{lang === "en" ? "One lab." : "একটি ল্যাব।"}</span> <span className={"hl"}>{lang === "en" ? "A growing product family." : "বাড়তে থাকা প্রোডাক্ট পরিবার।"}</span></h2>
      </div>
      <p className={"sub"}>{lang === "en" ? "One method across four products: Cyberlocked for security, FIDARAR AI for intelligence, FIDARAR Business for customer conversation, and WHYTRL Code for building — each starting from why, with our partner URDHO alongside." : "চারটি প্রোডাক্ট জুড়ে একই পদ্ধতি: নিরাপত্তার জন্য Cyberlocked, বুদ্ধিমত্তার জন্য FIDARAR AI, ক্রেতা কথোপকথনের জন্য FIDARAR Business, আর তৈরির জন্য WHYTRL Code — প্রতিটির শুরু কেন দিয়ে, পাশে আমাদের পার্টনার URDHO।"}</p>
    </div>
    <div className={"filters"} role={"group"} aria-label={lang === "en" ? "Filter projects" : "প্রজেক্ট ফিল্টার করুন"}>
      <button type={"button"} className={filter === "all" ? "on" : undefined} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>{lang === "en" ? "All" : "সব"}</button>
      <button type={"button"} className={filter === "product" ? "on" : undefined} aria-pressed={filter === "product"} onClick={() => setFilter("product")}>{lang === "en" ? "WHYTRL Products" : "WHYTRL প্রোডাক্ট"}</button>
      <button type={"button"} className={filter === "web" ? "on" : undefined} aria-pressed={filter === "web"} onClick={() => setFilter("web")}>{lang === "en" ? "Websites" : "ওয়েবসাইট"}</button>
      <button type={"button"} className={filter === "tool" ? "on" : undefined} aria-pressed={filter === "tool"} onClick={() => setFilter("tool")}>{lang === "en" ? "Tools" : "টুলস"}</button>
    </div>
    <div className={"eco-bar"} aria-label={lang === "en" ? "WHYTRL product ecosystem" : "WHYTRL প্রোডাক্ট ইকোসিস্টেম"}>
      <span className={"eco-label"}>{lang === "en" ? "WHYTRL Ecosystem" : "WHYTRL ইকোসিস্টেম"}</span>
      <span className={"eco-names"}>Cyberlocked<i>✦</i>FIDARAR AI<i>✦</i>FIDARAR Business<i>✦</i>WHYTRL Code<i>✦</i>{lang === "en" ? "URDHO (partner)" : "URDHO (পার্টনার)"}</span>
    </div>
    <div className={"work-list"}>
      <article className={`proj${filter === "all" || filter === "product" ? "" : " hide"}`} data-cat={"product"} id={"cyberlocked"}>
        <div className={"thumb product-cyber"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 02 — WHYTRL Product" : "Fig. 02 — WHYTRL প্রোডাক্ট"}</span>
          <div className={"product-visual"}>
            <img className={"cyberlocked-logo"} src={"/assets/brand/cyberlocked-logo.jpg"} alt={"Cyberlocked logo — dark navy shield with a blue check mark"} width={2048} height={2048} loading="lazy" decoding="async" />
            <span className={"product-kicker"}>{lang === "en" ? "Security Platform" : "নিরাপত্তা প্ল্যাটফর্ম"}</span>
            <span className={"product-name"}>CYBER<span>LOCKED</span></span>
          </div>
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status product"}>{cyberlocked.status}</span>
          </div>
          <h3>Cyberlocked</h3>
          <p><strong>{cyberlocked.tagline}</strong></p>
          <p>{cyberlocked.summary}</p>
          <div className={"tags"}><span>WHYTRL</span><span>{lang === "en" ? "Security" : "নিরাপত্তা"}</span><span>{lang === "en" ? "Platform" : "প্ল্যাটফর্ম"}</span></div>
          <button type={"button"} className={"btn primary small product-ask"} onClick={() => onAsk?.("Cyberlocked — security platform enquiry", lang === "en" ? "I would like to know about Cyberlocked." : "Cyberlocked সম্পর্কে জানতে চাই।")}><span>{lang === "en" ? "Ask About Cyberlocked" : "Cyberlocked সম্পর্কে জিজ্ঞেস করুন"}</span> →</button>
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
            <span className={"status product"}>{fidararAi.status}</span>
          </div>
          <h3>FIDARAR AI</h3>
          <p><strong>{fidararAi.tagline}</strong></p>
          <p>{fidararAi.summary}</p>
          <div className={"tags"}><span>WHYTRL</span><span>AI</span><span>{lang === "en" ? "Live · Demo mode" : "লাইভ · ডেমো মোড"}</span></div>
          <button type={"button"} className={"btn primary small product-ask"} onClick={() => onAsk?.("FIDARAR AI enquiry", lang === "en" ? "I would like to know about FIDARAR AI." : "FIDARAR AI সম্পর্কে জানতে চাই।")}><span>{lang === "en" ? "Ask About FIDARAR AI" : "FIDARAR AI সম্পর্কে জিজ্ঞেস করুন"}</span> →</button>
          <a className={"btn small"} href={"https://fidararai.vercel.app"} target={"_blank"} rel={"noopener"}><span>{lang === "en" ? "Open FIDARAR AI" : "FIDARAR AI খুলুন"}</span> ↗</a>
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
            <span className={"status product"}>{fidararBusiness.status}</span>
          </div>
          <h3>FIDARAR Business</h3>
          <p><strong>{fidararBusiness.tagline}</strong></p>
          <p>{fidararBusiness.summary}</p>
          <div className={"tags"}><span>WHYTRL</span><span>{lang === "en" ? "Business" : "বিজনেস"}</span><span>{lang === "en" ? "Chat-First" : "চ্যাট-ফার্স্ট"}</span></div>
          <button type={"button"} className={"btn primary small product-ask"} onClick={() => onAsk?.("FIDARAR Business enquiry", lang === "en" ? "I would like to know about FIDARAR Business." : "FIDARAR Business সম্পর্কে জানতে চাই।")}><span>{lang === "en" ? "Ask About FIDARAR Business" : "FIDARAR Business সম্পর্কে জিজ্ঞেস করুন"}</span> →</button>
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
            <span className={"status product"}>{whytrlCode.status}</span>
          </div>
          <h3>WHYTRL Code</h3>
          <p><strong>{whytrlCode.tagline}</strong></p>
          <p>{whytrlCode.summary}</p>
          <div className={"tags"}><span>WHYTRL</span><span>FIDARAR AI</span><span>{lang === "en" ? "Web version v3.6.0" : "ওয়েব সংস্করণ v3.6.0"}</span></div>
          <button type={"button"} className={"btn primary small product-ask"} onClick={() => onAsk?.("WHYTRL Code enquiry", lang === "en" ? "I would like to know about WHYTRL Code." : "WHYTRL Code সম্পর্কে জানতে চাই।")}><span>{lang === "en" ? "Ask About WHYTRL Code" : "WHYTRL Code সম্পর্কে জিজ্ঞেস করুন"}</span> →</button>
          <a className={"btn small"} href={"https://whytrl-code.vercel.app"} target={"_blank"} rel={"noopener"}><span>{lang === "en" ? "Open WHYTRL Code" : "WHYTRL Code খুলুন"}</span> ↗</a>
          <a className={"btn small"} href={"/products/whytrl-code"}><span>{lang === "en" ? "Learn more" : "আরও জানুন"}</span> →</a>
        </div>
      </article>
      <article className={`proj${filter === "all" || filter === "web" ? "" : " hide"}`} data-cat={"web"}>
        <div className={"thumb urdho-panel"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 06 — Partner" : "Fig. 06 — পার্টনার"}</span>
          <img className={"urdho-logo"} src={"/assets/brand/urdho-icon.jpg"} alt={"URDHO logo"} width={470} height={478} loading="lazy" decoding="async" />
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status"}>{urdho.status}</span>
          </div>
          <h3>URDHO</h3>
          <p><strong>{urdho.tagline}</strong></p>
          <p>{urdho.summary}</p>
          <div className={"tags"}><span>{lang === "en" ? "Partner" : "পার্টনার"}</span><span>{lang === "en" ? "Live website" : "লাইভ ওয়েবসাইট"}</span><span>{lang === "en" ? "EN + Bangla" : "EN + বাংলা"}</span></div>
          <a className={"btn small"} href={"/products/urdho"}><span>{lang === "en" ? "Learn more" : "আরও জানুন"}</span> →</a>
          <a className={"btn primary small"} href={"https://urdho-official-team-website-portfol.vercel.app/"} target={"_blank"} rel={"noopener"}><span>{lang === "en" ? "Visit Website" : "ওয়েবসাইট দেখুন"}</span> ↗</a>
        </div>
      </article>
      <article className={`proj${filter === "all" || filter === "tool" ? "" : " hide"}`} data-cat={"tool"}>
        <div className={"thumb"}>
          <span className={"fig-no"}>{lang === "en" ? "Fig. 07 — Tool" : "Fig. 07 — টুল"}</span>
          <span className={"glyph"}>{"{"} {lang === "en" ? "why?" : "কেন?"} {"}"}</span>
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
          <img src={"/assets/brand/whytrl-logo.jpg"} alt={"WHYTRL logo"} width={601} height={480} loading="lazy" decoding="async" />
        </div>
        <div className={"body"}>
          <div className={"meta"}>
            <span className={"status live"}>{lang === "en" ? "Live · This website" : "লাইভ · এই ওয়েবসাইট"}</span>
            <span className={"cat"}>{lang === "en" ? "Web Development" : "ওয়েব ডেভেলপমেন্ট"}</span>
          </div>
          <h3>{lang === "en" ? "WHYTRL — Official Website" : "WHYTRL — অফিসিয়াল ওয়েবসাইট"}</h3>
          <p>{lang === "en" ? "The official home of Why Technology And Research Labs, designed around our blue-and-silver mark: blueprint paper, research entries, and why / how as the visual language. Fully bilingual, with direct email contact." : "Why Technology And Research Labs-এর অফিসিয়াল ঠিকানা, আমাদের নীল-সিলভার চিহ্ন ঘিরে ডিজাইন করা: ব্লুপ্রিন্ট কাগজ, গবেষণা এন্ট্রি, আর কেন / কীভাবে-ই দৃশ্যের ভাষা। পুরোপুরি দুই ভাষায়, সরাসরি ইমেইল যোগাযোগসহ।"}</p>
          <div className={"tags"}><span>{lang === "en" ? "Web platforms" : "ওয়েব প্ল্যাটফর্ম"}</span><span>{lang === "en" ? "Software engineering" : "সফটওয়্যার ইঞ্জিনিয়ারিং"}</span><span>{lang === "en" ? "EN + Bangla" : "EN + বাংলা"}</span></div>
          <a className={"btn small"} href={"#home"}><span>{lang === "en" ? "You Are Here" : "আপনি এখানেই আছেন"}</span> ↑</a>
        </div>
      </article>
    </div>
    <p className={"sub"} style={{ marginTop: 28 }}>
      {lang === "en" ? "Status badges say exactly where each product stands — in development, live on the web, or live with our partner. No invented prices, dates or statistics. " : "স্ট্যাটাস ব্যাজে ঠিক লেখা থাকে প্রতিটি প্রোডাক্ট কোথায় আছে — তৈরি হচ্ছে, ওয়েবে লাইভ, নাকি পার্টনারের সাথে লাইভ। বানানো দাম, তারিখ বা পরিসংখ্যান নেই। "}
      <a href={"/products"} style={{ color: "var(--blue)", fontWeight: 800 }}>{lang === "en" ? "See the full product family →" : "পুরো প্রোডাক্ট পরিবার দেখুন →"}</a>
    </p>
  </div>
</section>
  );
}
