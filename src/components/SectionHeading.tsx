import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/animations";

/**
 * Section heading in the About style: small label, then a two-line title —
 * first line muted grey, second line white — light weight, rising in once on scroll.
 */
interface SectionHeadingProps {
  label: string;
  top: string;
  bottom: string;
  /** Optional element shown to the right of the title (e.g. a small action button). */
  aside?: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  top,
  bottom,
  aside,
  className = "",
  as: Tag = "h2",
}) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      if (!root || prefersReducedMotion()) return;
      gsap.registerPlugin(CustomEase);
      const ease = CustomEase.create("section-heading", "0.22,1,0.36,1");
      const tl = gsap.timeline({
        defaults: { ease },
        scrollTrigger: { trigger: root, start: "top bottom-=60", once: true },
      });
      tl.from(root.querySelectorAll("[data-sh='line']"), { opacity: 0, y: 20, duration: 0.7, stagger: 0.1 }, 0);
      const extra = root.querySelector("[data-sh='aside']");
      if (extra) tl.from(extra, { opacity: 0, scale: 0.8, duration: 0.7 }, 0.25);
    },
    { scope: rootRef, dependencies: [top, bottom], revertOnUpdate: true }
  );

  return (
    <div ref={rootRef} className={`section-heading ${className}`}>
      <p className="label mb-6">{label}</p>
      <div className="flex items-start gap-4">
        <Tag className="section-heading__title">
          <span data-sh="line" className="block text-[var(--muted)]">
            {top}
          </span>
          <span data-sh="line" className="block text-[var(--fg)]">
            {bottom}
          </span>
        </Tag>
        {aside && (
          <div data-sh="aside" className="mt-2 shrink-0">
            {aside}
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionHeading;
