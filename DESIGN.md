---
name: Wahaj Ali — Portfolio
description: AI Growth Partner for Businesses; a dark, warm "night workshop" where real systems get built.
colors:
  workshop-black: "#08090b"
  graphite: "#101216"
  window-black: "#17191d"
  chalk: "#f4f5f7"
  smoke: "#888d96"
  steel-blue: "#7da3c0"
  lamp-amber: "#d4a574"
  ember-glass: "#1d1510"
  amber-panel-top: "#cfa577"
  amber-panel-base: "#4a3825"
  wordmark-brown: "#5a3418"
  signal-green: "#6ecf8e"
  error-rose: "#e07a7a"
typography:
  display:
    fontFamily: "Archivo, Montserrat, system-ui, sans-serif"
    fontSize: "clamp(4rem, 15vw, 15rem)"
    fontWeight: 200
    lineHeight: 0.9
    letterSpacing: "-0.06em"
  headline:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 2.6rem)"
    fontWeight: 300
    lineHeight: 1.18
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(22px, 2vw, 28px)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(0.95rem, 0.9rem + 0.25vw, 1.06rem)"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(0.78rem, 0.74rem + 0.18vw, 0.88rem)"
    fontWeight: 500
    letterSpacing: "0.18em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  none: "0px"
  sm: "8px"
  md: "12px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 0.8rem + 2.2vw, 3.5rem)"
  tile-gap: "14px"
  card-pad: "26px"
  section: "clamp(4.5rem, 10vw, 8rem)"
components:
  button-primary:
    backgroundColor: "{colors.steel-blue}"
    textColor: "{colors.workshop-black}"
    rounded: "{rounded.pill}"
    height: "36px"
    padding: "0 16px"
  button-primary-hover:
    backgroundColor: "{colors.chalk}"
  button-amber-glass:
    backgroundColor: "{colors.ember-glass}"
    textColor: "#fff7ec"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 26px"
  button-ghost:
    textColor: "{colors.chalk}"
    rounded: "{rounded.pill}"
    height: "36px"
    padding: "0 16px"
  chip:
    textColor: "{colors.smoke}"
    rounded: "{rounded.none}"
    padding: "4px 9px"
  input:
    backgroundColor: "rgba(255, 255, 255, 0.03)"
    textColor: "{colors.chalk}"
    rounded: "{rounded.sm}"
    padding: "11px 13px"
  terminal-window:
    backgroundColor: "{colors.window-black}"
    textColor: "#d9dbe0"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
  light-tile:
    backgroundColor: "{colors.chalk}"
    textColor: "#0d0f12"
    rounded: "{rounded.none}"
    padding: "26px"
---

# Design System: Wahaj Ali — Portfolio

## Overview

**Creative North Star: "The Night Workshop"**

A dark, warm studio after hours, where real systems get built. The room is near-black; light comes from a few amber work-lamps that fall on what matters: the call to action, the contact form, the proof of shipped work. Engineering is on display rather than hidden: terminal windows, config files, mono numbering and hairline rules show the craft behind the business outcomes.

Two accents divide the work. Steel blue is the workshop's tool color: indicators, primary pills, numbering, focus on structure. Amber is the lamp: warmth, emphasis and the few surfaces that are lit. Type is light and confident; large two-line headings pair a grey first line with a white second line, so every section opens the same way.

The workshop is never a generic "AI startup": no purple-to-blue gradients, no light theme, and never invented social proof. Every number, logo and project shown is real.

**Key Characteristics:**
- Near-black graphite surfaces with hairline white rules (9% and 5% opacity).
- Steel blue for structure, amber for light and emphasis; nothing else competes.
- Light-weight Montserrat headings in a grey-then-white two-line pattern; Archivo for wide display type; mono for code, numbers and metadata.
- Signature surfaces: amber gradient panels holding dark terminal or browser windows.
- Motion that rises and settles (ease-out), staggered so elements arrive slightly out of step, and fully disabled under reduced motion.

