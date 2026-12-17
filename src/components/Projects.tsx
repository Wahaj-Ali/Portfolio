import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import {
  getFreelanceProjects,
  getProfessionalProjects,
  getSideProjects,
  type Project,
} from "@/data/portfolioData";
import { SplitText } from "gsap/SplitText";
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

const slugOf = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Screenshot in a browser window, or (for private work) a config window. */
function ProjectMedia({ project }: { project: Project }) {
  const host = hostOf(project.live) ?? hostOf(project.demo) ?? hostOf(project.source);
  const stack = project.techs
    .slice(0, 3)
    .map((s) => `"${s}"`)
    .join(", ");
  const more = project.techs.length > 3 ? `, +${project.techs.length - 3}` : "";

  return (
    <div className="pj-window fd-window">
      <div className="pj-window__bar">
        <span className="pj-window__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="pj-window__url">{host ?? `${slugOf(project.title)}.config`}</span>
      </div>
      {project.img ? (
        <div className="pj-window__shot fd-shot">
          <Image
            src={project.img}
            alt={project.title}
            fill
            sizes="(max-width: 767px) 100vw, 45vw"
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
              {project.confidential
                ? "private"
                : project.live || project.demo || project.source
                  ? "public"
                  : "on request"}
            </em>
          </li>
          <li>
            <span>04</span>status = <em>production</em>
          </li>
        </ol>
      )}
    </div>
  );
}

