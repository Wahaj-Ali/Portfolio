import React, { useRef, useMemo } from "react";
import { useGSAP } from "@gsap/react";
import { getFocusAreas } from "@/data/portfolioData";
import { registerGsap, revealUp } from "@/lib/animations";
import { useTranslation } from "@/i18n/useTranslation";
import Approach from "@/components/Approach";

const About: React.FC = () => {
  const { t, locale } = useTranslation();
  const focusAreas = useMemo(() => getFocusAreas(locale), [locale]);
  const sectionRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      revealUp(bodyRef.current?.querySelectorAll(".about-block") || [], bodyRef.current, {
        y: 36,
        stagger: 0.12,
      });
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

        <div ref={bodyRef} className="mt-24 flex max-w-5xl flex-col gap-14 lg:mt-32">
          <p className="about-block opacity-0 m-0 max-w-3xl text-[var(--muted)] text-[var(--step-0)] leading-relaxed">
            {t.about.paragraph2}
          </p>

          <div className="about-block opacity-0">
            <p className="label mb-5">{t.about.whatIDo}</p>
            <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
              {focusAreas.map((item) => (
                <li
                  key={item}
                  className="list-marker-start relative text-[var(--fg)] text-[var(--step-0)] before:content-[''] before:absolute before:top-[0.7em] before:w-2 before:h-px before:bg-[var(--accent)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="about-block opacity-0 border border-[var(--line)] bg-[var(--bg)] p-6 md:p-8">
            <p className="label mb-4 text-[var(--accent)]">{t.about.highlight}</p>
            <p className="text-[var(--muted)] text-[var(--step-0)] leading-relaxed mb-3">{t.about.highlightP1}</p>
            <p className="text-[var(--muted)] text-[var(--step-0)] leading-relaxed mb-3">{t.about.highlightP2}</p>
            <p className="text-[var(--muted)] text-[var(--step-0)] leading-relaxed">{t.about.highlightP3}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
