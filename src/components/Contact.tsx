import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "@/i18n/useTranslation";
import { GithubIcon, LinkedinIcon, UpworkIcon } from "@/components/Icons";
import { CONTACT_EMAIL, FORMSPREE_ENDPOINT, SOCIAL_LINKS, getCalendlyUrl } from "@/lib/site";

type FormStatus = "idle" | "sending" | "success" | "error";

const socials = [
  { href: SOCIAL_LINKS.github, label: "GitHub", Icon: GithubIcon },
  { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: SOCIAL_LINKS.upwork, label: "Upwork", Icon: UpworkIcon },
];

const Sparkle: React.FC = () => (
  <svg viewBox="0 0 16 16" className="cta-pill__icon" aria-hidden fill="currentColor">
    <path d="M8 0c.5 3.9 1.7 5.6 6 6.4v1.2c-4.3.8-5.5 2.5-6 6.4h-.1C7.4 10.1 6.2 8.4 2 7.6V6.4C6.2 5.6 7.4 3.9 7.9 0Z" />
    <path d="M13.2 10.6c.2 1.6.7 2.3 2.4 2.6v.5c-1.7.3-2.2 1-2.4 2.6h-.1c-.2-1.6-.7-2.3-2.4-2.6v-.5c1.7-.3 2.2-1 2.4-2.6Z" />
  </svg>
);

const ArrowUpRight: React.FC = () => (
  <svg viewBox="0 0 12 12" className="cta-btn__arrow" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M3 9 9 3M4 3h5v5" />
  </svg>
);

/**
 * Closing CTA: headline + glossy amber call-to-action on the left, and the contact form
 * living inside a tilted, amber-lit "editor" panel on the right (it straightens while in use).
 */
const Contact: React.FC = () => {
  const { t } = useTranslation();
  const calendlyUrl = getCalendlyUrl();
  const sectionRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");

  /* CSS entrance sequence: add .is-in once the section scrolls into view. */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  type Field = "name" | "email" | "message";
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  const validate = (data: FormData) => {
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const next: Partial<Record<Field, string>> = {};
    if (!name) next.name = t.contact.errorName;
    if (!email) next.email = t.contact.errorEmail;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t.contact.errorEmailInvalid;
    if (!message) next.message = t.contact.errorMessage;
    return next;
  };

  /* Clear a field's error as soon as the visitor edits it. */
  const clearError = (field: Field) => () =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  const fieldProps = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `cta-err-${field}` : undefined,
    onInput: clearError(field),
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    const firstInvalid = (["name", "email", "message"] as Field[]).find((f) => found[f]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const primary = calendlyUrl
    ? { href: calendlyUrl, label: t.contact.bookCall, external: true }
    : { href: `mailto:${CONTACT_EMAIL}`, label: t.hero.getInTouch, external: false };

  return (
    <section ref={sectionRef} id="contact" className="cta section-pad">
      <div className="cta__glow" aria-hidden />

      <div className="cta__grid">
        <div className="cta__copy">
          <p className="cta-pill cta-in" style={{ "--d": "0s" } as React.CSSProperties}>
            <Sparkle />
            {t.contact.label}
          </p>

          <h2 className="cta__title">
            <span className="cta-rise">
              <span className="cta-in" style={{ "--d": "0.12s" } as React.CSSProperties}>
                {t.contact.titleTop}
              </span>
            </span>
            <span className="cta-rise">
              <span className="cta-in cta__title-accent" style={{ "--d": "0.22s" } as React.CSSProperties}>
                {t.contact.titleBottom}
              </span>
            </span>
          </h2>

          <p className="cta__lead cta-in" style={{ "--d": "0.36s" } as React.CSSProperties}>
            {t.contact.subtitle}
          </p>

          <div className="cta__actions cta-in" style={{ "--d": "0.46s" } as React.CSSProperties}>
            <a
              className="cta-btn"
              href={primary.href}
              {...(primary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {primary.label}
              <ArrowUpRight />
            </a>
            <a className="cta__mail" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>

          <ul className="cta__facts cta-in" style={{ "--d": "0.56s" } as React.CSSProperties}>
            <li>
              <span className="availability-badge__dot" aria-hidden />
              {t.contact.availability}
            </li>
            <li>{t.contact.timezone}</li>
            <li>{t.contact.responseTime}</li>
          </ul>

          <div className="cta__social cta-in" style={{ "--d": "0.64s" } as React.CSSProperties}>
            <p className="cta__social-label">{t.hero.socialLabel}</p>
            <ul className="cta-social">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <span className="cta-social__icon" aria-hidden>
                      <Icon size={15} />
                    </span>
                    {label}
                    <svg viewBox="0 0 12 12" className="cta-social__arrow" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                      <path d="M3 9 9 3M4 3h5v5" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cta__panel-wrap cta-in" style={{ "--d": "0.5s" } as React.CSSProperties}>
          <div className="cta-panel">
            <div className="cta-panel__bar">
              <span className="cta-panel__dots" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <span className="cta-panel__file">new-project.request</span>
            </div>

            <form onSubmit={handleSubmit} className="cta-form" noValidate>
              <div className="cta-form__row">
                <label className="cta-field">
                  <span className="cta-field__label">
                    <i>01</i>
                    {t.contact.name}
                  </span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    disabled={status === "sending"}
                    placeholder={t.contact.namePlaceholder}
                    {...fieldProps("name")}
                  />
                  {errors.name && (
                    <span id="cta-err-name" className="cta-field__error">
                      {errors.name}
                    </span>
                  )}
                </label>
                <label className="cta-field">
                  <span className="cta-field__label">
                    <i>02</i>
                    {t.contact.email}
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    disabled={status === "sending"}
                    placeholder={t.contact.emailPlaceholder}
                    {...fieldProps("email")}
                  />
                  {errors.email && (
                    <span id="cta-err-email" className="cta-field__error">
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>
              <label className="cta-field">
                <span className="cta-field__label">
                  <i>03</i>
                  {t.contact.message}
                </span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  disabled={status === "sending"}
                  placeholder={t.contact.messagePlaceholder}
                  {...fieldProps("message")}
                />
                {errors.message && (
                  <span id="cta-err-message" className="cta-field__error">
                    {errors.message}
                  </span>
                )}
              </label>

              <div className="cta-form__foot">
                <button type="submit" className="cta-btn cta-btn--send" disabled={status === "sending"}>
                  {status === "sending" ? t.contact.sending : t.contact.send}
                  <ArrowUpRight />
                </button>

                {status === "success" && (
                  <p className="cta-form__msg cta-form__msg--ok" role="status">
                    {t.contact.formSuccess}
                  </p>
                )}
                {status === "error" && (
                  <p className="cta-form__msg cta-form__msg--err" role="alert">
                    {t.contact.formError}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
