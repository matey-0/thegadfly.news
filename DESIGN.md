---
name: The Gadfly
description: Satirical school newspaper at LHSS — a compact editorial broadsheet in gadfly-green and warm cream.
colors:
  gadfly-green: "#09461d"
  green-hover: "#0a5523"
  dark-green: "#0b130c"
  off-white: "#fffdf4"
  mint-green: "#e1e7e3"
  ink: "#2b2b26"
  ink-soft: "#55554e"
  ink-faint: "#74746b"
  line: "#cfcdc2"
  sage: "#5d8a6b"
  sitemap-grey: "#768079"
  accent-red: "#9e2b25"
  accent-red-dark: "#7c211c"
  accent-red-tint: "#fdf4f3"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.8rem, 5vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.75rem, 4vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.25
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.15rem, 2.5vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Cormorant Infant, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  sm: "4px"
  md: "4px"
spacing:
  gutter: "clamp(1rem, 2.5vw, 1.75rem)"
  section-pad-block: "clamp(1rem, 1.5vw + 0.5rem, 1.75rem)"
  container-max: "68rem"
  document-max: "52rem"
  measure: "68ch"
  tap-target: "2.25rem"
  logo-height: "clamp(2.75rem, 3.7vw, 3.4rem)"
  author-gap: "clamp(0.625rem, 1.75vw, 1.125rem)"
  author-image-size: "clamp(5.5rem, 14vw, 7rem)"
  hero-image-size: "clamp(5rem, 16vw, 7.5rem)"
  mascot-size: "5rem"
  c-panel-w: "18rem"
components:
  button-primary:
    backgroundColor: "{colors.gadfly-green}"
    textColor: "{colors.off-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 1.1rem"
  button-primary-hover:
    backgroundColor: "{colors.green-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.gadfly-green}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 1.1rem"
  button-secondary-hover:
    backgroundColor: "{colors.mint-green}"
  header-cta:
    backgroundColor: "{colors.off-white}"
    textColor: "{colors.gadfly-green}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 1.1rem"
  header-cta-hover:
    backgroundColor: "{colors.mint-green}"
  footer-jump:
    backgroundColor: "{colors.off-white}"
    textColor: "{colors.dark-green}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 1rem"
  consent-submit:
    backgroundColor: "{colors.accent-red}"
    textColor: "{colors.off-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 1.75rem"
  consent-submit-hover:
    backgroundColor: "{colors.accent-red-dark}"
  input:
    backgroundColor: "{colors.off-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.75rem"
---
<!-- Documentation, polish pass (extras, comics, and footer), and reading-width revision done by DeepSeek V4.1 Flash 1214 Free. Anti-UI, line-free, asymmetric layout, procedural arrows, swirling FAQ, and colophon footer revisions documented by Gemini Neon. -->

# Design System: The Gadfly

## Overview

**Creative North Star: "The Unruly Print-Room Broadsheet (Anti-UI)"**

The Gadfly's site reads like a student-run satirical broadsheet set in green ink on warm cream stock—deliberately embracing playful **"anti-UI"** over polite corporate polish. A deep gadfly-green masthead and asymmetric dark-green colophon footer frame a cream reading sheet (`#fffdf4`), Cormorant serifs carry every heading, label, and line of body copy, and **whitespace, asymmetry, and offset layouts** guide the eye instead of grey divider lines or rigid grids. Pure white (`#fff`) is avoided wherever possible so nothing feels like chalky white-on-cream.

Desktop is the primary target and stays compact—small controls, slim gutters, and full-width editorial prose—while narrow screens and coarse pointers loosen gutters, tap targets, and the wordmark height back up to thumb-friendly sizes. Instead of static templates, the site is packed with mischievous, tactile interactions: an unpausable swirling FAQ oval with a counter-clockwise spinning mascot in the center, procedurally generated solid-ink history arrows that loop smoothly and land squarely at box edges (rerolling when "Our History" is clicked), a skittish clickable mascot, loose-letterpress headings, a footer Jump To Top button that dodges desktop hover twice, pokeable author portraits, a stubborn shaking "Coming Soon" card, and the extras bug-swatting minigame.

Confirmed rejections: decorative grey divider lines (`border-top`/`border-bottom` stripes, orbit tracks, footer rules), pure white (`#fff`) backgrounds/mats on cream, rigid uniform grids, generic 3-column or sitemap footers, saturated secondary colour, pill buttons, glass or blur decoration, heavy ambient shadows, decorative icons, and departing from the Cormorant pair. The one deliberate exception to the green-only colour rule is the consent form, which uses a restrained Gadfly red for selected options and the submit button.

**Key Characteristics:**
- Deep gadfly-green chrome (`#09461d`) over warm off-white paper (`#fffdf4`), with mint-green (`#e1e7e3`) as the secondary surface tint; pure `#fff` is avoided.
- Cormorant Garamond for display, headings, and UI labels; Cormorant Infant for body copy and form controls; both self-hosted, with no sans-serif or monospace voice.
- Zero decorative grey divider lines anywhere; spacing, offset rhythm, and surface shifts organize content, with subtle green-ink outlines reserved for functional boundaries (archive issue cards, form inputs, hover cues).
- Deliberate asymmetry and playful anti-UI motion: unpausable desktop FAQ oval + counter-clockwise central mascot, staggered history boxes with thick solid procedural arrows (`js/history-arrows.js`), desk-scattered tilted issue cards, alternating left/right-aligned author rows, borderless staggered group photos, and site-wide playful triggers (`js/play.js`).
- Compact desktop-first density; touch and narrow screens restore 2.75rem tap targets, wider gutters, and a larger wordmark through token overrides in `@media (max-width: 767px), (pointer: coarse)`.
- 4px corner radius everywhere, with full circles reserved for 48px lightbox controls (44px at ≤600px).
- Human-written copy and real assets only: agents never write user-facing text, generate or edit images, or touch PDFs.

## Colors

A two-tone newsprint palette—gadfly-green ink, warm off-white stock, and quiet ink greys—with one consent-form-only red accent.

