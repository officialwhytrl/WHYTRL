import { roadmap } from "@/data/roadmap";
import { t, type Lang } from "@/lib/i18n";

export function RoadmapSection({ lang }: { lang: Lang }) {
  return (
    <section className="sec dark-sec" id="roadmap" data-reveal>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="entry">
              <span className="no">07</span>
              <span>{t(lang, "The road ahead", "সামনের পথ")}</span>
            </div>
            <h2 className="title">
              {t(lang, "Building today.", "আজ তৈরি করছি।")}{" "}
              <span className="hl">
                {t(lang, "Scaling tomorrow.", "আগামীকাল বড় হচ্ছি।")}
              </span>
            </h2>
          </div>
          <p className="sub">
            {t(
              lang,
              "Each stage strengthens the next — from products and client work to our own platforms and a global technology company.",
              "প্রতিটি ধাপ পরের ধাপকে শক্তিশালী করে — প্রোডাক্ট ও ক্লায়েন্টের কাজ থেকে নিজেদের প্ল্যাটফর্ম এবং বৈশ্বিক টেকনোলজি কোম্পানির দিকে।",
            )}
          </p>
        </div>

        <div className="road">
          {roadmap.map((step, i) => (
            <div key={step.en.t} className={`r-step${step.now ? " now" : ""}`}>
              <span className="r-no">0{i + 1}</span>
              <br />
              <span className="when">{step[lang].w}</span>
              <h3>{step[lang].t}</h3>
              <p>{step[lang].x}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
