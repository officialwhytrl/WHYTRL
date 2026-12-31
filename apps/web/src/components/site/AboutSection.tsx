import type { Lang } from "@/lib/i18n";

/**
 * AboutSection — migrated from the original WHYTRL website markup.
 * Bilingual copy is selected with the `lang` prop (EN / বাংলা).
 */
export function AboutSection({ lang }: { lang: Lang }) {
  return (
<section className={"sec"} id={"about"} data-reveal>
  <div className={"wrap"}>
    <div className={"about-grid"}>
      <div className={"about-copy"}>
        <div className={"entry"}><span className={"no"}>01</span><span>{lang === "en" ? "About WHYTRL" : "WHYTRL সম্পর্কে"}</span></div>
        <h2 className={"title"}><span>{lang === "en" ? "Built on questions." : "প্রশ্ন দিয়ে শুরু।"}</span> <span className={"hl"}>{lang === "en" ? "Engineered with purpose." : "উদ্দেশ্য নিয়ে তৈরি।"}</span></h2>
        <p>{lang === "en" ? "WHYTRL — Why Technology And Research Labs — is a technology company focused on web development, software and applied research. From our base in Dhaka, Bangladesh, we design and build digital products for businesses, organisations and communities — in Bangla, English, or both." : "WHYTRL — Why Technology And Research Labs — ওয়েব ডেভেলপমেন্ট, সফটওয়্যার ও প্রয়োগভিত্তিক গবেষণায় মনোযোগী একটি টেকনোলজি কোম্পানি। ঢাকা, বাংলাদেশ থেকে আমরা ব্যবসা, প্রতিষ্ঠান ও কমিউনিটির জন্য ডিজিটাল প্রোডাক্ট ডিজাইন ও তৈরি করি — বাংলা, ইংরেজি বা দুই ভাষাতেই।"}</p>
        <p><b>{lang === "en" ? "Research first, then engineering:" : "আগে গবেষণা, তারপর ইঞ্জিনিয়ারিং:"}</b>
        <span>{lang === "en" ? "every product begins with why — why it should exist and who it serves — followed by how: the research, design and technology that bring it to life. Together with our partner URDHO, our ambition is to serve people in every country of the world — building WHYTRL into a global technology company in the spirit of Google and Microsoft, starting from Bangladesh." : "প্রতিটি প্রোডাক্ট শুরু হয় কেন দিয়ে — কেন এটি থাকা উচিত এবং কার জন্য — তারপর কীভাবে: গবেষণা, ডিজাইন ও প্রযুক্তি যা একে বাস্তবে রূপ দেয়। পার্টনার URDHO-র সাথে আমাদের লক্ষ্য পৃথিবীর সব দেশের মানুষকে সেবা দেওয়া — বাংলাদেশ থেকে শুরু করে Google ও Microsoft-এর মতো বৈশ্বিক টেকনোলজি কোম্পানি হিসেবে WHYTRL-কে গড়ে তোলা।"}</span></p>
        <div className={"fact-table"}>
          <div className={"fact-row"}>
            <small>{lang === "en" ? "Company" : "কোম্পানি"}</small>
            <b>WHYTRL — Why Technology And Research Labs</b>
          </div>
          <div className={"fact-row"}>
            <small>{lang === "en" ? "Based in" : "অবস্থান"}</small>
            <b>{lang === "en" ? "Dhaka, Bangladesh" : "ঢাকা, বাংলাদেশ"}</b>
          </div>
          <div className={"fact-row"}>
            <small>{lang === "en" ? "Products" : "প্রোডাক্ট"}</small>
            <b>Cyberlocked · FIDARAR AI · FIDARAR Business · WHYTRL Code</b>
          </div>
          <div className={"fact-row"}>
            <small>{lang === "en" ? "Partner" : "পার্টনার"}</small>
            <b><a href={"https://urdho-official-team-website-portfol.vercel.app/"} target={"_blank"} rel={"noopener"}>URDHO ↗</a></b>
          </div>
          <div className={"fact-row"}>
            <small>{lang === "en" ? "Email" : "ইমেইল"}</small>
            <b><a href={"mailto:officialwhytrl@gmail.com"}>{lang === "en" ? "Email us ↗" : "ইমেইল করুন ↗"}</a></b>
          </div>
          <div className={"fact-row"}>
            <small>{lang === "en" ? "Location" : "অবস্থান"}</small>
            <b>{lang === "en" ? "Dhaka, Bangladesh" : "ঢাকা, বাংলাদেশ"}</b>
          </div>
        </div>
      </div>
      <div className={"principles"}>
        <article className={"principle"}>
          <span className={"p-no"}>01</span>
          <h3>{lang === "en" ? "Mission — build useful things" : "মিশন — উপকারী জিনিস বানানো"}</h3>
          <p>{lang === "en" ? "Websites, software and digital tools that solve real problems — researched carefully, designed clearly, and delivered to a professional standard." : "বাস্তব সমস্যার সমাধান করে এমন ওয়েবসাইট, সফটওয়্যার ও ডিজিটাল টুল — যত্নে গবেষণা, স্পষ্ট ডিজাইন এবং পেশাদার মানে ডেলিভারি।"}</p>
        </article>
        <article className={"principle"}>
          <span className={"p-no"}>02</span>
          <h3>{lang === "en" ? "Vision — serve every country" : "ভিশন — সব দেশে সেবা"}</h3>
          <p>{lang === "en" ? "Our ambition is to grow WHYTRL into a global technology and research company that serves people in every country, like Google and Microsoft — known for products that begin with better questions." : "আমাদের লক্ষ্য WHYTRL-কে এমন বৈশ্বিক টেকনোলজি ও গবেষণা কোম্পানিতে পরিণত করা, যা Google ও Microsoft-এর মতো পৃথিবীর সব দেশের মানুষকে সেবা দেবে — যার পরিচিতি হবে আরও ভালো প্রশ্ন থেকে শুরু হওয়া প্রোডাক্টের জন্য।"}</p>
        </article>
        <article className={"principle"}>
          <span className={"p-no"}>03</span>
          <h3>{lang === "en" ? "Philosophy — why → how → build" : "দর্শন — কেন → কীভাবে → বানাও"}</h3>
          <p>{lang === "en" ? "Ask why. Research how. Build it. Improve it. Curiosity, research and disciplined engineering turn questions into products people rely on." : "কেন জিজ্ঞেস করো। কীভাবে গবেষণা করো। বানাও। উন্নত করো। কৌতূহল, গবেষণা ও শৃঙ্খলাবদ্ধ ইঞ্জিনিয়ারিং প্রশ্নকে মানুষের নির্ভরযোগ্য প্রোডাক্টে পরিণত করে।"}</p>
        </article>
      </div>
    </div>
  </div>
</section>
  );
}
