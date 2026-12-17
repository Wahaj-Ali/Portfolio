import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, registerGsap, prefersReducedMotion } from "@/lib/animations";
import { useTranslation } from "@/i18n/useTranslation";
import { countUp } from "@/components/heroCounters";

const THUMBS = [
  "cilaai",
  "instantly-scaled",
  "instantly-insured",
  "fully-constructed",
  "homely-mockup",
  "everypenny",
  "metrics-mockup",
  "tvhub-mockup",
];

const EST_YEAR = 2022;

/* Laurel: leaves placed along an arc, mirrored for the right branch. */
/* Screen-space angles: 90° = bottom, 180° = left, 270° = top. Left branch runs bottom → upper-left. */
const LEAVES = Array.from({ length: 7 }, (_, i) => {
  const deg = 112 + i * 20;
  const a = (deg * Math.PI) / 180;
  const r = 36;
  return {
    x: +(50 + r * Math.cos(a)).toFixed(2),
    y: +(50 + r * Math.sin(a)).toFixed(2),
    rot: deg + 90 + 25,
  };
});

const Laurel: React.FC = () => (
  <svg viewBox="0 0 100 100" className="ov-laurel__svg" aria-hidden>
    {[1, -1].map((side) => (
      <g key={side} transform={side === -1 ? "translate(100 0) scale(-1 1)" : undefined} fill="currentColor">
        {LEAVES.map((l, i) => (
          <ellipse key={i} cx={l.x} cy={l.y} rx="2.6" ry="6.6" transform={`rotate(${l.rot} ${l.x} ${l.y})`} />
        ))}
        <path d="M44 86 A36 36 0 0 1 21 28" fill="none" stroke="currentColor" strokeWidth="0.9" />
      </g>
    ))}
  </svg>
);

function parse(value: string) {
  const m = value.match(/^(\d+)(.*)$/);
  return m ? { n: m[1], suffix: m[2] } : null;
}

const TrustPanel: React.FC = () => {
  const { t, locale } = useTranslation();
  const rootRef = useRef<HTMLElement>(null);
  const apps = t.hero.stats[1];
  const appsParsed = parse(apps?.value ?? "30+");

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      if (!root) return;
      if (prefersReducedMotion()) return;

      const counters = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
      const thumbs = root.querySelectorAll(".ov-thumbs li");
      counters.forEach((el) => (el.textContent = `0${el.dataset.suffix ?? ""}`));
      gsap.set(thumbs, { scale: 0.4, opacity: 0 });

      const st = ScrollTrigger.create({
        trigger: root.querySelector(".ov-trust__panel"),
        start: "top 75%",
        once: true,
        onEnter: () => {
          counters.forEach((el) => countUp(el, 1.4));
          gsap.to(thumbs, { scale: 1, opacity: 1, duration: 0.7, stagger: 0.06, ease: "back.out(1.8)" });
        },
      });
      return () => st.kill();
    },
    { scope: rootRef, dependencies: [locale], revertOnUpdate: true }
  );

  return (
    <section ref={rootRef} className="ov-trust" aria-label={t.heroPanel.trustTitle.join(" ")}>
      <div className="ov-trust__panel">
        <div className="ov-trust__intro">
          <h2 className="ov-trust__title">
            {t.heroPanel.trustTitle.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
            <span className="ov-glass ov-glass--a" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
              </svg>
            </span>
            <span className="ov-glass ov-glass--b" aria-hidden>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <circle cx="7" cy="7" r="2.6" />
                <circle cx="17" cy="7" r="2.6" />
                <circle cx="7" cy="17" r="2.6" />
                <circle cx="17" cy="17" r="2.6" fill="var(--accent-amber)" />
              </svg>
            </span>
          </h2>
          <p className="ov-trust__body">{t.heroPanel.trustBody}</p>
        </div>

        <div className="ov-trust__cards">
          <article className="ov-tcard ov-tcard--light">
            <ul className="ov-thumbs" aria-hidden>
              {THUMBS.map((name) => (
                <li key={name}>
                  <Image src={`/assets/projects/${name}.webp`} alt="" fill sizes="64px" quality={60} />
                </li>
              ))}
            </ul>
            <p className="ov-tcard__num">
              {appsParsed ? (
                <span data-count={appsParsed.n} data-suffix={appsParsed.suffix}>
                  {apps?.value}
                </span>
              ) : (
                apps?.value
              )}
            </p>
            <p className="ov-tcard__label">{apps?.label}</p>
          </article>

          <article className="ov-tcard ov-tcard--dark">
            <p className="ov-tcard__num">
              <span data-count="24" data-suffix="h">
                24h
              </span>
            </p>
            <p className="ov-tcard__label">{t.hero.responseTime}</p>
            <div className="ov-laurel">
              <Laurel />
              <span className="ov-laurel__text">
                <b>{t.heroPanel.badge}</b>
                <small>
                  {t.heroPanel.est} {EST_YEAR}
                </small>
              </span>
            </div>
            <p className="ov-tcard__note">{t.hero.availability}</p>
          </article>

          <article className="ov-tcard ov-tcard--portrait" aria-hidden>
            <Image src="/assets/projects/fully-constructed.webp" alt="" fill sizes="300px" quality={70} />
          </article>
        </div>
      </div>
    </section>
  );
};

export default TrustPanel;
