import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, registerGsap, prefersReducedMotion } from "@/lib/animations";
import { useTranslation } from "@/i18n/useTranslation";
import { NAV_BAR_HEIGHT, RESUME_PATH, getCalendlyUrl } from "@/lib/site";
import { professionalProjectsBase } from "@/data/portfolioBase";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { countUp } from "@/components/heroCounters";

const EST_YEAR = 2022;
const CILA_DEMO = professionalProjectsBase.find((p) => p.uniqueId === "cilaAi")?.demo;

/* Real employers — glyphs are simple decorative marks, not logos. Kept to four so the names
   stay readable at the hero's minimum text size (freelance clients appear in the wordmark row). */
const PARTNERS: { name: string; glyph: "circle" | "square" | "tri" | "diamond" | "half" | "plus" }[] = [
  { name: "Neuralogic", glyph: "circle" },
  { name: "SQA Agency", glyph: "square" },
  { name: "Seven Koncepts", glyph: "tri" },
  { name: "Apex Games", glyph: "diamond" },
];

const CLIENT_WORDMARKS = ["Fully Constructed", "Instantly Insured", "Instantly Scaled"];

export const Arrow: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 12 12" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M3 9 9 3M4 3h5v5" />
  </svg>
);

const Glyph: React.FC<{ kind: (typeof PARTNERS)[number]["glyph"] }> = ({ kind }) => (
  <svg viewBox="0 0 10 10" aria-hidden className="ov-mark__glyph" fill="currentColor">
    {kind === "circle" && <circle cx="5" cy="5" r="4" />}
    {kind === "square" && <rect x="1.2" y="1.2" width="7.6" height="7.6" rx="1.2" />}
    {kind === "tri" && <path d="M5 1 9.2 9H.8Z" />}
    {kind === "diamond" && <path d="M5 .6 9.4 5 5 9.4.6 5Z" />}
    {kind === "half" && <path d="M1 5a4 4 0 0 1 8 0Z M1 6.2h8V9H1Z" />}
    {kind === "plus" && <path d="M4 1h2v3h3v2H6v3H4V6H1V4h3Z" />}
  </svg>
);

function splitStat(value: string) {
  const m = value.match(/^(\d+)(.*)$/);
  return m ? { n: Number(m[1]), suffix: m[2] } : null;
}

const Stat: React.FC<{ value: string; className?: string }> = ({ value, className }) => {
  const parsed = splitStat(value);
  if (!parsed) return <span className={className}>{value}</span>;
  return (
    <span className={className} data-count={parsed.n} data-suffix={parsed.suffix}>
      {value}
    </span>
  );
};

