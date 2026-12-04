import React, { useEffect, useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { getExperienceItems, type ExperienceItem } from "@/data/portfolioData";
import {
  gsap,
  registerGsap,
  ScrollTrigger,
  prefersReducedMotion,
} from "@/lib/animations";
import { useTranslation } from "@/i18n/useTranslation";
import SectionHeading from "@/components/SectionHeading";

function Terminal({ exp, typeLabel }: { exp: ExperienceItem; typeLabel: string }) {
  const isCurrent = /present|actual|حتى|تاحال|موجود/i.test(exp.duration);
  const rows: [string, string, boolean?][] = [
    ["role", `"${exp.role}"`],
    ["company", `"${exp.company}"`],
    ["period", `"${exp.duration.replace(/\s*-\s*/, " → ")}"`],
    ["mode", `"${typeLabel}"`],
    ["location", `"${exp.location}"`],
    ["status", isCurrent ? "shipping" : "delivered", true],
  ];
  return (
    <div className="xp-term" aria-hidden>
      <div className="xp-term__dots">
        <i />
        <i />
        <i />
      </div>
      <p className="xp-term__title">experience.config</p>
      <ol className="xp-term__code">
        {rows.map(([k, v, flag], i) => (
          <li key={k} className="xp-term__line">
            <span className="xp-term__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="xp-term__k">{k}</span>
            <span className="xp-term__eq">=</span>
            <span className={flag ? "xp-term__flag" : "xp-term__v"}>{v}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const Journey: React.FC = () => {
  const { t, locale } = useTranslation();
  const items = useMemo(() => getExperienceItems(locale), [locale]);
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  const workType = (type: string) => (t.journey.workTypes as Record<string, string>)[type] ?? type;

  /* Publish each card's natural height as --h. CSS pins a card at its title-strip slot when it fits,
     otherwise only once its last line is on screen — so the full text is always readable. */
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const cards = Array.from(stack.querySelectorAll<HTMLElement>(".xp-card"));
    const STACK_MQ = "(min-width: 1024px) and (min-height: 560px)";
    let raf = 0;

    const measure = () => {
      raf = 0;
      cards.forEach((c) => (c.style.minHeight = ""));
      const natural = cards.map((c) => c.offsetHeight);

      if (!window.matchMedia(STACK_MQ).matches) {
        cards.forEach((c) => c.style.removeProperty("--top"));
        stack.style.removeProperty("--hold");
        return;
      }

      const rootStyle = getComputedStyle(document.documentElement);
      const base = parseFloat(rootStyle.getPropertyValue("--xp-base")) || 82;
      const head = parseFloat(rootStyle.getPropertyValue("--xp-head")) || 62;
      const vh = window.innerHeight;
      const last = cards.length - 1;
      const slot = (i: number) => base + i * head;

      /* Where each card pins. A card that fits pins at its title-strip slot. A taller one pins higher
         (bottom on the viewport edge) so its text is fully read before the next card covers it.
         The LAST card always pins at its slot: nothing follows it, so anything below the fold
         scrolls into view when the stack releases — and it never covers the strips above. */
      const pinTop = natural.map((h, i) => (i === last || slot(i) + h <= vh ? slot(i) : vh - h));

      /* Every card ends on the same bottom line B, so nothing peeks out under the stack
         and the whole stack releases as one block. */
      const bottom = Math.max(...natural.map((h, i) => pinTop[i] + h));
      cards.forEach((c, i) => {
        c.style.minHeight = `${Math.max(natural[i], bottom - pinTop[i])}px`;
        c.style.setProperty("--top", `${pinTop[i]}px`);
      });

      /* Hold the finished stack briefly; shorten the hold by however much of the last card is still
         below the fold, so there's no dead scrolling before its remaining text appears. */
      const overflow = Math.max(0, bottom - vh);
      stack.style.setProperty("--hold", `${Math.max(120, vh * 0.45 - overflow)}px`);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    /* Watch the content (not the cards, whose min-height we set) so this never feeds back into itself. */
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    stack.querySelectorAll(".xp-copy__body").forEach((el) => ro?.observe(el));
    window.addEventListener("resize", schedule);
    document.fonts?.ready.then(schedule);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);

  useGSAP(
    () => {
      registerGsap();

      if (!prefersReducedMotion()) {
        gsap.utils.toArray<HTMLElement>(".xp-card", stackRef.current).forEach((card) => {
          const lines = card.querySelectorAll(".xp-term__line");
          const copy = card.querySelectorAll(".xp-copy__body > *");
          gsap.set(lines, { opacity: 0, x: -10 });
          gsap.set(copy, { opacity: 0, y: 16 });
          ScrollTrigger.create({
            trigger: card,
            start: "top 75%",
            once: true,
            onEnter: () => {
              gsap.to(copy, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "expo.out" });
              gsap.to(lines, { opacity: 1, x: 0, duration: 0.5, stagger: 0.07, delay: 0.2, ease: "power3.out" });
            },
          });
        });
      }
    },
    { scope: sectionRef, dependencies: [locale, items.length], revertOnUpdate: true }
  );

  return (
    <section ref={sectionRef} id="experience" className="section-pad border-t border-[var(--line-soft)]">
      <SectionHeading label={t.journey.label} top={t.journey.titleTop} bottom={t.journey.titleBottom} className="mb-8" />
      <p className="body-lg mb-14 md:mb-20">{t.journey.subtitle}</p>

      <div ref={stackRef} className="xp-stack" style={{ "--n": items.length } as React.CSSProperties}>
        {items.map((exp, index) => {
          const typeLabel = workType(exp.type);
          return (
            <article
              key={exp.id}
              id={`experience-${exp.id}`}
              className="xp-card"
              style={{ "--i": index } as React.CSSProperties}
              aria-labelledby={`experience-${exp.id}-title`}
            >
              <div className="xp-copy">
                <header className="xp-copy__head">
                  <h3 id={`experience-${exp.id}-title`} className="xp-copy__role">
                    {exp.role}
                  </h3>
                  <p className="xp-copy__meta">
                    <span className="xp-copy__num">{String(index + 1).padStart(2, "0")}</span>
                    {exp.companyUrl ? (
                      <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer">
                        {exp.company}
                      </a>
                    ) : (
                      exp.company
                    )}
                    <span aria-hidden> · </span>
                    {exp.duration}
                  </p>
                </header>

                <div className="xp-copy__scroll">
                  <div className="xp-copy__body">
                    <p className="xp-copy__tags">
                      <span>{typeLabel}</span>
                      {exp.location.toLowerCase() !== typeLabel.toLowerCase() && <span>{exp.location}</span>}
                    </p>
                    {exp.bullets[0] && <p className="xp-copy__lead">{exp.bullets[0]}</p>}
                    {exp.bullets.length > 1 && (
                      <ul className="xp-copy__list">
                        {exp.bullets.slice(1).map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              <div className="xp-panel">
                <Terminal exp={exp} typeLabel={typeLabel} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Journey;