## Colors

A near-black workshop lit by two accents: steel blue for tools and structure, amber for warmth and emphasis.

### Primary
- **Steel Blue** (#7da3c0): primary pills and tab indicators, mono numbering, link and focus accents, the acquire pillar. Its dim tint (rgba(125, 163, 192, 0.16)) is the hover wash on dark chips.

### Secondary
- **Lamp Amber** (#d4a574): emphasis and light. Highlighted words in headings, the automate pillar, focus rings, the lit top edge of signature panels, social and CTA accents.
- **Amber Panel** (#cfa577 → #4a3825, vertical): the gradient panel behind terminal and browser windows in Experience and Projects.
- **Ember Glass** (#1d1510) and the CTA gradient (#2c241d → #7a5832): the glossy amber-glass button and pill backgrounds.
- **Wordmark Brown** (#5a3418, fading from #8a5a30): only the giant footer wordmark.

### Neutral
- **Workshop Black** (#08090b): page background.
- **Graphite** (#101216): alternate section background (About, Skills) and dark tiles.
- **Window Black** (#17191d): terminal and browser windows.
- **Chalk** (#f4f5f7): primary text, light bento tiles and the convert pillar.
- **Smoke** (#888d96): secondary text, labels and inactive tabs.
- **Hairline** (rgba(255, 255, 255, 0.09)) and **Soft Hairline** (rgba(255, 255, 255, 0.05)): borders and dividers.

### Status
- **Signal Green** (#6ecf8e): the availability dot only.
- **Error Rose** (#e07a7a): form error messages only.

### Named Rules
**The Two Lamps Rule.** Steel blue and amber are the only accents. Blue marks structure and action; amber marks emphasis and light. Never introduce a third hue, and never use purple or blue-to-purple gradients.

**The Lit Surface Rule.** Amber glow (colored shadows and lit top edges) is reserved for a few signature surfaces: the CTA button, the contact form panel and the proof cards. Ordinary cards and tiles get no glow.

## Typography

**Sans:** Montserrat (variable 100–900), with Noto Sans Arabic for Urdu and Arabic. Clean and geometric; used light for headings and regular for reading.
**Display:** Archivo (variable width axis) for the wide hero title, name plate and bar labels; Montserrat 200 for the giant footer wordmark.
**Mono:** the system monospace stack for terminals, numbering, metadata and URLs.

### Hierarchy
- **Display** (Archivo 640 at 104% width for the hero title; Montserrat 200, clamp(4rem, 15vw, 15rem), -0.06em for the footer wordmark): identity moments only.
- **Section headline** (300, clamp(2rem, 3.4vw, 2.6rem), line-height 1.18, -0.01em): every section's two-line heading; first line in Smoke, second in Chalk.
- **CTA headline** (400, clamp(2.6rem, 5vw, 4.4rem), 1.06): the closing contact section only.
- **Title** (400–500, 21–28px): card and project titles.
- **Body** (400, 14.5–17px, line-height 1.55–1.7): descriptions and bullets, capped around 34–52rem.
- **Label** (500, 11–12px, 0.12–0.18em tracking, uppercase): section labels and meta rows.
- **Mono** (11–12px): numbers (01, 02…), terminal lines, tags and URLs.

### Named Rules
**The Grey-Then-White Rule.** Every section heading uses the shared two-line pattern: a small uppercase label, a grey first line and a white second line. Don't invent one-off heading styles.

## Layout

Single page with a fixed 58px navbar (hidden over the hero). Sections use a fluid gutter (clamp(1.25rem, 0.8rem + 2.2vw, 3.5rem)) and generous vertical padding (clamp(4.5rem, 10vw, 8rem)); content is capped near 80rem. The hero is drawn on a 1440px artboard unit (min(100vw / 1440, 1.333px)) and switches to a 390px phone unit below 760px.

Grids are asymmetric and editorial: two-column cards with a full-width feature card (Projects), three staggered bento columns with a 14px gap (Skills), a wide text column beside a narrower panel (Experience), and a sticky intro beside a numbered index (About).

Breakpoints in use: 560px, 640px, 768px, 900px and 1024px (desktop layouts start at 1024px). The Experience stack pins only at 1024px wide and 560px tall or more.

## Elevation & Depth

Mostly flat, built from tonal layers (Workshop Black, Graphite, Window Black) and hairline borders. Depth is lifted only where it carries meaning.

**Shadow Vocabulary:**
- Window drop (`0 30px 60px -24px rgba(0, 0, 0, 0.65)`): terminal and browser windows sitting on amber panels.
- Lit edge (`0 -14px 44px -14px rgba(212, 165, 116, 0.6)` plus an amber top border): the contact form panel and proof cards.
- Amber halo (`0 12px 40px -10px rgba(212, 165, 116, 0.5)` with inset white and amber rims): the amber-glass CTA button.

**The Lit Surface Rule** (see Colors) governs all colored shadows.

## Shapes

- Square corners (0px) for tiles, chips, project cards and experience cards: the workshop's structural pieces.
- Gently rounded (8px) for windows and inputs; 12px for signature panels (form panel, proof cards).
- Fully round (999px) for every pill: buttons, tabs, tags, social buttons and the availability pill.
- 1px hairline borders everywhere; the lit amber top edge is the only colored border.

## Components

**Buttons.** Confident pills.
- *Primary:* Steel Blue fill, Workshop Black text, 36px tall, pill; hover lifts 1px and turns Chalk; arrow icon turns 45°.
- *Amber glass:* the CTA. Ember-to-amber gradient, cream text (#fff7ec), 52px tall, pill, white and amber inner rims plus an amber halo; hover brightens and lifts 1px.
- *Ghost:* transparent with a Hairline border; hover border turns Chalk.
- Focus: 2px Lamp Amber outline, 3px offset. Disabled: 60% opacity, progress cursor.

**Tabs.** Segmented pill with a sliding Steel Blue indicator; the active label turns Workshop Black; per-tab counts in mono superscript.

**Chips.** Square, 1px Hairline border, 12–12.5px, Smoke text. On dark, hover turns Chalk with a Steel Blue border; on light tiles, dark borders and text.

**Inputs.** 8px radius, faint white fill, Hairline border; focus turns the border Lamp Amber with a 3px amber ring. Labels are mono with an amber index number (01 Name).

**Cards and tiles.** Square, Hairline border. Light tiles (Chalk) and dark tiles (Workshop Black or Graphite) alternate in the Skills bento. Project and proof cards lift 4px on hover.

**Signature: Amber panel + window.** A vertical amber gradient panel holding a dark window with three dots and a mono title bar: a screenshot (Projects) or a key/value `config` listing (Experience, private projects).

**Signature: Stacking experience cards.** Whole cards pin under the previous card's title strip; all pinned cards share one bottom line and release together.

**Navigation.** Fixed translucent bar (rgba(8, 9, 11, 0.68) with 14px blur) with uppercase label links; the active section turns Lamp Amber. The hero carries its own segmented nav pill.

## Do's and Don'ts

### Do:
- **Do** keep the page dark: Workshop Black (#08090b) and Graphite (#101216) backgrounds.
- **Do** use only Steel Blue (#7da3c0) and Lamp Amber (#d4a574) as accents.
- **Do** open every section with the shared two-line heading (grey first line, white second line).
- **Do** reserve amber glow for the CTA button, contact panel and proof cards.
- **Do** show engineering through mono numbering, terminal and config windows, and hairline rules.
- **Do** honor `prefers-reduced-motion` and keep every layout working right-to-left.

### Don't:
- **Don't** use purple, blue-to-purple or other "AI startup" gradients.
- **Don't** add a light or white theme.
- **Don't** invent testimonials, reviews, ratings, awards or client logos; show only real work and confirmed numbers.
- **Don't** put colored glow on ordinary cards or tiles.
- **Don't** add a third accent color.
