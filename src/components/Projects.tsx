import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import {
  getFreelanceProjects,
  getProfessionalProjects,
  getSideProjects,
  type Project,
} from "@/data/portfolioData";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/animations";
import SectionHeading from "@/components/SectionHeading";
import { GithubIcon } from "@/components/Icons";
import { useTranslation } from "@/i18n/useTranslation";

type ProjectCategory = "professional" | "freelance" | "side";

const CATEGORIES: ProjectCategory[] = ["professional", "freelance", "side"];

const ArrowUpRight: React.FC = () => (
  <svg viewBox="0 0 12 12" className="pj-arrow" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M3 9 9 3M4 3h5v5" />
  </svg>
);

function hostOf(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/** Screenshot (or, for private work, a config "terminal") inside a browser window on the amber panel. */
function ProjectMedia({ project, feature, privateLabel }: { project: Project; feature: boolean; privateLabel: string }) {
  const host = hostOf(project.live) ?? hostOf(project.demo) ?? hostOf(project.source);
  const stack = project.techs.slice(0, 3).map((s) => `"${s}"`).join(", ");
  const more = project.techs.length > 3 ? `, +${project.techs.length - 3}` : "";

  return (
    <div className="pj-media">
      <div className="pj-window">
        <div className="pj-window__bar">
          <span className="pj-window__dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="pj-window__url">{host ?? privateLabel.toLowerCase()}</span>
        </div>
        {project.img ? (
          <div className="pj-window__shot">
            <Image
              src={project.img}
              alt={project.title}
              fill
              sizes={feature ? "(max-width: 767px) 100vw, 55vw" : "(max-width: 767px) 100vw, 45vw"}
              className="pj-window__img"
            />
          </div>
        ) : (
          <ol className="pj-window__code" aria-hidden>
            <li>
              <span>01</span>project = <b>&quot;{project.title}&quot;</b>
            </li>
            <li>
              <span>02</span>stack = [{stack}
              {more}]
            </li>
            <li>
              <span>03</span>access ={" "}
              <em>
                {project.confidential ? "private" : project.live || project.demo || project.source ? "public" : "on request"}
              </em>
            </li>
            <li>
              <span>04</span>status = <em>production</em>
            </li>
          </ol>
        )}
      </div>
    </div>
  );
}

const Projects: React.FC = () => {
  const { t, locale } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<ProjectCategory>("professional");
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  const categoryLabels: Record<ProjectCategory, string> = {
    professional: t.projects.professional,
    freelance: t.projects.freelance,
    side: t.projects.side,
  };

  const lists = useMemo(
    () => ({
      professional: getProfessionalProjects(locale),
      freelance: getFreelanceProjects(locale),
      side: getSideProjects(locale),
    }),
    [locale]
  );
  const projects = lists[category];
  /* Odd count → the first card spans both columns as a feature. */
  const hasFeature = projects.length % 2 === 1;

  /* Sliding tab indicator (same idea as the hero nav pill). */
  const placeIndicator = useCallback(() => {
    const active = tabsRef.current?.querySelector<HTMLElement>("[aria-pressed='true']");
    if (active) setIndicator({ left: active.offsetLeft, width: active.offsetWidth });
  }, []);
  useEffect(() => {
    placeIndicator();
    window.addEventListener("resize", placeIndicator);
    document.fonts?.ready.then(placeIndicator);
    return () => window.removeEventListener("resize", placeIndicator);
  }, [category, locale, placeIndicator]);

  useGSAP(
    () => {
      registerGsap();
      const grid = gridRef.current;
      if (!grid || prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>(".pj-card", grid);
      const windows = gsap.utils.toArray<HTMLElement>(".pj-window", grid);
      /* Plays on first scroll-in; on tab switches the trigger is already passed, so it plays right away. */
      const tl = gsap.timeline({ scrollTrigger: { trigger: grid, start: "top 80%", once: true } });
      tl.fromTo(
        cards,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: { each: 0.12 } },
        0
      ).fromTo(
        windows,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: { each: 0.12 } },
        0.18
      );
    },
    { scope: sectionRef, dependencies: [category, locale], revertOnUpdate: true }
  );

  return (
    <section ref={sectionRef} id="projects-sec" className="section-pad border-t border-[var(--line-soft)]">
      <div className="pj-head">
        <SectionHeading label={t.projects.label} top={t.projects.titleTop} bottom={t.projects.titleBottom} />

        <div ref={tabsRef} className="pj-tabs" role="group" aria-label={t.projects.label}>
          <span
            className="pj-tabs__ind"
            aria-hidden
            style={indicator ? { transform: `translateX(${indicator.left}px)`, width: indicator.width } : undefined}
          />
          {CATEGORIES.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              aria-pressed={category === key}
              className={`pj-tabs__btn${category === key ? " is-on" : ""}`}
            >
              {categoryLabels[key]}
              <sup>{String(lists[key].length).padStart(2, "0")}</sup>
            </button>
          ))}
        </div>
      </div>

      <div ref={gridRef} className="pj-grid">
        {projects.map((project: Project, index) => {
          const feature = hasFeature && index === 0;
          const primary = project.live
            ? { href: project.live, label: t.projects.live }
            : project.demo
              ? { href: project.demo, label: t.projects.demo }
              : null;
          return (
            <article key={project.uniqueId} className={`pj-card${feature ? " pj-card--feature" : ""}`}>
              <ProjectMedia project={project} feature={feature} privateLabel={t.projects.privateAccess} />

              <div className="pj-body">
                <p className="pj-meta">
                  <span className="pj-meta__num">{String(index + 1).padStart(2, "0")}</span>
                  {categoryLabels[category]}
                  {project.confidential && <span className="pj-meta__private">{t.projects.privateAccess}</span>}
                </p>
                <h3 className="pj-title">{project.title}</h3>
                <p className="pj-desc">{project.description}</p>

                <ul className="pj-chips" aria-label="Tech stack">
                  {project.techs.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                {(primary || project.source) && (
                  <div className="pj-actions">
                    {primary && (
                      <a className="pj-btn pj-btn--primary" href={primary.href} target="_blank" rel="noopener noreferrer">
                        {primary.label}
                        <ArrowUpRight />
                      </a>
                    )}
                    {project.live && project.demo && (
                      <a className="pj-btn" href={project.demo} target="_blank" rel="noopener noreferrer">
                        {t.projects.demo}
                        <ArrowUpRight />
                      </a>
                    )}
                    {project.source && (
                      <a
                        className="pj-btn"
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} — ${t.projects.code}`}
                      >
                        <GithubIcon size={13} />
                        {t.projects.code}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
