import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/animations";
import { useTranslation } from "@/i18n/useTranslation";
import { NAV_BAR_HEIGHT, RESUME_PATH, getCalendlyUrl } from "@/lib/site";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { countUp } from "@/components/heroCounters";

/* Real employers only (no logos): the hero's "Worked with" proof line. */
const EMPLOYERS = ["Neuralogic", "SQA Agency", "Seven Koncepts", "Apex Games"];

/* growth-engine.config: the three parts of the AI Growth Engine, typed out on load. */
const ENGINE_LINES: [string, string, "v" | "flag"][] = [
  ["acquire", '"multi-step funnels"', "v"],
  ["automate", '"AI agents · calls, SMS, email"', "v"],
  ["convert", '"custom CRM + recovery"', "v"],
  ["status", "available", "flag"],
];

export const Arrow: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 12 12"
    aria-hidden
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
  >
    <path d="M3 9 9 3M4 3h5v5" />
  </svg>
);

function splitStat(value: string) {
  const m = value.match(/^(\d+)(.*)$/);
  return m ? { n: Number(m[1]), suffix: m[2] } : null;
}

const Stat: React.FC<{ value: string }> = ({ value }) => {
  const parsed = splitStat(value);
  if (!parsed) return <>{value}</>;
  return (
    <span data-count={parsed.n} data-suffix={parsed.suffix}>
      {value}
    </span>
  );
};

/**
 * Hero: a typographic statement ("I build AI Growth Engines.") with the bio and the two actions
 * beneath it, real stats and employers as proof, and the person signing it on the right: a small
 * portrait on the amber panel with the growth-engine config window overlapping it.
 */
