# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, all evaluating Wahaj Ali before reaching out:

- **Business clients**: founders and owners of agencies, startups and growing businesses who need someone to build the systems that win and convert clients (funnels, CRMs, AI agents, ops dashboards). They are judging whether he can deliver production work for their business.
- **Marketplace buyers**: clients arriving from his Upwork or Fiverr profile who want to see real work and depth before hiring.
- **Recruiters and hiring managers**: people filling full-time or contract engineering roles, scanning experience, stack and seniority.

## Product Purpose

A single-page personal portfolio that turns a visitor's evaluation into a conversation. Success is a booked call (Calendly); the contact form, email, résumé download and Upwork profile are secondary paths.

## Positioning

"AI Growth Partner for Businesses": one full-stack and AI engineer who builds a custom AI Growth Engine end to end, covering client acquisition (multi-step funnels), daily-ops automation (AI agents for calls, SMS and email; webhook pipelines; dashboards) and conversion (custom CRMs, abandonment recovery, funnel analytics). The claim is the whole system built and shipped to production by one person, not a single piece of it.

## Operating Context

- Visitors usually arrive from a link: an Upwork/Fiverr profile, LinkedIn, a résumé or a direct referral. They often compare him with other freelancers or candidates in the same sitting.
- Available for freelance, full-time and contract work; works in PST (US West Coast hours); states a typical reply within 24 hours.
- Contact runs through Calendly (`NEXT_PUBLIC_CALENDLY_URL`), a Formspree contact form, and email (wahaj.ali96@yahoo.com).

## Capabilities and Constraints

- Existing Next.js 14 (pages router) site with TypeScript, Tailwind CSS 3 and GSAP; deployed on Vercel.
- Four languages: English, Spanish, Urdu and Arabic. Urdu and Arabic are right-to-left, so every layout and string must work in RTL and in longer translations.
- Single-page app with a fixed navbar; sections: hero, manifesto, trust panel, projects, about, experience, skills, contact, footer.
- Several professional projects are confidential (AI Growth Operating System, Cascade Stucco, Construction Drawing Annotation Platform) and have no public screenshots or links.

## Brand Commitments

- Name and title: "Wahaj Ali", "AI Growth Partner for Businesses"; the core concept is the "AI Growth Engine".
- The three-part model **acquire / automate / convert** is the organizing idea for what he builds.
- Existing dark theme with steel-blue and amber accents; keep the portfolio's colors (the user asked for this on every redesign).
- Voice: direct, business-outcome focused, first person.

## Evidence on Hand

- Confirmed stats: 4+ years experience, 30+ production apps, 5+ countries and clients, typical reply within 24 hours.
- Experience (`src/data/portfolioBase.ts`, `src/i18n/locales/*.ts`): Neuralogic (Project Lead; Full-Stack Engineer), SQA Agency, Seven Koncepts, Apex Games, and freelance work on Fiverr and Upwork (2022–2024).
- Projects with screenshots in `public/assets/projects/`: Cila AI (demo video), Fully Constructed, Instantly Insured and Instantly Scaled (live client sites), Homely, Every Penny, plus side-project mockups.
- Portrait photo `public/assets/bg-hero.webp`; résumé `public/assets/resume.pdf`.
- No testimonials, reviews, ratings, awards, press or client logos exist. Never invent them; the trust panel and hero use only the facts above.

## Product Principles

1. Lead with outcomes for the business (more clients, automated ops, more conversions), then show the engineering that delivers them.
2. Prove with real work: shipped projects, real employers and confirmed numbers only.
3. Every section should move a convinced visitor one step closer to booking a call.
4. Serve all three audiences without making any of them dig: clients see outcomes, recruiters find experience and stack quickly.
5. Respect every visitor: all four languages, RTL, reduced motion and keyboard use are first-class.

## Accessibility & Inclusion

Target WCAG 2.2 AA: text contrast of at least 4.5:1 (3:1 for large text), full keyboard operation with visible focus, `prefers-reduced-motion` honored for all animation, and correct right-to-left layout for Urdu and Arabic.
