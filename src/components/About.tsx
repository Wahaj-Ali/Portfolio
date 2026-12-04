import React, { useRef, useMemo } from "react";
import { useGSAP } from "@gsap/react";
import { getFocusAreas } from "@/data/portfolioData";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/animations";
import { useTranslation } from "@/i18n/useTranslation";
import Approach from "@/components/Approach";

/* Which pillar of the approach diagram (acquire / automate / convert) each focus area serves,
   by position in about.focusAreas. */
const PILLAR_OF_FOCUS = [0, 2, 1, 1, 2, 2, 1, 1];

const About: React.FC = () => {
  const { t, locale } = useTranslation();
  const focusAreas = useMemo(() => getFocusAreas(locale), [locale]);
  const sectionRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const proof = [t.about.highlightP1, t.about.highlightP2, t.about.highlightP3];

  useGSAP(
    () => {
      registerGsap();
      const body = bodyRef.current;
      if (!body || prefersReducedMotion()) return;

      const intro = body.querySelectorAll(".ab-build__intro > *");
      const rows = body.querySelectorAll(".ab-index li");
      const proofHead = body.querySelectorAll(".ab-proof__head");
      const cards = body.querySelectorAll(".ab-proof__card");

      gsap
        .timeline({ scrollTrigger: { trigger: body.querySelector(".ab-build"), start: "top 78%", once: true } })
        .from(intro, { opacity: 0, y: 22, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 0)
        .from(rows, { opacity: 0, y: 14, duration: 0.6, stagger: 0.06, ease: "power3.out" }, 0.15);

      gsap
        .timeline({ scrollTrigger: { trigger: body.querySelector(".ab-proof"), start: "top 80%", once: true } })
        .from(proofHead, { opacity: 0, y: 16, duration: 0.7, ease: "power3.out" }, 0)
        .from(cards, { opacity: 0, y: 26, duration: 0.9, stagger: 0.14, ease: "power3.out" }, 0.1);
    },
    { scope: sectionRef, dependencies: [locale], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-pad overflow-x-hidden border-t border-[var(--line-soft)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-7xl">
        <Approach />

        <div ref={bodyRef} className="ab-body">
          {/* What I build: intro on the left, numbered index on the right */}
          <div className="ab-build">
            <div className="ab-build__intro">
              <p className="label">{t.about.whatIDo}</p>
              <p className="ab-build__text">{t.about.paragraph2}</p>
              <ul className="ab-legend" aria-hidden>
                {t.about.pillars.map((p, i) => (
                  <li key={p} data-pillar={i}>
                    <i />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <ol className="ab-index">
              {focusAreas.map((item, i) => {
                const pillar = PILLAR_OF_FOCUS[i] ?? 0;
                return (
                  <li key={item} data-pillar={pillar}>
                    <span className="ab-index__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="ab-index__text">{item}</span>
                    <span className="ab-index__tag">{t.about.pillars[pillar]}</span>
                    <svg viewBox="0 0 12 12" className="ab-index__arrow" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                      <path d="M3 9 9 3M4 3h5v5" />
                    </svg>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Proof in production */}
          <div className="ab-proof">
            <p className="label ab-proof__head">{t.about.highlight}</p>
            <div className="ab-proof__grid">
              {proof.map((text, i) => (
                <article key={i} className="ab-proof__card">
                  <span className="ab-proof__num">{String(i + 1).padStart(2, "0")}</span>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
