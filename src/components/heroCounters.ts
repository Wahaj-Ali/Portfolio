import { gsap } from "@/lib/animations";

/** Counts an element marked with data-count / data-suffix up from 0. */
export function countUp(el: HTMLElement, duration: number, delay = 0) {
  const target = Number(el.dataset.count ?? 0);
  const suffix = el.dataset.suffix ?? "";
  const state = { v: 0 };
  el.textContent = `0${suffix}`;
  return gsap.to(state, {
    v: target,
    duration,
    delay,
    ease: "power2.out",
    onUpdate: () => {
      el.textContent = `${Math.round(state.v)}${suffix}`;
    },
  });
}
