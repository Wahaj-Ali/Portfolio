import React, { useMemo, useRef } from "react";
import Image from "next/image";
import { Plus, Zap, Minus, Square } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { getSkillCategories, type SkillCategory } from "@/data/portfolioData";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/animations";
import { useTranslation } from "@/i18n/useTranslation";
import SectionHeading from "@/components/SectionHeading";

/* —— Decorative visuals —— */

/* Rising pixel staircase (deterministic jitter so SSR and client match). */
const CHART_COLS = 30;
const CHART = Array.from({ length: CHART_COLS }, (_, c) => {
  const base = 1 + Math.floor((c / (CHART_COLS - 1)) * 9);
  const jitter = [0, 1, 0, -1, 1, 0, 0, 1, -1, 0][c % 10];
  const top = Math.max(1, base + jitter);
  const thickness = c % 3 === 0 ? 2 : 1;
  return { c, top, thickness };
});
const CHART_YEARS = ["2022", "2023", "2024", "2025", "2026"];

const PixelChart: React.FC = () => (
  <div className="sk-chart" aria-hidden>
    <svg viewBox={`0 0 ${CHART_COLS * 6} 72`} className="sk-chart__svg">
      {CHART.map(({ c, top, thickness }) => (
        <g key={c} className="sk-chart__col">
          {Array.from({ length: thickness }, (_, k) => (
            <rect key={k} x={c * 6} y={72 - (top + k) * 6 - 6} width="5" height="5" />
          ))}
        </g>
      ))}
    </svg>
    <div className="sk-chart__years">
      {CHART_YEARS.map((y) => (
        <span key={y}>{y}</span>
      ))}
    </div>
  </div>
);

const Orbit: React.FC = () => (
  <div className="sk-orbit" aria-hidden>
    <svg viewBox="0 0 200 200" className="sk-orbit__rings">
      <circle cx="100" cy="100" r="92" />
      <circle cx="100" cy="100" r="62" />
      <circle cx="100" cy="100" r="30" />
    </svg>
    <div className="sk-orbit__spin">
      <span className="sk-orbit__node" style={{ left: "26%", top: "20%" }}>
        <Plus size={11} strokeWidth={2.4} />
      </span>
      <span className="sk-orbit__node sk-orbit__node--hot" style={{ left: "52%", top: "13%" }}>
        <Zap size={11} strokeWidth={2.4} />
      </span>
      <span className="sk-orbit__node" style={{ left: "30%", top: "70%" }}>
        <Minus size={11} strokeWidth={2.4} />
      </span>
      <span className="sk-orbit__node" style={{ left: "76%", top: "70%" }}>
        <Square size={9} strokeWidth={2.6} />
      </span>
    </div>
  </div>
);

const PIXELS: [number, number, number][] = [
  [0, 22, 5],
  [18, 8, 22],
  [46, 30, 13],
  [64, 4, 20],
  [86, 18, 10],
  [80, 36, 8],
];
const PixelCluster: React.FC = () => (
  <div className="sk-pixels" aria-hidden>
    {PIXELS.map(([x, y, s], i) => (
      <i key={i} style={{ left: x, top: y, width: s, height: s }} />
    ))}
  </div>
);

/* —— Tiles —— */

type Tone = "light" | "dark" | "photo";

const Chips: React.FC<{ skills: string[] }> = ({ skills }) => (
  <ul className="sk-chips">
    {skills.map((s) => (
      <li key={s}>{s}</li>
    ))}
  </ul>
);

const Tile: React.FC<{
  cat: SkillCategory | undefined;
  index: number;
  tone: Tone;
  delay: number;
  visual?: React.ReactNode;
  visualPos?: "top" | "bottom";
  className?: string;
}> = ({ cat, index, tone, delay, visual, visualPos = "bottom", className = "" }) => {
  if (!cat) return null;
  return (
    <article className={`sk-tile sk-tile--${tone} ${className}`} data-delay={delay}>
      {tone === "photo" && (
        <div className="sk-tile__photo" aria-hidden>
          <Image src="/assets/projects/cilaai.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 33vw" quality={70} />
        </div>
      )}
      <header className="sk-tile__head">
        <div>
          <h3 className="sk-tile__title">{cat.title}</h3>
          <p className="sk-tile__count">
            {cat.skills.length} · {String(index + 1).padStart(2, "0")}
          </p>
        </div>
        <span className="sk-tile__plus" aria-hidden>
          <Plus size={10} strokeWidth={2} />
        </span>
      </header>
      {visual && visualPos === "top" && visual}
      <Chips skills={cat.skills} />
      {visual && visualPos === "bottom" && <div className="sk-tile__fill">{visual}</div>}
    </article>
  );
};

const Skills: React.FC = () => {
  const { t, locale } = useTranslation();
  const cats = useMemo(() => getSkillCategories(locale), [locale]);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const byId = (id: number) => cats.find((c) => c.id === id);
  const idx = (id: number) => cats.findIndex((c) => c.id === id);

  useGSAP(
    () => {
      registerGsap();
      const grid = gridRef.current;
      if (!grid || prefersReducedMotion()) return;

      const tiles = gsap.utils.toArray<HTMLElement>(".sk-tile", grid);
      tiles.forEach((tile) => gsap.set(tile, { opacity: 0, y: 26 }));
      const chartCols = grid.querySelectorAll(".sk-chart__col");
      gsap.set(chartCols, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: grid, start: "top 78%", once: true },
      });
      /* Each tile fades in on its own slight offset, so they arrive out of step. */
      tiles.forEach((tile) => {
        tl.to(tile, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, Number(tile.dataset.delay ?? 0));
      });
      tl.to(chartCols, { opacity: 1, duration: 0.25, stagger: 0.035, ease: "none" }, 0.55);
    },
    { scope: sectionRef, dependencies: [locale, cats.length], revertOnUpdate: true }
  );

  return (
    <section ref={sectionRef} id="skills" className="section-pad border-t border-[var(--line-soft)] bg-[var(--surface)]">
      <div ref={gridRef} className="sk-grid">
        <div className="sk-col">
          <div className="sk-tile sk-intro" data-delay={0}>
            <SectionHeading label={t.skills.label} top={t.skills.titleTop} bottom={t.skills.titleBottom} />
          </div>
          <Tile
            cat={byId(1)}
            index={idx(1)}
            tone="light"
            delay={0.18}
            visual={<PixelChart />}
            className="sk-tile--tall"
          />
          <Tile cat={byId(5)} index={idx(5)} tone="dark" delay={0.42} className="sk-tile--grid sk-tile--grow" />
        </div>

        <div className="sk-col">
          <Tile cat={byId(2)} index={idx(2)} tone="light" delay={0.08} visual={<Orbit />} visualPos="top" />
          <Tile cat={byId(4)} index={idx(4)} tone="photo" delay={0.3} />
          <Tile cat={byId(3)} index={idx(3)} tone="dark" delay={0.5} className="sk-tile--grow" />
        </div>

        <div className="sk-col">
          <div className="sk-tile sk-tile--dark sk-text" data-delay={0.12}>
            <span className="sk-tile__plus sk-text__plus" aria-hidden>
              <Plus size={10} strokeWidth={2} />
            </span>
            <p>{t.skills.subtitle}</p>
          </div>
          <Tile
            cat={byId(6)}
            index={idx(6)}
            tone="light"
            delay={0.36}
            visual={<PixelCluster />}
            visualPos="top"
            className="sk-tile--grow"
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
