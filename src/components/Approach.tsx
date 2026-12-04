import React, { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/animations";
import { useTranslation } from "@/i18n/useTranslation";
import { NAV_BAR_HEIGHT } from "@/lib/site";

/* Glitch blocks around the portrait: x%, y%, width px, height px. */
const GLITCH: [number, number, number, number][] = [
  [2, -3, 22, 22],
  [12, -5, 14, 10],
  [28, -2, 10, 10],
  [82, 22, 8, 8],
  [-4, 75, 16, 12],
  [8, 82, 10, 10],
  [-2, 88, 18, 16],
  [56, 82, 12, 14],
  [70, 90, 10, 10],
  [42, 94, 8, 6],
];
/* A couple of blocks pick up the portfolio accents; the rest stay white. */
const GLITCH_TONE: Record<number, string> = { 0: "var(--accent)", 6: "var(--accent-amber)" };

/* Diagram geometry (viewBox 0 0 100 100). Angles in screen space: 0° = right, 90° = down. */
const R = 30;
const ANGLES = [215, 335, 110];
const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: +(50 + r * Math.cos(a)).toFixed(3), y: +(50 + r * Math.sin(a)).toFixed(3) };
};

const Approach: React.FC = () => {
  const { t, locale } = useTranslation();
  const rootRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      if (!root || prefersReducedMotion()) return;
      gsap.registerPlugin(CustomEase);
      const ease = CustomEase.create("approach", "0.22,1,0.36,1");

      const q = (s: string) => root.querySelectorAll<HTMLElement>(s);
      const tl = gsap.timeline({
        defaults: { ease },
        scrollTrigger: { trigger: root, start: "top bottom-=60", once: true },
      });

      tl.from(q("[data-ap='line']"), { opacity: 0, y: 20, duration: 0.7, stagger: 0.1 }, 0)
        .from(q("[data-ap='plus']"), { opacity: 0, scale: 0.8, duration: 0.7 }, 0.25)
        .from(q("[data-ap='portrait']"), { opacity: 0, y: 24, duration: 0.8 }, 0.2)
        .fromTo(q("[data-ap='glitch']"), { scale: 0 }, { scale: 1, duration: 0.35, stagger: 0.05 }, 0.5)
        .fromTo(
          q("[data-ap='glitch']"),
          { opacity: 0 },
          { keyframes: { opacity: [0, 1, 0.9] }, duration: 0.35, stagger: 0.05 },
          0.5
        )
        .from(q("[data-ap='mark']"), { opacity: 0, y: 14, duration: 0.7 }, 0.3)
        .from(q("[data-ap='quote']"), { opacity: 0, y: 20, duration: 0.7 }, 0.4)
        .from(q("[data-ap='by']"), { opacity: 0, y: 14, duration: 0.7 }, 0.55)
        .from(q("[data-ap='diagram']"), { opacity: 0, duration: 0.8 }, 0.4)
        .from(q("[data-ap='label']"), { opacity: 0, y: 16, duration: 0.7, stagger: 0.15 }, 0.6);
    },
    { scope: rootRef, dependencies: [locale], revertOnUpdate: true }
  );

  const toContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("contact");
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - NAV_BAR_HEIGHT, behavior: "smooth" });
  };

  const titleStyle: React.CSSProperties = { fontSize: "clamp(2rem, 3.4vw, 2.6rem)" };

  return (
    <div ref={rootRef} className="approach">
      <p className="label mb-6">{t.about.label}</p>

      <div className="mb-20 flex items-start gap-4">
        <h2 className="m-0 font-light leading-[1.18] tracking-[-0.01em]" style={titleStyle}>
          <span data-ap="line" className="block text-[var(--muted)]">
            {t.about.approachTop}
          </span>
          <span data-ap="line" className="block text-[var(--fg)]">
            {t.about.approachBottom}
          </span>
        </h2>
        <a
          data-ap="plus"
          href="#contact"
          onClick={toContact}
          aria-label={t.hero.getInTouch}
          className="mt-2 grid h-7 w-7 shrink-0 place-items-center border border-white/20 text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-amber)]"
        >
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
            <path d="M6 1v10M1 6h10" />
          </svg>
        </a>
      </div>

      <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-10">
        <div className="flex min-w-0 flex-1 flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
          <div data-ap="portrait" className="relative shrink-0" style={{ width: 250, height: 310 }}>
            <div className="approach__photo absolute inset-0 overflow-hidden bg-[var(--bg)]">
              <div className="approach__zoom absolute inset-0">
                <Image src="/assets/bg-hero.webp" alt={t.hero.imageAlt} fill sizes="250px" quality={80} />
              </div>
            </div>
            {GLITCH.map(([x, y, w, h], i) => (
              <span
                key={i}
                data-ap="glitch"
                aria-hidden
                className="absolute"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: w,
                  height: h,
                  background: GLITCH_TONE[i] ?? "var(--fg)",
                }}
              />
            ))}
          </div>

          <figure className="m-0 min-w-0 max-w-[420px]">
            <span
              data-ap="mark"
              aria-hidden
              className="block text-[#555]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "3.2rem", lineHeight: 0.7 }}
            >
              {"“"}
            </span>
            <blockquote
              data-ap="quote"
              className="m-0 mt-3 font-normal leading-[1.58] text-white/90"
              style={{ fontSize: "clamp(1.05rem, 1.5vw, 1.28rem)" }}
            >
              {t.about.paragraph1}
            </blockquote>
            <figcaption data-ap="by" className="mt-10">
              <p className="m-0 text-[1.15rem] font-medium tracking-[0.01em] text-[var(--fg)]">{t.hero.name}</p>
              <p className="m-0 mt-1 text-[0.85rem] tracking-wide text-[var(--muted)]">{t.hero.role}</p>
            </figcaption>
          </figure>
        </div>

        <div className="flex w-full max-w-[360px] shrink-0 items-center justify-center self-center sm:max-w-[400px] lg:max-w-[440px]">
          <div data-ap="diagram" className="relative w-full" style={{ aspectRatio: "1 / 1" }}>
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
              <circle cx="50" cy="50" r={R} fill="none" stroke="white" strokeWidth="0.18" opacity="0.45" />
              {ANGLES.map((deg, i) => {
                const end = polar(deg, R + 6);
                const on = hovered === i;
                return (
                  <line
                    key={deg}
                    x1="50"
                    y1="50"
                    x2={end.x}
                    y2={end.y}
                    stroke={on ? "var(--accent-amber)" : "white"}
                    style={{
                      strokeWidth: on ? 0.6 : 0.18,
                      opacity: on ? 1 : 0.45,
                      transition: "stroke-width 0.3s, opacity 0.3s, stroke 0.3s",
                    }}
                  />
                );
              })}
              <circle cx="50" cy="50" r="0.9" fill="var(--accent)" />
            </svg>

            <ul className="m-0 list-none p-0">
              {ANGLES.map((deg, i) => {
                const pos = polar(deg, R + 16);
                return (
                  <li
                    key={deg}
                    className="absolute"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
                  >
                    <span
                      data-ap="label"
                      tabIndex={0}
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(i)}
                      onBlur={() => setHovered(null)}
                      className="block cursor-default whitespace-nowrap text-[var(--fg)] outline-none focus-visible:text-[var(--accent-amber)]"
                      style={{
                        fontSize: "clamp(1.25rem, 2.8vw, 2.4rem)",
                        letterSpacing: "-0.01em",
                        fontWeight: hovered === i ? 700 : 300,
                        transition: "font-weight 0.25s",
                      }}
                    >
                      {t.about.pillars[i]}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Approach;
