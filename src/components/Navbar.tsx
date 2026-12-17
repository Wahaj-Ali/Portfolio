import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap } from "@/lib/animations";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslation } from "@/i18n/useTranslation";
import { NAV_BAR_HEIGHT, RESUME_PATH } from "@/lib/site";

/* Sections the nav tracks; only the first four have a pill link (Contact is its own button). */
const SECTION_IDS = ["headline-sec", "projects-sec", "about", "experience", "skills", "contact"] as const;
const SCROLL_THRESHOLD = 48;

/**
 * Floating navbar. At the top it is the hero's rounded links pill plus a rounded Contact button.
 * Once the page scrolls, the pill's glass background stretches into one full rounded bar, the name
 * slides in at the start and a Resume button opens at the end (CSS transitions; instant under
 * reduced motion). Below 768px it is name + Menu, opening the full-screen menu.
 */
const Navbar: React.FC = () => {
  const { t, locale } = useTranslation();
  const links = useMemo(
    () => [
      { label: t.heroPanel.home, id: "headline-sec" },
      { label: t.nav.work, id: "projects-sec" },
      { label: t.nav.about, id: "about" },
      { label: t.nav.journey, id: "experience" },
    ],
    [t.heroPanel.home, t.nav.about, t.nav.journey, t.nav.work]
  );

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("headline-sec");
  const [indicator, setIndicator] = useState<{ left: number; width: number; id: string } | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  /* Expanded once the page leaves the very top. */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* Scrollspy: which section is in the reading zone. */
  useEffect(() => {
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        });
        const next = Array.from(visible.entries()).sort((a, b) => b[1] - a[1])[0]?.[0];
        if (next) setActiveId(next);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.15, 0.35, 0.55] }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* The glass background starts exactly the pill's width; publish it for the CSS transition. */
  useEffect(() => {
    const pill = pillRef.current;
    const bar = barRef.current;
    if (!pill || !bar) return;
    const publish = () => bar.style.setProperty("--pill-w", `${pill.offsetWidth}px`);
    publish();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(publish) : null;
    ro?.observe(pill);
    document.fonts?.ready.then(publish);
    return () => ro?.disconnect();
  }, [locale]);

  /* Sliding indicator: follows hover/focus, otherwise rests on the active section's link. */
  const moveIndicator = useCallback((el: HTMLElement | null) => {
    if (!el) {
      setIndicator(null);
      return;
    }
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth, id: el.dataset.id ?? "" });
  }, []);
  const resetIndicator = useCallback(() => {
    moveIndicator(pillRef.current?.querySelector<HTMLElement>(`[data-id="${activeId}"]`) ?? null);
  }, [activeId, moveIndicator]);

  useEffect(() => {
    resetIndicator();
    window.addEventListener("resize", resetIndicator);
    document.fonts?.ready.then(resetIndicator);
    return () => window.removeEventListener("resize", resetIndicator);
  }, [resetIndicator, locale]);

  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      root.style.overflow = "hidden";
      root.dataset.menuOpen = "true";
    } else {
      root.style.overflow = "";
      delete root.dataset.menuOpen;
    }
    return () => {
      root.style.overflow = "";
      delete root.dataset.menuOpen;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const menu = menuRef.current;
    const firstLink = linksRef.current?.querySelector("a");
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        btnRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !menu) return;

      const focusables = menu.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useGSAP(() => {
    registerGsap();
    const menu = menuRef.current;
    const linkEls = linksRef.current?.querySelectorAll("a");
    if (!menu) return;

    gsap.set(menu, {
      autoAlpha: 0,
      clipPath: "circle(0% at calc(100% - 1.75rem) 1.75rem)",
    });
    if (linkEls?.length) gsap.set(linkEls, { y: 48, opacity: 0 });
  }, []);

  useEffect(() => {
    registerGsap();
    const menu = menuRef.current;
    const linkEls = linksRef.current?.querySelectorAll("a");
    if (!menu) return;

    const origin = "calc(100% - 1.75rem) 1.75rem";

    if (open) {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(menu, {
        autoAlpha: 1,
        clipPath: `circle(160% at ${origin})`,
        duration: 0.85,
      });
      if (linkEls?.length) {
        tl.to(
          linkEls,
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" },
          "-=0.45"
        );
      }
    } else {
      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
      if (linkEls?.length) {
        tl.to(linkEls, { y: 24, opacity: 0, duration: 0.28, stagger: 0.04 }, 0);
      }
      tl.to(
        menu,
        {
          clipPath: `circle(0% at ${origin})`,
          autoAlpha: 0,
          duration: 0.55,
        },
        linkEls?.length ? "-=0.05" : 0
      );
    }
  }, [open]);

  const go = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      const scrollToTarget = () => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - NAV_BAR_HEIGHT;
        window.scrollTo({ top, behavior: "smooth" });
      };

      if (open) {
        setOpen(false);
        window.setTimeout(scrollToTarget, 420);
      } else {
        scrollToTarget();
      }
    },
    [open]
  );

  return (
    <>
      <header className={`nv${scrolled || open ? " is-scrolled" : ""}`}>
        <div ref={barRef} className="nv-bar">
          <span className="nv-bg" aria-hidden />

          <div className="nv-slot nv-slot--brand">
            <a href="#headline-sec" onClick={(e) => go(e, "headline-sec")} className="nv-brand" tabIndex={scrolled ? 0 : -1}>
              <svg viewBox="0 0 28 24" className="nv-brand__mark" aria-hidden>
                <path d="M0 24 11 3l6 11-5.5 10Z" fill="var(--accent)" />
                <path d="M14 24 21 11l7 13Z" fill="var(--accent-amber)" />
              </svg>
              {t.hero.name}
            </a>
          </div>

          <nav ref={pillRef} className="nv-pill" aria-label="Primary" onMouseLeave={resetIndicator}>
            <span
              className="nv-pill__ind"
              aria-hidden
              style={
                indicator
                  ? { transform: `translateX(${indicator.left}px)`, width: indicator.width, opacity: 1 }
                  : { opacity: 0 }
              }
            />
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => go(e, link.id)}
                onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                onFocus={(e) => moveIndicator(e.currentTarget)}
                onBlur={resetIndicator}
                data-id={link.id}
                className={indicator?.id === link.id ? "is-on" : undefined}
                aria-current={activeId === link.id ? "true" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <LanguageSwitcher compact className="hx-lang nv-lang" />

          <span className="nv-spacer" aria-hidden />

          <div className="nv-slot nv-slot--resume">
            <a href={RESUME_PATH} download className="hx-btn hx-btn--ghost hx-btn--sm" tabIndex={scrolled ? 0 : -1}>
              {t.nav.resume}
            </a>
          </div>

          <a href="#contact" onClick={(e) => go(e, "contact")} className="hx-btn hx-btn--ghost hx-btn--sm nv-contact">
            {t.nav.contact}
            <svg viewBox="0 0 12 12" className="hx-btn__icon" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M3 9 9 3M4 3h5v5" />
            </svg>
          </a>

          <button
            ref={btnRef}
            type="button"
            className="hx-btn hx-btn--ghost hx-btn--sm nv-menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
        className="fixed inset-0 z-[100] md:hidden bg-[var(--bg)] invisible opacity-0"
        aria-hidden={!open}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(72% 52% at 86% 4%, rgba(125, 163, 192, 0.08), transparent 62%)",
          }}
        />

        <nav
          ref={linksRef}
          className="relative h-full flex flex-col justify-center gap-5 sm:gap-7"
          style={{ paddingInline: "var(--gutter)", paddingTop: `${NAV_BAR_HEIGHT + 16}px`, paddingBottom: "3rem" }}
          aria-label="Mobile"
        >
          {[...links, { label: t.nav.contact, id: "contact" }].map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => go(e, link.id)}
              aria-current={activeId === link.id ? "true" : undefined}
              className={`group flex items-baseline gap-4 text-[clamp(2.4rem,11vw,4.5rem)] font-semibold tracking-tight leading-none ${
                activeId === link.id ? "text-[var(--accent-amber)]" : "text-[var(--fg)]"
              }`}
            >
              <span className="label text-[var(--accent-amber)] w-8 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="group-hover:text-[var(--accent-amber)] transition-colors duration-300">
                {link.label}
              </span>
            </a>
          ))}

          <a href={RESUME_PATH} download className="hx-btn hx-btn--ghost hx-btn--sm w-fit mt-4">
            {t.nav.resume}
          </a>

          <div className="mt-8">
            <LanguageSwitcher />
          </div>

          <p className="label mt-6 text-[var(--muted)]">{t.nav.tagline}</p>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
