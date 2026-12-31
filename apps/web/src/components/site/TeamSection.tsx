"use client";

import { useRef, useState } from "react";
import { members } from "@/data/members";
import { t, type Lang } from "@/lib/i18n";
import { prefersReducedMotion } from "@/components/widgets/ScrollReveal";

export function TeamSection({ lang }: { lang: Lang }) {
  const [current, setCurrent] = useState(0);
  const detailRef = useRef<HTMLDivElement>(null);

  const select = (i: number) => {
    setCurrent(i);
    // Single-column layout (<=1020px): the detail card sits below the
    // roster, so bring it into view on tap instead of leaving the
    // visitor looking at the list wondering what changed.
    if (window.matchMedia("(max-width: 1020px)").matches) {
      requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };
  const member = members[current] ?? members[0]!;
  const copy = member[lang];

  return (
    <section className="sec" id="team" data-reveal>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="entry">
              <span className="no">03</span>
              <span>{t(lang, "The team", "টিম")}</span>
            </div>
            <h2 className="title">
              {t(lang, "The people behind", "WHYTRL-এর পেছনের")}{" "}
              <span className="hl">{t(lang, "WHYTRL.", "মানুষগুলো।")}</span>
            </h2>
          </div>
          <p className="sub">
            {t(
              lang,
              "Tap a name to open that member's profile — their role, focus area, and place across WHYTRL and our partner URDHO.",
              "নামে ট্যাপ করলে সেই সদস্যের প্রোফাইল খুলবে — তার ভূমিকা, ফোকাস এলাকা, এবং WHYTRL ও পার্টনার URDHO-তে তার অবস্থান।",
            )}
          </p>
        </div>

        <div className="team-grid">
          <div className="roster" role="group" aria-label="Team members">
            {members.map((m, i) => (
              <button
                key={m.name}
                type="button"
                aria-pressed={i === current}
                aria-controls="team-detail"
                className={`member-btn${i === current ? " on" : ""}`}
                onClick={() => select(i)}
              >
                <span className="idx">0{i + 1}</span>
                <span className="avatar" aria-hidden="true">{m.init}</span>
                <span>
                  <b>{m.name}</b>
                  <small>{m[lang].short}</small>
                </span>
                <span className="arr" aria-hidden="true">→</span>
              </button>
            ))}
            <p className="team-note">
              {t(
                lang,
                "Our team is growing — new specialists will join as WHYTRL expands.",
                "আমাদের টিম বাড়ছে — WHYTRL সম্প্রসারিত হওয়ার সাথে সাথে নতুন বিশেষজ্ঞ যোগ দেবেন।",
              )}
            </p>
          </div>

          <div className="detail" id="team-detail" ref={detailRef} aria-live="polite">
            <span className="big-init">{member.init}</span>
            <span className="role-pill">{copy.role}</span>
            <h3>{member.name}</h3>
            <p>{copy.bio}</p>
            <p className="where">{copy.where}</p>
            <div className="focus">
              <small>{t(lang, "Focus area", "ফোকাস এলাকা")}</small>
              <b>{copy.focus}</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