const Hero: React.FC = () => {
  const { t, locale } = useTranslation();
  const calendlyUrl = getCalendlyUrl();
  const rootRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number; id: string } | null>(null);
  const [today, setToday] = useState<{ day: string; date: string } | null>(null);

  const [yearsStat, , countriesStat] = t.hero.stats;
  const navLinks = [
    { id: "headline-sec", label: t.heroPanel.home },
    { id: "projects-sec", label: t.nav.work },
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.journey },
  ];

  useEffect(() => {
    const d = new Date();
    setToday({
      day: d.toLocaleDateString(locale, { weekday: "long" }),
      date: `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")} — ${d.toLocaleDateString(
        locale,
        { month: "long", year: "numeric" }
      )}`,
    });
  }, [locale]);

  /* Sliding nav pill: rests on Home, follows the hovered link. */
  const moveIndicator = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth, id: el.dataset.id ?? "" });
  }, []);
  const resetIndicator = useCallback(
    () => moveIndicator(pillRef.current?.querySelector<HTMLElement>("[data-active]") ?? null),
    [moveIndicator]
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

      const counters = Array.from(root.querySelectorAll<HTMLElement>(".ov-hero [data-count]"));

      if (prefersReducedMotion()) {
        html.classList.remove("ov-pre");
        return;
      }

      const EXPO = "expo.out";
      const tl = gsap.timeline({ defaults: { ease: EXPO } });
      tl.fromTo(root.querySelectorAll(".ov-title__mask > span"), { yPercent: 105 }, { yPercent: 0, duration: 1, stagger: 0.11 }, 0.1)
        .fromTo(
          photoRef.current,
          { y: 40, opacity: 0, filter: "blur(14px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.3, clearProps: "filter" },
          0
        )
        .fromTo(root.querySelector(".ov-nav"), { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.2)
        .fromTo(
          root.querySelectorAll("[data-rise]"),
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.055 },
          0.35
        )
        .fromTo(
          root.querySelector(".ov-out__progress i"),
          { scaleX: 0 },
          { scaleX: 1, duration: 1.6, ease: "power2.inOut" },
          0.9
        );
      counters.forEach((el) => countUp(el, 1.4, 0.6));
      html.classList.remove("ov-pre");

      /* Photo drifts at 0.12× scroll while the hero is on screen. */
      gsap.to(photoRef.current?.querySelector(".ov-photo__drift") ?? null, {
        y: () => (root.querySelector<HTMLElement>(".ov-hero")?.offsetHeight ?? 0) * 0.12,
        ease: "none",
        scrollTrigger: {
          trigger: root.querySelector(".ov-hero"),
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger && root.contains(st.trigger as Node)) st.kill();
        });
      };
    },
    { scope: rootRef, dependencies: [locale], revertOnUpdate: true }
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = id === "headline-sec" ? 0 : el.getBoundingClientRect().top + window.scrollY - NAV_BAR_HEIGHT;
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
    <section ref={rootRef} id="headline-sec" className="ov">
      <div className="ov-hero">
        <div className="ov-board">
          <div className="ov-top">
            <nav className="ov-nav" aria-label={t.heroPanel.home}>
              <div ref={pillRef} className="ov-pill" onMouseLeave={resetIndicator}>
                <span
                  className="ov-pill__ind"
                  aria-hidden
                  style={indicator ? { transform: `translateX(${indicator.left}px)`, width: indicator.width } : undefined}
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
              <LanguageSwitcher compact className="ov-lang" />
            </nav>

            <p className="ov-date" data-rise>
              <span>{today?.day ?? " "}</span>
              <span>{today ? `${today.date}` : t.contact.timezone}</span>
            </p>

            <a className="ov-btn ov-btn--ghost ov-contact" href="#contact" onClick={go("contact")} data-rise>
              <span className="ov-contact__label">{t.nav.contact}</span>
              <Arrow className="ov-btn__arrow" />
            </a>
          </div>

          <h1 className="ov-title">
            <span className="ov-sr">{t.hero.name}</span>
            <span className="ov-title__line" aria-hidden>
              <span className="ov-title__mask">
                <span>{t.hero.nameFirst}</span>
              </span>
              <span className="ov-title__year" data-rise suppressHydrationWarning>
                (’{String(new Date().getFullYear()).slice(2)})
              </span>
            </span>
            <span className="ov-title__line" aria-hidden>
              <span className="ov-title__mask">
                <span>{t.hero.nameSecond}</span>
              </span>
            </span>
          </h1>

          <div className="ov-about" data-rise>
            <p className="ov-role">
              <i className="ov-dot" aria-hidden />
              {t.hero.role}
            </p>
            <p className="ov-about__copy">{t.hero.bio}</p>
            <div className="ov-about__actions">
              <a className="ov-btn ov-btn--amber ov-about__cta" {...bookCall}>
                {t.contact.bookCall}
                <Arrow className="ov-btn__arrow" />
              </a>
              <a className="ov-btn ov-btn--ghost ov-about__cta" href={RESUME_PATH} download>
                {t.nav.resume}
                <svg className="ov-btn__arrow" viewBox="0 0 12 12" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M6 2v7M3 6.5 6 9.5l3-3M2.5 11h7" />
                </svg>
              </a>
            </div>
          </div>

          <div className="ov-figure">
            <div ref={photoRef} className="ov-photo">
              <div className="ov-photo__drift">
                <Image
                  src="/assets/bg-hero.webp"
                  alt={t.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 764px"
                  quality={82}
                />
              </div>
            </div>

            <div className="ov-plate" data-rise aria-hidden>
              <svg className="ov-plate__mark" viewBox="0 0 28 24">
                <path d="M0 24 11 3l6 11-5.5 10Z" fill="var(--accent)" />
                <path d="M14 24 21 11l7 13Z" fill="var(--accent-amber)" />
              </svg>
              <span className="ov-plate__name">{t.hero.name}</span>
              <span className="ov-plate__menu">
                <i />
                <i />
              </span>
            </div>

            <ul className="ov-logos" data-rise aria-label="Clients">
              {CLIENT_WORDMARKS.map((c, i) => (
                <li key={c} className={`ov-logos__item ov-logos__item--${i}`}>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <p className="ov-growth" data-rise>
            <span className="ov-growth__check" aria-hidden>
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="m2.5 6.2 2.3 2.3 4.7-4.9" />
              </svg>
            </span>
            {t.hero.statementHighlight}
          </p>

          <div className="ov-frame" data-rise>
            <div className="ov-card ov-card--dark">
              <p className="ov-card__num">
                <Stat value={countriesStat?.value ?? "5+"} />
              </p>
              <p className="ov-card__label">{countriesStat?.label}</p>
              <ul className="ov-marks">
                {PARTNERS.map((p) => (
                  <li key={p.name} className="ov-mark">
                    <Glyph kind={p.glyph} />
                    <span>{p.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ov-card ov-card--photo">
              <Image src="/assets/projects/instantly-scaled.webp" alt="" fill sizes="180px" quality={70} />
              <p className="ov-card__feed">
                <span>{t.heroPanel.feed}</span>
              </p>
              <p className="ov-card__corner">
                <Stat className="ov-card__num" value={yearsStat?.value ?? "4+"} />
                <span>{yearsStat?.label}</span>
              </p>
            </div>
          </div>

          <p className="ov-avail" data-rise>
            {t.heroPanel.availableTitle}
            <br />
            <span>
              <i className="ov-dot ov-dot--live" aria-hidden /> {t.heroPanel.availableSub}
            </span>
          </p>

          <div className="ov-out" data-rise>
            <p className="ov-out__head">
              <span className="ov-label">{t.heroPanel.latestWork}</span>
              <span className="ov-out__title">{t.projects.items.cilaAi?.title ?? "Cila AI"}</span>
              <span className="ov-out__tag">[{t.projects.demo}]</span>
            </p>
            <a
              className="ov-out__card"
              {...(CILA_DEMO
                ? { href: CILA_DEMO, target: "_blank", rel: "noopener noreferrer" }
                : { href: "#projects-sec", onClick: go("projects-sec") })}
              aria-label={`${t.projects.items.cilaAi?.title ?? "Cila AI"} — ${t.projects.demo}`}
            >
              <span className="ov-out__img">
                <Image src="/assets/projects/cilaai.webp" alt="" fill sizes="280px" quality={70} />
              </span>
              <span className="ov-out__arrow" aria-hidden>
                <Arrow />
              </span>
              <span className="ov-out__progress" aria-hidden>
                <i />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="ov-bar">
        <p className="ov-bar__item">
          {t.heroPanel.est} <span>{EST_YEAR}</span>
        </p>
        <a className="ov-bar__item ov-bar__scroll" href="#manifesto" onClick={go("manifesto")}>
          {t.heroPanel.scrollDown}
          <span className="ov-bar__disc" aria-hidden>
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" />
            </svg>
          </span>
        </a>
        <p className="ov-bar__item ov-bar__muted">{t.heroPanel.liveInDetails}</p>
      </div>
    </section>
  );
};

export default Hero;
