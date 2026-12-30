import type { Lang } from "@/lib/i18n";

/** Site footer — migrated from the original WHYTRL website markup. */
export function SiteFooter({ lang }: { lang: Lang }) {
  return (
<footer>
  <div className={"wrap"}>
    <div className={"foot-top"}>
      <div className={"foot-brand"}>
        <img src={"/assets/brand/whytrl-logo.jpg"} alt={"WHYTRL logo"} />
        <div>
          <span className={"fname"}>WHYTRL</span>
          <small>{lang === "en" ? "Why Technology And Research Labs" : "হোয়াই টেকনোলজি অ্যান্ড রিসার্চ ল্যাবস"}</small>
          <small>{lang === "en" ? "Dhaka, Bangladesh" : "ঢাকা, বাংলাদেশ"}</small>
        </div>
      </div>
      <div>
        <h4>{lang === "en" ? "Explore" : "ঘুরে দেখুন"}</h4>
        <div className={"foot-links"}>
          <a href={"#about"}>{lang === "en" ? "About WHYTRL" : "WHYTRL সম্পর্কে"}</a>
          <a href={"#lab"}>{lang === "en" ? "How we work" : "আমরা কীভাবে কাজ করি"}</a>
          <a href={"#team"}>{lang === "en" ? "Team" : "টিম"}</a>
          <a href={"#work"}>{lang === "en" ? "Products & Work" : "প্রোডাক্ট ও কাজ"}</a>
          <a href={"#cyberlocked"}>Cyberlocked</a>
          <a href={"#fidarar-ai"}>FIDARAR AI</a>
          <a href={"#fidarar-business"}>FIDARAR Business</a>
          <a href={"#services"}>{lang === "en" ? "Services" : "সেবা"}</a>
          <a href={"#courses"}>{lang === "en" ? "Our Courses" : "আমাদের কোর্সসমূহ"}</a>
          <a href={"https://urdho-official-team-website-portfol.vercel.app/"} target={"_blank"} rel={"noopener"}>URDHO ↗</a>
        </div>
      </div>
      <div>
        <h4>{lang === "en" ? "Contact" : "যোগাযোগ"}</h4>
        <div className={"foot-links"}>
          <a href={"mailto:officialwhytrl@gmail.com"}>officialwhytrl@gmail.com</a>
          <a href={"https://wa.me/8801595163116"} target={"_blank"} rel={"noopener"}>WhatsApp · 01595-163116</a>
          <a href={"tel:+8801595163116"}>{lang === "en" ? "Call · +880 1595-163116" : "কল · +880 1595-163116"}</a>
          <a href={"#contact"}>{lang === "en" ? "Start a project →" : "প্রজেক্ট শুরু করুন →"}</a>
        </div>
      </div>
    </div>
    <div className={"foot-bottom"}>
      <span>© 2026 WHYTRL</span>
      <span className={"motto"}>কেন জিজ্ঞেস করো। কীভাবে শেখো। বানাও।</span>
      <a href={"#home"}>{lang === "en" ? "Back to top ↑" : "উপরে ফিরুন ↑"}</a>
    </div>
  </div>
</footer>
  );
}