### Primary
- **Gadfly Green** (#09461d, `--gadfly-green`): The brand colour. Masthead and header background, primary button background, headings, body links, focus outlines, the document-page h1 underline, the timeline rule, and active borders. Never use a non-green hue outside the consent form.
- **Green Hover** (#0a5523, `--green-hover`): Hover state for primary buttons and body links.
- **Dark Green** (#0b130c, `--dark-green`): Footer background, the html backdrop behind the page, and the deep ink token on the extras page for hover text and shadows.

### Secondary
- **Mint Green** (#e1e7e3, `--mint-green`): Secondary surface tint. Newsletter band above the footer, secondary button hover, placeholder background while comics and author photos load, footer text, and the mobile nav link hover. The footer's "Jump To Top" text also uses this tone against dark green.
- **Sage** (#5d8a6b, `--c-sage`, comics page only): Hover/focus border on comic panels and hover border on lightbox controls. It is a local `.comics` shade, not a global colour.

### Tertiary
- **Gadfly Red** (#9e2b25, `--accent-red`): Consent form only. Selected circle-option border and radio marker, and the submit-button background.
- **Gadfly Red Dark** (#7c211c, `--accent-red-dark`): Hover and active state of the consent submit button.
- **Gadfly Red Tint** (#fdf4f3, `--accent-red-tint`): Background of a checked consent circle option.

### Neutral
- **Off-White / Paper** (#fffdf4, `--off-white`): Main reading surface, document pages, article backgrounds, issue-card surfaces, input backgrounds, and primary text on green chrome (header links, nav links, primary buttons).
- **Ink** (#2b2b26, `--ink`): Body text on paper, input text, form labels in consent fields, and article h3 text.
- **Ink Soft** (#55554e, `--ink-soft`): Secondary text: intro tagline, comic captions and dates, author roles, issue dates, FAQ/timeline body copy, document meta lines, form apologies, and empty states.
- **Ink Faint** (#74746b, `--ink-faint`): Input placeholders, unchecked circle-option markers, and coming-soon issue dates. Darkened from #77776e so placeholder and date text clears 4.5:1 on off-white.
- **Line** (#cfcdc2, `--line`): 1px hairlines between author cards and FAQ items; 1.5px borders on inputs and circle options; thumbnail dividers.
- **Sitemap Grey** (#768079): Footer sitemap links and dot separators. Deliberately dimmer than mint-green so the full page index recedes into the dark-green footer while still clearing 4.5:1 on #0b130c; hover restores off-white. It is hard-coded locally in the footer sitemap rules.

Comics scopes a single quiet hairline on paper: `rgba(11, 19, 12, 0.14)` (`--c-line`) for the sticky jump-nav edge, lightbox image edge, and lightbox control borders. Issue heads and comic panels carry no rule at rest; sage appears only as the panel border on hover/focus.

### Named Rules
**The Green-Ink Rule.** Colour is gadfly-green and neutrals first; other greens (mint #e1e7e3, sage #5d8a6b, dark-green #0b130c) may join it. The only non-green accent is Gadfly red (#9e2b25, #7c211c, #fdf4f3), quarantined to the consent form.

**The Cream Sheet & No-Pure-White Rule.** Main reading content sits on warm off-white cream stock (#fffdf4) framed by gadfly-green header chrome and a dark-green colophon footer. Avoid pure white (`#fff`) wherever possible so panels, mats, and cards never clash as chalky white-on-cream. No gradients, glass, or coloured panels on the reading surface.

**The No-Grey-Lines Rule.** Decorative grey divider lines are banned across the site—no hero hairlines, no FAQ orbit tracks or row dividers, no author/extras/newsletter/footer divider stripes, and no sticky-nav bottom lines. Layout, spacing, and surface shifts guide the eye on their own; functional outlines (archive issue cards, form inputs) use subtle gadfly-green ink tints (`rgba(9, 70, 29, 0.26–0.3)`). Footer external links stay off-white/mint as a documented readability exception to the green-external-link rule.

Text selection uses mint-green with dark-green text so the highlight stays visible on both the cream sheet and green chrome; scrollbars pair gadfly-green with off-white, and form carets stay gadfly-green.

## Typography

**Display / Body Fonts:** Cormorant Garamond (`--font-display`, fallback Georgia, serif) for headings, navigation, buttons, and labels; Cormorant Infant (`--font-body`, fallback Georgia, serif) for body copy and form controls. Both are self-hosted woff2 assets in `assets/fonts/`; Cormorant Garamond loads 400, 600, 600 italic, and 700, Cormorant Infant loads 400, 400 italic, 600, and 700. The pair reads like a traditional newspaper masthead: high-contrast old-style serifs, with italics carrying asides and metadata. There is no sans-serif or monospace face in the system.

### Hierarchy
- **Display** (Cormorant Garamond 700, `clamp(1.8rem, 5vw, 2.8rem)` on comics / `clamp(2rem, 6.5vw, 3.75rem)` on extras, line-height 1.05, letter-spacing 0.01em): Page hero titles on the Comics and Extras pages; the 404 page code uses `clamp(4rem, 20vw, 6rem)`, line-height 1.
- **Headline** (Cormorant Garamond 600, `clamp(1.75rem, 4vw, 2.25rem)` homepage hero; `clamp(1.5rem, 3.5vw, 2rem)` document h1; line-height 1.25): Page titles. Document h1 is centred with a 2px gadfly-green bottom border and 0.75rem bottom padding.
- **Title / Section Heading** (Cormorant Garamond 600, `clamp(1.15rem, 2.5vw, 1.5rem)`, line-height 1.25; h3 1.15rem in ink): Homepage sections, document sections, timeline entries, and FAQ questions; issue-card h2 is 1.05rem and comic issue h2 is `clamp(1.3rem, 3.5vw, 1.7rem)` at weight 700.
- **Body** (Cormorant Infant 400, 1rem, line-height 1.6; document pages 1.65; measure `--measure: 68ch` for the hero intro): Article and page copy, lists, and paragraphs, primarily in ink (#2b2b26); intro tagline is italic, `clamp(1rem, 2vw, 1.125rem)`, in ink-soft and centered. Headings use `text-wrap: balance`; paragraphs, list items, and blockquotes use `text-wrap: pretty` to avoid lonely last-line stragglers.
- **Label / UI** (Cormorant Garamond 600, 0.95rem, line-height 1.2): Buttons, inline nav links at ≥1024px, and form-adjacent controls. Mobile nav links are `clamp(1.1rem, 3vw, 1.3rem)`. Footer Jump To Top is 0.8rem with 0.04em tracking; footer contact links are 0.85rem; footer sitemap is 0.78rem with 0.02em tracking; footer body is 0.85rem.
- **Caption / Meta** (Cormorant Infant 400 italic, 0.85rem–0.95rem, ink-soft): Dates, author roles, comic captions (`0.95rem`, line-height 1.4), comic lightbox captions (max 60ch), form apologies, blockquotes, empty states, and footnote text (`0.9rem`, opacity 0.75). The comic lightbox counter is 0.85rem with 0.12em tracking and tabular numerals.
- **Form controls** (Cormorant Infant, `max(1rem, 16px)`): Inputs, textareas, selects, and buttons inherit the body face; the 16px floor stops iOS Safari zooming focused fields. The consent signature field uses `'Brush Script MT', 'Segoe Script', cursive` at 1.3rem.

### Named Rules
**The Two-Cormorant Rule.** Only Cormorant Garamond (display, headings, nav, buttons) and Cormorant Infant (body, forms) are used. Never add a sans-serif or monospace face, and never replace the self-hosted fonts.

**The Italic Aside Rule.** Italics mark the secondary voice—intro tagline, dates, roles, captions, meta lines, empty states, form apologies—usually in Cormorant Infant at ink-soft, while display italics are reserved for the coming-soon placeholder.

**The Compact Display Rule.** Display sizes stay modest on reading pages (hero ≈2.25rem, section headings ≈1.15–1.5rem). Larger display type appears only on the dedicated Comics and Extras heroes and the 404 code.

## Layout

Desktop is the primary target and the stylesheet is compact by default; small screens and coarse pointers are the accommodation. Main sections use `.content-section` at max-width `--container-max` (68rem) centred with `--section-pad` (`--section-pad-block` `clamp(1rem, 1.5vw + 0.5rem, 1.75rem)` and `--gutter` `clamp(1rem, 2.5vw, 1.75rem)`), so body copy fills the reading sheet rather than sitting in a narrow column. Document pages narrow to `--document-max` (52rem) with `--gutter` inline padding; comics issues reach 75rem; extras sections reach 68.75rem; the group-pictures grid centres at 60rem; the consent form caps at 50rem, the contact form at 37.5rem, and the newsletter form at 31.25rem. The homepage measure is `--measure: 68ch` for the centred intro tagline.

Spacing follows a 0.25rem base rhythm: 0.35rem–0.5rem inside controls, 0.75rem–1.25rem between repeated items (timeline and FAQ items 1.25rem, issue grid gap `clamp(0.75rem, 1.5vw, 1.25rem)`, comic grid gap `clamp(1.25rem, 3vw, 1.75rem) clamp(1rem, 3vw, 1.5rem)`), and section separation through block padding rather than rules. Images always keep `width` and `height` attributes.

Breakpoints and density switches:
- `@media (min-width: 768px)`: header areas become `"logo cta burger"` with gap `0.75rem 1.5rem`; header CTA goes auto-width and right-aligned; issue grid minimum rises from 9rem to 12rem.
- `@media (min-width: 1024px) and (pointer: fine)`: inline nav replaces the burger. Header areas become `"logo nav cta"` with `1.5rem` gap; burger hidden; nav becomes a static transparent row with 0.95rem links, 0.45rem 0.75rem padding, and 4px radius; hover background `rgba(255, 255, 255, 0.08)`. Keep this query in sync with the `matchMedia` check in `js/main.js`.
- `@media (max-width: 767px), (pointer: coarse)`: token overrides restore `--tap-target: 2.75rem`, `--gutter: clamp(1.25rem, 4vw, 1.75rem)`, `--section-pad-block: 1.5rem`, and `--logo-height: clamp(3rem, 13vw, 3.75rem)`; the footer stacks centred and drops its sitemap dot separators.
- `@media (max-width: 600px)`: author cards become one centered column; comics lightbox image caps at 60vh/60dvh, its controls shrink to 44px and the close button tucks closer to the corner; group-picture lightbox title/metadata unaffected.
- `@media (max-width: 480px)`: contact and consent submit buttons go full width; comics sets `--c-panel-w: 100%`.
- Comics-only `@media (min-width: 64rem)`: the first comic panel of an ordinary (non-lead) issue widens to 22rem. The comics jump-nav stays one nowrap line at every width; at ≤767px it aligns to the start and scrolls horizontally with hidden scrollbars, auto-centring the active issue chip.
- Safe-area insets (`env(safe-area-inset-*)`) pad the header, footer, newsletter band, and lightboxes.

### Named Rules
**The Compact-by-Default Rule.** Desktop is tight by default; touch and narrow screens get roomier values only through the `@media (max-width: 767px), (pointer: coarse)` token override and the min-width blocks in §14 of `css/style.css`. Don't invent new breakpoints; let `clamp()` cover the in-between.

**The Token-Knob Rule.** Density lives in the `:root` tokens (`--container-max`, `--document-max`, `--gutter`, `--section-pad-block`, `--tap-target`, `--logo-height`, `--author-gap`, `--author-image-size`, `--hero-image-size`, `--mascot-size`) and `--c-panel-w` for comic size. Change tokens, not one-off `clamp()` values scattered through components.

**The Wordmark Nudge Rule.** The header wordmark image carries `transform: translateY(0.3rem)` because its ink sits high in the viewBox. Keep the optical nudge; do not compensate with header padding.

## Elevation & Depth

The system is flat and tonal. Hierarchy comes from the green chrome framing the off-white reading sheet, the mint newsletter band, hairline borders, and whitespace—not from cards floating on shadows. There are no ambient shadows on cards, inputs, sections, or the sticky comics nav.

**Shadow Vocabulary**
- `filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.45))` — header wordmark image.
- `filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4))` — mobile burger icon image.
- `box-shadow: 0 12px 28px rgba(11, 19, 12, 0.18)` — comic panel hover lift (`transform: translateY(-3px)`), applied only on hover-capable pointers under `@media (hover: hover) and (prefers-reduced-motion: no-preference)`.
- `filter: drop-shadow(0 4px 5px rgba(11, 19, 12, 0.3))` — extras bug minigame.
- `box-shadow: 0 4px 10px rgba(11, 19, 12, 0.25)` — extras swatter head.

Layering: sticky comics nav `z-index: 50`; extras swatter `999`; mobile nav dropdown `1000`; comics and group-picture lightboxes `2000`; extras bugs sit at `z-index: 2–3` over the paper.

### Named Rules
**The Flat Reading Surface Rule.** No shadow, blur, or gradient on reading surfaces; shadows appear only on wordmark/burger icon drops, the comic panel hover lift, and the extras bug/swatter play area.

## Shapes

Corners are almost uniformly 4px: `--radius-sm` and `--radius-md` are both 4px, applied to buttons, inputs, cards, comic panels, photos, circle options, and issue cards. Full circles are reserved for lightbox controls (48px diameter, 44px at ≤600px). There are no pill buttons, no large rounded panels, and no nested cards.

Borders and rules do the grouping: 1px solid `--line` hairlines between author cards and FAQ items; 1.5px borders on inputs and circle options; 1px thumbnail dividers; 2px gadfly-green underline under document h1s; 3px gadfly-green left border on timeline items and 3px `--line` left border on blockquotes. The coming-soon placeholder uses the mint-green field with a 1px line divider.

Comics is the deliberate exception: issue heads carry no rule and panels are borderless at rest (a sage hairline appears on hover/focus); the only permanent lines are the 1px `rgba(11, 19, 12, 0.14)` hairline under the sticky jump-nav, the 1px hairline around the lightbox image, and the 1px circles of the lightbox controls.

Comic panels are never cropped: each panel shares a width (`--c-panel-w`, 18rem) with height following the artwork, wrapped in a white mat (`background: #fff; padding: 8px 8px 10px; border: 1px solid transparent; border-radius: 4px`) whose border turns sage on hover/focus. The lead issue's panels are `min(100%, 30rem)`; the first panel of ordinary issues widens to 22rem at ≥64rem; panels go full width at ≤480px. Square author photos (`aspect-ratio: 1`, `object-fit: cover`) and 8.5/11 issue thumbnails are the only cover-cropped media. Group photos and inline images use height auto with 4px radius.

### Named Rules
**The 4px and Circles Rule.** Every rounded corner is 4px unless the element is a circular lightbox control (48px, or 44px on small screens). No intermediate radii, no pills.

**The No-Crop Comics Rule.** Comic art is never cropped or forced into a fixed aspect ratio; panels share a width and the height follows the artwork. Author portraits and issue covers are the only media allowed to cover-crop.

## Components

### Buttons
Small, letterpress-like controls set in Cormorant Garamond 600: primary green, inverted cream header CTA, outline secondary, and a red consent-only submit.

Shared button selector group (`.button`, `.cta-button`, `.submit-btn`, `.newsletter-signup button`, `.embeddable-buttondown-form button`, `.contact-form button`): `display: inline-flex; align-items: center; justify-content: center; min-height: var(--tap-target); padding: 0.45rem 1.1rem; background-color: var(--gadfly-green); color: var(--off-white); border: none; border-radius: var(--radius-sm); font-family: var(--font-display); font-weight: 600; font-size: 0.95rem; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background-color var(--transition), color var(--transition)`. Hover is `background-color: var(--green-hover)` (#0a5523). There are no dedicated disabled or loading styles in the stylesheet.

- `.button.secondary`: transparent background, gadfly-green text, `1.5px solid var(--gadfly-green)` border; hover returns mint-green background with green text.
- `.cta-button`: header variant. Off-white background, gadfly-green text, `white-space: nowrap`; full width in the mobile header, auto width and right-aligned from 768px; hover background mint-green.
- `.submit-btn`: consent form only. Background accent-red (#9e2b25), `padding: 0.6rem 1.75rem`, `margin-top: 1.25rem`; hover and active background accent-red-dark (#7c211c). Below 480px it goes full width. `.contact-form button` aligns `flex-start` and also goes full width below 480px.
- Footer Jump To Top is a deliberately compact ghost button, not the full-size `.button`—see Footer.

Focus: global `:focus-visible` is `outline: 2px solid var(--gadfly-green); outline-offset: 2px`; inside `header` and `footer` the outline colour becomes `--off-white`. Because the consent radios are visually hidden, `.circle-option:has(input:focus-visible)` carries that same green outline on the visible option card.

### Header and Navigation
A gadfly-green masthead bar with an oversized cream wordmark, an inverted issue CTA, and a collapsible nav on touch or narrow screens.

Header: `display: grid`, mobile areas `"logo burger" / "cta cta"`, `gap: 0.75rem 1rem`, `padding: calc(0.5rem + env(safe-area-inset-top, 0px)) max(var(--gutter), env(safe-area-inset-right, 0px)) 0.5rem max(var(--gutter), env(safe-area-inset-left, 0px))`, background gadfly-green, text off-white. Wordmark image height `--logo-height` (`clamp(2.75rem, 3.7vw, 3.4rem)`), width auto, left-centre object fit, `filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.45))`, `transform: translateY(0.3rem)`.

Hamburger button: transparent, no border, 4px radius, `min-width`/`min-height: var(--tap-target)`, padding 0.5rem, off-white; icon is the cream burger SVG at `clamp(2rem, 6vw, 2.5rem)` with `drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4))`. Hidden at ≥1024px with fine pointer.

Mobile nav: absolutely positioned beneath the header, full width, z-index 1000, gadfly-green background, centered; collapses from `grid-template-rows: 0fr` to `1fr` over 0.25s ease with opacity and delayed visibility; `.active` class toggled by `js/main.js` along with `aria-expanded`; closes on link click, outside click, Escape, and when the desktop media query matches. Links are flex-centered, `min-height: var(--tap-target)`, padding 0.75rem 0, off-white, Cormorant Garamond 600 `clamp(1.1rem, 3vw, 1.3rem)`, hover mint-green.

Desktop inline nav (≥1024px and `pointer: fine`): static, transparent, block display; list row centered with `gap: 0.25rem`; links 0.95rem, `padding: 0.45rem 0.75rem`, 4px radius; hover background `rgba(255, 255, 255, 0.08)`. Header grid becomes `"logo nav cta"` with `1.5rem` gap; CTA right-aligned auto width.

### Footer
An asymmetric dark-green editorial colophon in `#0b130c` with no sitemap and no grey divider lines.

`footer`: dark-green (`#0b130c`), padding `clamp(1.75rem, 4.5vw, 2.85rem) var(--gutter) calc(clamp(1.5rem, 3.5vw, 2.25rem) + env(safe-area-inset-bottom, 0px))`, `overflow-x: clip`. `.footer-colophon` caps at `--container-max` (68rem), flex-wrap with `align-items: flex-end; justify-content: space-between; gap: 1.75rem 2.5rem`. On the left, `.footer-contact` stacks oversized Cormorant Garamond links (`.footer-big-link`, `clamp(1.35rem, 3vw, 2.1rem)`): `@the.gadfly.news` in off-white 600 and `thegadfly.team@proton.me` indented right in italic mint-green 400, both tilting gently on hover. On the right, `.footer-aside` stacks the jaunty tilted inverted-cream `.footer-jump` button (`rotate(2deg)`, which dodges desktop mouse hover twice via `--jump-dodge` in `js/play.js` before surrendering) above `.footer-stamp`, which pairs a clickable peeking `.footer-mascot` (`height: 2.8rem`, `rotate(-8deg)`) with italic `.footer-copy` (`© 2026 The Gadfly Team`). At `(max-width: 767px), (pointer: coarse)`, the colophon stacks left-aligned with `.footer-aside` running as a spaced bottom row.

### Issue Cards
Tilted print copies on cream stock with subtle green-ink outlines—never pure white-on-cream.

`.issues-grid`: `grid-template-columns: repeat(auto-fill, minmax(min(100%, 9rem), 1fr))` (12rem and `align-items: start` from 768px), `gap: clamp(0.75rem, 1.5vw, 1.25rem)`. At `≥768px`, cards carry staggered vertical margins (`0–1.1rem`) and desk-scatter angles (`±1.1°–1.6°`) that straighten (`rotate(0deg) translateY(-4px)`) with a soft lift shadow on hover. `.issue-card`: `background: var(--off-white)`, `1px solid rgba(9, 70, 29, 0.26)` border sharpening to `var(--gadfly-green)` on hover, 4px radius. `.issue-thumbnail`: 8.5/11 cover with mint-green loading background and `1px solid rgba(9, 70, 29, 0.16)` bottom rule; first four issues load eagerly. `.issue-card.coming-soon`: `cursor: pointer`, muted ink tones, and triggers a stubborn refusal shake (`.is-shaking`) when clicked via `js/play.js`.

### Document Pages
The legal and citation reading sheet: 52rem wide, centred, with a ruled title and generous line-height.

`.document-page`: width 100%, max-width `var(--document-max)` (52rem), `margin: clamp(0.75rem, 2vw, 1.5rem) auto`, `padding: clamp(1.25rem, 2.5vw, 2rem) var(--gutter)`, off-white background, `line-height: 1.65`. h1 `clamp(1.5rem, 3.5vw, 2rem)`, centered, `border-bottom: 2px solid var(--gadfly-green)`, padding-bottom 0.75rem, margin-bottom 0.5rem. The first paragraph has `margin-bottom: 2rem`. h2 `clamp(1.15rem, 2.5vw, 1.5rem)` with `margin: 1.5rem 0 0.75rem`, padding-bottom 0.35rem (`:first-of-type` margin-top 0). h3 1.15rem in ink, `margin: 1.25rem 0 0.5rem`. Paragraphs `margin-bottom: 1rem`; lists `margin-left: clamp(1.25rem, 4vw, 2rem)`, list items `margin-bottom: 0.75rem`, nested lists `margin-top: 0.5rem; margin-left: 1.5rem`. Blockquote `margin: 1.25rem 0`, `padding-left: clamp(0.75rem, 3vw, 1rem)`, `border-left: 3px solid var(--line)`, ink-soft. `.document-meta`: centered, ink-soft, italic, `margin-bottom: 2rem`. Last child keeps 1.75rem bottom margin. The legacy `.article-section` wrappers (used on consent/contact) share the same h2/h3/p/list scale and add `margin-bottom: 1.75rem` per section.

Body links inside `main` default to gadfly-green with green-hover on hover; `.text-link` and `.text-link.strong` (600) make the colour explicit; `.subtle-link` and its hover inherit colour and remove underline.

### Homepage Hero, Winding History, and Swirling FAQ
The anti-UI editorial front page: a lively mascot hero, full-width drop-cap lead, staggered history trail with procedural solid arrows, and an unpausable swirling FAQ oval.

`.hero-section`: text centered, off-white background, no bottom hairline rule; `.hero-mascot` is skittish on hover and performs buzz/loop antics on click (`js/play.js`); clicking the hero `<h1>` (or the 404 code) jostles individual letters like loose metal letterpress blocks, resetting every 4th click. `.about-lead`: spans the full container width with a classic Cormorant Garamond green drop cap (`::first-letter`).

`.history-trail`: staggered alternating left/right `.timeline-item` blocks with varied widths and horizontal offsets (`:nth-of-type`), **no little circles next to titles**, and **no grey lines**. `js/history-arrows.js` generates fresh random **thick solid** gadfly-green SVG arrows (`2.5–3.0px` desktop, `2.2–2.6px` mobile) on each load (and on clicking the "Our History" heading): smooth self-crossing loops, wide arcs, and rolling waves that roam open cream pockets, never clip into or under text boxes, enforce a generous minimum turning radius, target both sides and tops of boxes, and arrive squarely within `70°–110°` of the target box edge.

`.faq-list`: On mobile and tablet (`<1024px` or `pointer: coarse`), a stepped alternating left/right flow with varied widths and no grey divider lines. At `≥1024px` and `(pointer: fine)`, a compact, less-obvious **swirling horizontal oval** (`scaleX(1.62)` / inverse-`scaleX` transform math keeping text undistorted and upright) of left-aligned rectangular `.faq-item` cards with transparent backgrounds, uneven angles, slight radius wobble (`0.94×–1.06×`), and tiny tilts (`±1.1°–1.8°`). The oval rotates clockwise (`34s linear infinite`) and **never pauses** on hover/focus (hovered cards squirm `±3.5°`). A `.faq-mascot` sits dead-centre spinning **counter-clockwise** (`18s linear infinite`), hidden on mobile/touch.

### Author Cards
An alternating directory of people separated purely by whitespace, with no grey divider lines.

`.authors-grid`: grid with `gap: clamp(1.25rem, 3vw, 2rem)`. `.author-card`: grid `auto minmax(0, 1fr)` (flipping to `minmax(0, 1fr) auto` with `order: 2` portrait on even cards at `≥768px`), `gap: var(--author-gap)`, no top border. Even cards on `≥768px` right-align the entire `.author-info` column (name, role title, and full-width bio paragraph) beside the right-aligned portrait. `.author-image`: square `var(--author-image-size)`, borderless on mint loading placeholder, tilted `±0.8deg` on desktop (straightening on hover), and spins playfully when clicked (`js/play.js`). `.author-group-photo` sits borderless on cream stock (no white mat) with a subtle hover lift. At ≤600px cards stack centred in one column.

### Group Pictures and Lightbox
Borderless snapshots staggered on cream stock that open a paper lightbox to reveal the issue's team.

`.groupies-section`: max-width `var(--container-max)`, centered; `.groupies-grid`: 2-column responsive grid (`align-items: start` at `≥768px`, staggering even cards down `1.65rem` with `±0.55deg` tilt). `.groupies` images sit borderless on cream stock (no white mat or resting grey border), straightening and lifting on hover. `.g-lightbox` fades in smoothly (`@keyframes g-lb-in`) on `var(--off-white)` paper with borderless square author portraits and a 48px circular close button.

### Comics Archive
The funny pages: a paper-scoped page with a quiet sticky contents row of chips, rule-free issue heads, and white-matted panels whose height follows the artwork.

`.comics` local variables: paper off-white, text ink, green gadfly-green, sage #5d8a6b, mint mint-green, soft ink-soft, `--c-line: rgba(11, 19, 12, 0.14)`, radius tokens, `--c-transition`, `--c-ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, and `--c-panel-w: 18rem` as the single comic-size knob.

`.c-hero`: `padding: clamp(1.25rem, 4vw, 1.75rem) var(--gutter) 0.35rem`, centered; h1 Cormorant Garamond 700 `clamp(1.8rem, 5vw, 2.8rem)`, green, line-height 1.05, letter-spacing 0.01em; `.c-sub` max-width 45ch, centered, ink-soft, italic, `clamp(1rem, 2.5vw, 1.1rem)`.

`.c-nav`: sticky top 0, z-index 50, nowrap flex row centered, `gap: 0.15rem`, padding `0.4rem var(--gutter)`, `border-bottom: 1px solid var(--c-line)`, paper background. Links are quiet chips with no dot separators: inline-flex centered, `min-height: var(--tap-target)`, `padding: 0.3rem 0.7rem`, Cormorant Garamond 600 0.95rem green, 4px radius, background/color transition; hover on hover-capable pointers fills mint-green; the current issue (`aria-current="location"`, marked on the first link in markup and kept live by the `js/comics.js` scrollspy) fills gadfly-green with paper text; focus-visible gets a 2px gadfly-green outline at 2px offset (outlines are never removed). At ≤767px the row becomes horizontally scrollable (`overflow-x: auto`, hidden scrollbar, `scroll-padding-inline: var(--gutter)`), auto-centering the active chip. Nav clicks smooth-scroll with the sticky-nav height as offset (CSS `scroll-margin-top: 4rem` covers no-JS jumps) and update the URL hash with `replaceState`; reduced motion makes the jump instant.

`.c-issue`: max-width 75rem, centered, `padding: clamp(1.75rem, 4vw, 2.5rem) var(--gutter) 0`, `scroll-margin-top: 4rem`; `.c-issue-head` flex wrap baseline space-between, `gap: 0.25rem 1.5rem`, `margin-bottom: 1rem`, no border or rule; h2 Cormorant Garamond 700 `clamp(1.3rem, 3.5vw, 1.7rem)` green, line-height 1.1; `.c-date` ink-soft italic `clamp(0.95rem, 2.4vw, 1.1rem)`. `.c-grid`: flex wrap, align-start, centered, `gap: clamp(1.25rem, 3vw, 1.75rem) clamp(1rem, 3vw, 1.5rem)`.

`.c-panel`: figure, `width: min(100%, var(--c-panel-w))`, margin 0, white background, `border: 1px solid transparent`, 4px radius, `padding: 8px 8px 10px`, transition border-color/transform/box-shadow; `:focus-within` and hover on hover-capable pointers turn the border sage; under `@media (hover: hover) and (prefers-reduced-motion: no-preference)`, hover lifts `translateY(-3px)` with `box-shadow: 0 12px 28px rgba(11, 19, 12, 0.18)`. `.c-panel-link`: block, `cursor: zoom-in`, no underline, 4px radius; focus-visible `outline: 2px solid var(--c-green); outline-offset: 3px`. `.c-panel img`: block, width 100%, height auto (never cropped), 4px radius, mint-green loading background; no inner border. `.c-caption`: `margin: 0.65rem 0.15rem 0.05rem`, ink-soft, 0.95rem, line-height 1.4, centered; strong is Cormorant Garamond 600 green normal-style; `.c-caption-artist` block italic 0.88em. Lead issue panels are `min(100%, 30rem)` with 1.05rem captions; at ≥64rem the first panel of an ordinary issue widens to 22rem; at ≤480px `.comics` sets `--c-panel-w: 100%`. `.c-empty`: `padding: clamp(1.5rem, 6vw, 2.5rem) var(--gutter)`, ink-soft italic centered.

Comics lightbox `.c-lightbox`: fixed inset 0, z-index 2000, flex column centered, `gap: clamp(0.6rem, 2vw, 0.85rem)`, safe-area padding, paper background, overscroll contain. Hidden with `opacity: 0; visibility: hidden; pointer-events: none` plus `inert`/`aria-hidden="true"` in markup; `.open` fades in over 0.22s and restores visibility/pointer events (visibility is delayed to the end of the fade on close). Image (created on demand by `js/comics.js` between the close button and caption, so the closed dialog ships no src-less `<img>`): block, `width/height: auto`, `max-width: min(88vw, 900px)`, `max-height: 72vh/72dvh` (60vh/60dvh at ≤600px), `border: 1px solid var(--c-line)`, 4px radius, white background, scales from 0.985 to 1 on open with `--c-ease-out`. Caption: max 60ch, ink-soft italic centered, strong Cormorant Garamond green. Controls: `.c-lb-controls` flex row centered `gap: clamp(0.75rem, 3vw, 1.25rem)` sits below the caption with prev, `.c-lb-count`, next together (no corner-fixed arrows); `.c-lb-count` min-width 4.5rem, 0.85rem ink-soft, letter-spacing 0.12em, `font-variant-numeric: tabular-nums`, centered. `.c-lb-btn`: circular 48px × 48px (44px at ≤600px), `border: 1px solid var(--c-line)`, `border-radius: 50%`, transparent background, green `currentColor` authored stroke SVG icon (`.c-lb-icon` 1.25rem, stroke-width 1.75, round caps/joins); hover on hover-capable pointers turns border sage with mint-green background; active scales to 0.94; focus-visible adds a 2px gadfly-green outline at 2px offset with green border and mint background; reduced motion removes transitions and transforms. `.c-lb-close` is absolutely positioned top-right at `calc(1rem + env(safe-area-inset-*))` (`0.75rem` at ≤600px); prev/next are in-flow at every width. Behaviour in `js/comics.js`: body scroll lock, focus moves to the close button, focus returns to the opened panel on close, Escape closes, arrow keys step with wrap, Tab cycles close/prev/next inside the dialog, backdrop click closes, horizontal swipe steps (ignoring touches that start on a control), neighbouring comics are preloaded, and the lightbox toggles `.open` with `inert`/`aria-hidden`. Jump-nav behaviour in the same file handles smooth scrolling, hash updates, scrollspy, and mobile active-chip centering.

### Extras Page
A paper sheet whose calm manifesto list is interrupted by a playful bug-swatting minigame.

`.extras`: off-white paper background, ink text, gadfly-green accent, dark-green ink token, `min-height: 100vh/100svh`, `overflow: hidden`; `.x-hero` centered `padding: clamp(1.5rem, 6vw, 2.5rem) var(--gutter) clamp(1.25rem, 4vw, 2rem)`; `.x-glitch` Cormorant Garamond 700 `clamp(2rem, 6.5vw, 3.75rem)`, green, line-height 1.05, margin 0. `.x-section`: max-width 68.75rem, centered, `padding: clamp(1.25rem, 4vw, 1.75rem) var(--gutter)`. `.x-doc`: margin 0, `padding: clamp(0.9rem, 3vw, 1.1rem) 0`, `border-top: 1px solid rgba(11, 19, 12, 0.18)` (first child none); h2 Cormorant Garamond 600 `clamp(1.2rem, 3vw, 1.4rem)` green, `margin: 0 0 0.3rem` (document-block headings are h2 so the page runs h1 → h2 without skipping a level); p 1rem ink, margin 0; a green, 600, italic, no underline, transition color; hover dark-green plus underline.

Minigame: `.x-bug` absolute, z-index 3, `width: clamp(2.5rem, 8vw, 2.875rem)`, `cursor: grab`, `drop-shadow(0 4px 5px rgba(11, 19, 12, 0.3))`, looping `x-buzz 6s ease-in-out infinite`, opacity transition 0.3s ease; active cursor grabbing; dead/falling/smooshed/fading variants use transform transitions (fall 1.2s top + 1.1s transform cubic-bezier(0.34, 1.3, 0.64, 1), smoosh 0.38s cubic-bezier(0.34, 1.4, 0.64, 1)), erratic mode switches to `x-fast-buzz 0.5s ease-in-out infinite alternate` with 0.45s cubic-bezier(0.25, 1, 0.5, 1) position transitions. `.x-swatter` absolute 64×152px, z-index 999, transform-origin bottom center; head 64×78px, `border: 4px solid var(--x-green)`, `border-radius: 22px 22px 12px 12px`, layered repeating-linear-gradient mesh and radial tint, `box-shadow: 0 4px 10px rgba(11, 19, 12, 0.25)`; handle 9×70px dark gradient; hit animation `swat-hit 0.6s cubic-bezier(0.25, 1, 0.5, 1) forwards`, miss `swat-miss 0.7s ease-in-out forwards`; `.x-splat` absolute 64px, z-index 2, opacity 0.95 transitioning to 0.28 over 30s ease with 2s delay (a permanent stain); `.extras.shaking` runs `x-shake 0.18s linear`. `prefers-reduced-motion: reduce` disables buzz/shake animations and collapses swat/splat durations to 0.01ms.

### Forms, Inputs, and Newsletter
Off-white fields on paper with line borders, green labels, and a mint newsletter band above the footer.

Form controls: `input, textarea, select, button` inherit Cormorant Infant at `max(1rem, 16px)`; `input, textarea` have off-white background, ink text, and a gadfly-green caret; `::placeholder` is ink-faint (#74746b) at opacity 1 so it clears 4.5:1 on off-white. `.contact-form`: flex column, `gap: clamp(0.6rem, 1.5vw, 0.875rem)`, max-width 37.5rem; labels block, Cormorant Infant 600, gadfly-green, `margin-bottom: 0.35rem`; inputs/textarea/email width 100%, `padding: 0.5rem 0.75rem`, `border: 1.5px solid var(--line)`, 4px radius, transition border-color; inputs/selects `min-height: var(--tap-target)`; focus sets `border-color: var(--gadfly-green)` and keeps the global 2px green `:focus-visible` outline; submit aligns `flex-start`, full width at ≤480px. `.contact-method`: `margin-bottom: 2rem`; h3 margin-bottom 0.5rem; p margin 0.25rem 0; links green with no underline, hover underline. `.x-footnote`: centered, `padding: 0.5rem var(--gutter)`, opacity 0.75, 0.9rem italic.

`.newsletter-signup`: full width, margin 0, `padding: clamp(1rem, 3vw, 1.5rem) var(--gutter) calc(clamp(1rem, 3vw, 1.5rem) + env(safe-area-inset-bottom, 0px))`, mint-green background, `border-top: 1px solid var(--line)`, centered. Form row: flex wrap centered, `gap: 0.5rem`, max-width 31.25rem, margin auto; email input `flex: 1 1 14rem`, width auto, min-width 0, `min-height: var(--tap-target)`, border-color gadfly-green; button `flex: 0 0 auto` (shared primary button style).

### Consent Form
A long-form consent sheet with circle-able options, a signature field, and the only red accent in the site.

`.consent-form`: width 100%, max-width 50rem, `margin: 1.25rem auto`; `.field-group` `margin-bottom: 1.25rem`; labels and `.field-label` block, 600, `margin-bottom: 0.4rem`; text/email/date/select inputs width 100%, `min-height: var(--tap-target)`, `padding: 0.6rem 0.75rem`, line-height 1.5, `border: 1.5px solid var(--line)`, 4px radius, off-white background. `.name-fields`: grid `repeat(auto-fit, minmax(min(100%, 12rem), 1fr))`, `gap: clamp(1rem, 2.5vw, 1.5rem)`. `.signature-field`: cursive stack at 1.3rem. `.consent-prompt`: 1.1rem, margin-bottom 1rem. `.form-apology`: italic, 0.95rem, ink-soft, margin-bottom 1.5rem.

`.circle-options`: flex column, `gap: 0.75rem`, `margin: 1.25rem 0`. `.circle-option`: flex align-start, `gap: 0.75rem`, `min-height: var(--tap-target)`, `padding: 0.6rem 0.9rem`, `border: 1.5px solid var(--line)`, 4px radius, off-white background, cursor pointer, user-select none, transition border-color/background-color; hover border ink-faint and mint-green background; `:has(input:focus-visible)` draws a 2px gadfly-green outline with 2px offset on the option card. The native radio is visually hidden (absolute, opacity 0, 0×0). A pseudo-element marker sits before `.circle-label`: a hollow ring character (ink-faint, 1.3rem) becomes a filled dot in accent-red when checked; checked label turns 600; the option container matches via `:has(input:checked)` with accent-red border and accent-red-tint background. `.circle-note`: block, `margin-top: 0.2rem`, `margin-left: clamp(0.5rem, 3vw, 2.2rem)`, ink-soft, 0.9rem italic. `.media-type-options`: flex wrap, gap 0.75rem, margin-top 0.75rem; `.media-option` flex 0 0 auto, padding 0.6rem 1.25rem. `.submit-btn` is the red consent-only button described under Buttons. Do not touch the consent wording or hCaptcha markup.

### Error and Coming Soon Pages
Centred error sheets with mascot, oversized code, and button row.

`.error-page`: `padding-block: clamp(2rem, 5vw, 3rem)`; `.is-centered` centers text. h1 `clamp(2rem, 5vw, 2.75rem)`, margin-bottom 0.5rem; `.error-code` `clamp(4rem, 20vw, 6rem)`, line-height 1, margin-bottom 0; h2 `clamp(1.1rem, 2.5vw, 1.4rem)`; `.error-image` height `var(--mascot-size)` (5rem), width auto, centered, `margin: 0 auto 2rem`, `object-fit: contain`; `.error-lead` max-width 40rem, `margin: 2rem auto`, `clamp(1rem, 2vw, 1.1rem)`. `.button-row`: flex wrap, `gap: 0.75rem 1rem`, align center, `margin-top: clamp(1.25rem, 4vw, 2rem)`.

## Do's and Don'ts

### Do:
- **Do** embrace playful "anti-UI" and interactive personality (unpausable swirling FAQ oval with counter-clockwise central mascot, dodging desktop Jump To Top, skittish/clickable mascots, loose-letterpress headings, pokeable portraits, click-to-reroll history arrows, stubborn shaking Coming Soon card).
- **Do** keep body text in Cormorant Infant and headings, buttons, and navigation in Cormorant Garamond, using the self-hosted woff2 files with `Georgia, serif` fallback.
- **Do** use gadfly-green (#09461d) for headings, primary buttons, body links, focus outlines, procedural history arrows, and editorial accents; keep reading surfaces on warm off-white cream (`#fffdf4`) and avoid pure white (`#fff`) wherever possible.
- **Do** guide the eye with whitespace, asymmetric/offset layouts, and surface shifts rather than grey divider lines; reserve subtle green-ink outlines for functional boundaries (archive issue cards, form inputs).
- **Do** let editorial prose ("About The Gadfly", author bios) fill the full container width, and right-align the entire author column (name, role, bio) when an author's portrait is on the right (`≥768px`).
- **Do** keep desktop compact by editing the `:root` tokens (`--container-max` 68rem, `--document-max` 52rem, `--gutter`, `--section-pad-block`, `--tap-target` 2.25rem, `--logo-height`, `--author-gap`, image-size tokens) and `--c-panel-w` (18rem) for comics, not one-off clamps.
- **Do** restore roomier touch and narrow-screen values only in `@media (max-width: 767px), (pointer: coarse)` (2.75rem tap targets, wider gutters, 1.5rem section padding, larger wordmark) and the min-width blocks in §14 of `css/style.css`; keep the `(min-width: 1024px) and (pointer: fine)` inline-nav query in sync with `js/main.js`.
- **Do** keep every comic panel uncropped at `height: auto`, sharing `--c-panel-w` on warm `var(--c-paper)` cream; keep group photos borderless on cream stock.
- **Do** keep the footer as an asymmetric dark-green editorial colophon with no sitemap.
- **Do** preserve `width`/`height` attributes on images, the wordmark's `translateY(0.3rem)` optical nudge, the `.author-group-photo` spacing wrapper, and `env(safe-area-inset-*)` padding on header, footer, newsletter, and lightboxes.

### Don't:
- **Don't** add decorative grey divider lines anywhere (no FAQ orbit tracks, no hero hairlines, no row dividers between FAQ/authors/extras, no newsletter or footer border lines, no sticky-nav rules).
- **Don't** use pure white (`#fff`) on cream reading surfaces, mats, or cards.
- **Don't** add a hover/focus pause to the spinning desktop FAQ oval, add circles next to history titles, make history arrows dotted or let them clip under boxes, or add a sitemap back into the footer.
- **Don't** force rigid, grid-locked symmetry where staggered/offset asymmetry fits better.
- **Don't** introduce red, blue, purple, or any non-green colour; other greens (sage #5d8a6b, mint #e1e7e3, dark-green #0b130c) are allowed, and Gadfly red (#9e2b25, #7c211c, #fdf4f3) stays quarantined to the consent form's selected options and submit button.
- **Don't** use gradients on reading surfaces, glass or blur decoration, or heavy ambient shadows.
- **Don't** replace or add fonts, and don't set UI labels or body copy in sans-serif or monospace.
- **Don't** use pill buttons, rounded corners above 4px, or nested card-in-card layouts.
- **Don't** invent new breakpoints or sprinkle one-off `clamp()` values through components; adjust the existing token knobs instead.
- **Don't** crop comic artwork or force comic panels into fixed aspect ratios; images keep natural ratios except square author photos (`aspect-ratio: 1`, `object-fit: cover`) and 8.5/11 issue thumbnails.
- **Don't** add decorative kickers, eyebrow labels, numbered section markers, emoji, or ornamental icons; headings stand alone.
- **Don't** write or rewrite user-facing copy, generate or edit images, or edit PDFs; use `TODO: copy` placeholders for new text, including headlines, buttons, alt text, titles, and meta descriptions.
- **Don't** add inline CSS or inline JS in new code; put styles in `css/` and scripts in `js/` with vanilla JS only, and leave the known existing inline JS on comics, extras, group pictures, and consent pages alone (do not refactor or copy the pattern).
- **Don't** touch Buttondown, Web3Forms, or hCaptcha configuration and markup, or the consent form wording.