/** One project inside a folder: copy on one side, media on the other. */
function ProjectRow({
  project,
  index,
  t,
}: {
  project: Project;
  index: number;
  t: ReturnType<typeof useTranslation>["t"];
}) {
  const primary = project.live
    ? { href: project.live, label: t.projects.live }
    : project.demo
      ? { href: project.demo, label: t.projects.demo }
      : null;
  return (
    <article className="fd-row">
      <div className="fd-copy">
        <p className="fd-meta">
          <span className="fd-meta__num">{String(index + 1).padStart(2, "0")}</span>
          {project.confidential && <span className="fd-meta__private">{t.projects.privateAccess}</span>}
        </p>
        <h3 className="fd-title">{project.title}</h3>
        <p className="fd-desc">{project.description}</p>
        <ul className="pj-chips fd-chips" aria-label="Tech stack">
          {project.techs.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {(primary || project.source) && (
          <div className="pj-actions fd-actions">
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
      <div className="fd-media">
        <ProjectMedia project={project} />
      </div>
    </article>
  );
}

/**
 * Projects as stacked folders, one per category (Professional, Freelance, Side). Each folder's tab is
 * part of its shape and the tabs sit side by side along the top edge. Choosing a tab brings that
 * folder to the front: its projects rise in and their media opens from an inset clip.
 * Arrow keys / Home / End move between tabs.
 */
const Projects: React.FC = () => {
  const { t, locale } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const foldersRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const firstRender = useRef(true);
  const [active, setActive] = useState(0);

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
  const count = CATEGORIES.length;

  /* Back folders' panels are inert: not focusable or clickable through the front folder.
     (Set on the DOM: React 18 doesn't pass the inert attribute through.) */
  useEffect(() => {
    foldersRef.current?.querySelectorAll<HTMLElement>("[role='tabpanel']").forEach((panel, i) => {
      if (i === active) panel.removeAttribute("inert");
      else panel.setAttribute("inert", "");
    });
  }, [active, locale]);

  /* Folder switch (as in the reference): the folder comes to the front instantly, then its titles and
     descriptions rise in line by line from masks, meta / chips / actions fade up after them, and the
     media opens from an inset clip while easing out of a slight zoom. Splits are reverted on finish. */
  useGSAP(
    () => {
      registerGsap();
      const root = foldersRef.current;
      if (!root) return;
      if (firstRender.current) {
        firstRender.current = false;
        return;
      }
      if (prefersReducedMotion()) return;
      const front = root.querySelector<HTMLElement>(`[data-folder="${active}"]`);
      if (!front) return;

      const splits: SplitText[] = [];
      const tl = gsap.timeline({ onComplete: () => splits.forEach((sp) => sp.revert()) });
      /* Stagger inside each project, and only offset the projects slightly, so a long folder
         doesn't queue its lower rows behind every line above them. */
      front.querySelectorAll<HTMLElement>(".fd-row").forEach((row, r) => {
        const at = Math.min(r, 3) * 0.08;
        const rowSplits = Array.from(row.querySelectorAll<HTMLElement>(".fd-title, .fd-desc")).map((el) =>
          SplitText.create(el, { type: "lines", mask: "lines", linesClass: "fd-line" })
        );
        splits.push(...rowSplits);
        tl.fromTo(
          rowSplits.flatMap((sp) => sp.lines),
          { yPercent: 100, opacity: 0.25 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: "expo.out" },
          at
        )
          .fromTo(
            row.querySelectorAll(".fd-meta, .fd-chips, .fd-actions"),
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: "expo.out" },
            at + 0.2
          )
          .fromTo(
            row.querySelectorAll(".fd-media"),
            { clipPath: "inset(8% round 12px)" },
            { clipPath: "inset(0% round 12px)", duration: 1, ease: "expo.out" },
            at
          )
          .fromTo(row.querySelectorAll(".fd-window"), { scale: 1.2 }, { scale: 1, duration: 1.2, ease: "expo.out" }, at);
      });

      return () => {
        tl.kill();
        splits.forEach((sp) => sp.revert());
      };
    },
    { scope: sectionRef, dependencies: [active] }
  );

  /* First appearance: the folder stack rises in once when the section scrolls into view. */
  useGSAP(
    () => {
      registerGsap();
      const root = foldersRef.current;
      if (!root || prefersReducedMotion()) return;
      gsap.fromTo(
        root,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: root, start: "top 85%", once: true },
        }
      );
    },
    { scope: sectionRef, dependencies: [] }
  );

  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const rtl = document.documentElement.dir === "rtl";
    let to = i;
    if (e.key === (rtl ? "ArrowLeft" : "ArrowRight")) to = (i + 1) % count;
    else if (e.key === (rtl ? "ArrowRight" : "ArrowLeft")) to = (i - 1 + count) % count;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = count - 1;
    else return;
    e.preventDefault();
    setActive(to);
    tabRefs.current[to]?.focus();
  };

  return (
    <section ref={sectionRef} id="projects-sec" className="section-pad border-t border-[var(--line-soft)]">
      <div className="pj-head">
        <SectionHeading label={t.projects.label} top={t.projects.titleTop} bottom={t.projects.titleBottom} />
      </div>

      <div
        ref={foldersRef}
        className="fd"
        role="tablist"
        aria-label={t.projects.label}
        style={{ "--fd-n": count } as React.CSSProperties}
      >
        {CATEGORIES.map((key, i) => {
          const isFront = i === active;
          const projects = lists[key];
          return (
            <div
              key={key}
              className={`fd-folder fd-tone-${i}${isFront ? " is-front" : ""}`}
              data-folder={i}
              style={{ "--fd-i": i, zIndex: isFront ? count + 1 : count - i } as React.CSSProperties}
            >
              <button
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`fd-tab-${key}`}
                aria-selected={isFront}
                aria-controls={`fd-panel-${key}`}
                tabIndex={isFront ? 0 : -1}
                className="fd-tab"
                onClick={() => setActive(i)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                <span className="fd-tab__label">{categoryLabels[key]}</span>
                <span className="fd-tab__count">{String(projects.length).padStart(2, "0")}</span>
                <span className="fd-tab__hit" aria-hidden />
              </button>

              <div
                id={`fd-panel-${key}`}
                role="tabpanel"
                aria-labelledby={`fd-tab-${key}`}
                aria-hidden={!isFront}
                className="fd-body"
              >
                {projects.map((project, j) => (
                  <ProjectRow key={project.uniqueId} project={project} index={j} t={t} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
