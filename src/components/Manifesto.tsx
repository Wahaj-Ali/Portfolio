import React, { useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, registerGsap, prefersReducedMotion } from "@/lib/animations";
import { useTranslation } from "@/i18n/useTranslation";

const EDGE = 3; // words in the soft grey → white edge

const Manifesto: React.FC = () => {
  const { t, locale } = useTranslation();
  const rootRef = useRef<HTMLElement>(null);

  const words = useMemo(() => {
    const split = (s: string, hl: boolean) =>
      s
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => ({ w, hl }));
    return [
      ...split(t.hero.statementBefore, false),
      ...split(t.hero.statementHighlight, true),
      ...split(t.hero.statementAfter, false),
    ];
  }, [t.hero.statementBefore, t.hero.statementHighlight, t.hero.statementAfter]);

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      if (!root) return;
      const spans = Array.from(root.querySelectorAll<HTMLElement>(".ov-word"));
      const paint = (p: number) => {
        const filled = p * (spans.length + EDGE);
        spans.forEach((s, i) => {
          const f = Math.min(1, Math.max(0, (filled - i) / EDGE));
          s.style.setProperty("--f", f.toFixed(3));
        });
      };

      if (prefersReducedMotion()) {
        paint(1);
        return;
      }

      paint(0);
      const st = ScrollTrigger.create({
        trigger: root.querySelector(".ov-statement__text"),
        start: "top 78%",
        end: "bottom 42%",
        onUpdate: (self) => paint(self.progress),
        onRefresh: (self) => paint(self.progress),
      });
      return () => st.kill();
    },
    { scope: rootRef, dependencies: [locale, words.length], revertOnUpdate: true }
  );

  return (
    <section ref={rootRef} id="manifesto" className="ov-statement" aria-label={t.hero.statementLabel}>
      <p className="ov-statement__text">
        {words.map(({ w, hl }, i) => (
          <React.Fragment key={i}>
            <span className={`ov-word${hl ? " ov-word--hl" : ""}`}>{w}</span>
            {/* No space before a token that starts with punctuation ("Engine" + ":"). */}
            {words[i + 1] && /^[:;,.!?،؛]/.test(words[i + 1].w) ? null : " "}
          </React.Fragment>
        ))}
      </p>
      <p className="ov-statement__sub">
        {t.heroPanel.sublineMain} <em>{t.heroPanel.sublineMuted}</em>
      </p>
    </section>
  );
};

export default Manifesto;