const Hero: React.FC = () => {
  const { t, locale } = useTranslation();
  const calendlyUrl = getCalendlyUrl();
  const rootRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    id: string;
  } | null>(null);

  const [yearsStat, appsStat, countriesStat] = t.hero.stats;
  const stats = [yearsStat, appsStat, countriesStat].filter(Boolean);
  const navLinks = [
    { id: "headline-sec", label: t.heroPanel.home },
    { id: "projects-sec", label: t.nav.work },
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.journey },
  ];

  /* Sliding nav pill: rests on Home, follows the hovered or focused link. */
  const moveIndicator = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    setIndicator({
      left: el.offsetLeft,
      width: el.offsetWidth,
      id: el.dataset.id ?? "",
    });
  }, []);
  const resetIndicator = useCallback(
    () =>
      moveIndicator(
        pillRef.current?.querySelector<HTMLElement>("[data-active]") ?? null,
      ),
    [moveIndicator],
  );

  useEffect(() => {
    resetIndicator();
    window.addEventListener("resize", resetIndicator);
    document.fonts?.ready.then(resetIndicator);
    return () => window.removeEventListener("resize", resetIndicator);
  }, [locale, resetIndicator]);

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      const html = document.documentElement;
      if (!root) return;

      if (prefersReducedMotion()) {
        html.classList.remove("ov-pre");
        return;
      }

      /* One authored entrance: the statement rises out of its masks, the panel opens,
         the config window types its lines, then the proof counts up. */
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(
        root.querySelector(".hx-top"),
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        0,
      )
        .fromTo(
          root.querySelectorAll(".hx-line > span"),
          { yPercent: 105 },
          { yPercent: 0, duration: 1.1, stagger: 0.12 },
          0.1,
        )
        .fromTo(
          root.querySelectorAll("[data-rise]"),
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.07 },
          0.45,
        )
        .fromTo(
          root.querySelector(".hx-panel"),
          { clipPath: "inset(100% 0 0 0 round 12px)" },
          {
            clipPath: "inset(0% 0 0 0 round 12px)",
            duration: 1.2,
            ease: "power4.inOut",
          },
          0.25,
        )
        .fromTo(
          root.querySelector(".hx-term"),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          0.8,
        )
        .fromTo(
          root.querySelectorAll(".hx-term .xp-term__line"),
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 0.5,
            stagger: 0.22,
            ease: "steps(14)",
          },
          1.05,
        );
      root
        .querySelectorAll<HTMLElement>("[data-count]")
        .forEach((el) => countUp(el, 1.4, 0.9));
      html.classList.remove("ov-pre");
    },
    { scope: rootRef, dependencies: [locale], revertOnUpdate: true },
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top =
      id === "headline-sec"
        ? 0
        : el.getBoundingClientRect().top + window.scrollY - NAV_BAR_HEIGHT;
    window.scrollTo({ top, behavior: "smooth" });
  };
  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollTo(id);
  };

  const bookCall = calendlyUrl
    ? { href: calendlyUrl, target: "_blank", rel: "noopener noreferrer" }
    : { href: "#contact", onClick: go("contact") };

  return (
    <section ref={rootRef} id="headline-sec" className="hx">
      <div className="hx-top">
        <nav className="hx-nav" aria-label={t.heroPanel.home}>
          <div ref={pillRef} className="hx-pill" onMouseLeave={resetIndicator}>
            <span
              className="hx-pill__ind"
              aria-hidden
              style={
                indicator
                  ? {
                      transform: `translateX(${indicator.left}px)`,
                      width: indicator.width,
                    }
                  : undefined
              }
            />
            {navLinks.map((l, i) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={go(l.id)}
                onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                onFocus={(e) => moveIndicator(e.currentTarget)}
                onBlur={resetIndicator}
                data-id={l.id}
                data-active={i === 0 ? "" : undefined}
                className={indicator?.id === l.id ? "is-on" : undefined}
                aria-current={i === 0 ? "page" : undefined}
              >
                {l.label}
              </a>
            ))}
          </div>
          <LanguageSwitcher compact className="hx-lang" />
        </nav>
        <a
          className="hx-btn hx-btn--ghost hx-btn--sm"
          href="#contact"
          onClick={go("contact")}
          aria-label={t.nav.contact}
        >
          <span className="hx-btn__label">{t.nav.contact}</span>
          <Arrow className="hx-btn__icon" />
        </a>
      </div>

      <div className="hx-main">
        <div className="hx-copy">
          <h1 className="hx-title">
            <span className="hx-line">
              <span>{t.heroPanel.headlineTop}</span>
            </span>
            <span className="hx-line hx-line--lit">
              <span>{t.heroPanel.headlineBottom}</span>
            </span>
          </h1>

          <p className="hx-bio" data-rise>
            {t.hero.bio}
          </p>

          <div className="hx-actions" data-rise>
            <a className="cta-btn" {...bookCall}>
              {t.contact.bookCall}
              <Arrow className="cta-btn__arrow" />
            </a>
            <a className="hx-btn hx-btn--ghost" href={RESUME_PATH} download>
              {t.nav.resume}
              <svg
                className="hx-btn__icon"
                viewBox="0 0 12 12"
                aria-hidden
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <path d="M6 2v7M3 6.5 6 9.5l3-3M2.5 11h7" />
              </svg>
            </a>
          </div>

          <div className="hx-proof" data-rise>
            <dl className="hx-stats">
              {stats.map((s) => (
                <div key={s.label} className="hx-stat">
                  <dt>{s.label}</dt>
                  <dd>
                    <Stat value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="hx-worked">
              <span className="hx-worked__label">{t.heroPanel.workedWith}</span>
              {EMPLOYERS.map((name, i) => (
                <React.Fragment key={name}>
                  {i > 0 && (
                    <span className="hx-worked__sep" aria-hidden>
                      ·
                    </span>
                  )}
                  <span>{name}</span>
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>

        <figure className="hx-visual">
          <div className="hx-panel">
            <div className="hx-panel__frame">
              <div className="hx-panel__zoom">
                <Image
                  src="/assets/bg-hero.webp"
                  alt={t.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 899px) 80vw, 380px"
                  quality={82}
                />
              </div>
            </div>
          </div>

          <div className="xp-term hx-term" aria-hidden>
            <div className="xp-term__dots">
              <i />
              <i />
              <i />
            </div>
            <p className="xp-term__title">growth-engine.config</p>
            <ol className="xp-term__code">
              {ENGINE_LINES.map(([k, v, kind], i) => (
                <li key={k} className="xp-term__line">
                  <span className="xp-term__n">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="xp-term__k">{k}</span>
                  <span className="xp-term__eq">=</span>
                  <span
                    className={
                      kind === "flag"
                        ? "xp-term__flag hx-term__live"
                        : "xp-term__v"
                    }
                  >
                    {v}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <figcaption className="hx-byline" data-rise>
            <span className="hx-byline__name">{t.hero.name}</span>
            <span className="hx-byline__role">{t.hero.role}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
