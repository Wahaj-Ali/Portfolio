import type Lenis from "lenis";
import { NAV_BAR_HEIGHT } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/animations";

/* The page's single Lenis instance (set by <SmoothScroll />); null under reduced motion or before mount. */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}

/** Scroll to a y position or element, eased through Lenis when it is running, native otherwise. */
export function smoothScrollTo(target: number | string | HTMLElement, opts: { offset?: number } = {}) {
  const el = typeof target === "string" ? document.getElementById(target) : target;
  if (el === null) return;
  const offset = opts.offset ?? (typeof el === "number" ? 0 : -NAV_BAR_HEIGHT);
  const top = typeof el === "number" ? el + offset : el.getBoundingClientRect().top + window.scrollY + offset;

  if (instance) {
    instance.scrollTo(top, { duration: 1.2 });
    return;
  }
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Pause / resume wheel scrolling (e.g. while the full-screen menu is open). */
export function lockScroll(locked: boolean) {
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}
