import React from "react";
import { useTranslation } from "@/i18n/useTranslation";

/** Minimal closing footer: legal line between two amber light beams + giant wordmark sinking off the edge. */
const Footer: React.FC = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="ft" style={{ paddingInline: "var(--gutter)" }}>
      <div className="ft__bottom">
        <span className="ft-beam ft-beam--l" aria-hidden />
        <p className="ft__legal">
          <span>©{year}</span>
          <span>{t.hero.name}</span>
          <span>{t.hero.role}</span>
        </p>
        <span className="ft-beam ft-beam--r" aria-hidden />
      </div>

      <p className="ft__wordmark" aria-hidden>
        {t.hero.name}
      </p>
      <p className="ft-sr">
        © {year} {t.hero.name}. {t.footer.rights}
      </p>
    </footer>
  );
};

export default Footer;
