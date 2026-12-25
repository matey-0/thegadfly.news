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
    backgroundColor: "transparent"
    textColor: "{colors.mint-green}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.35rem 0.7rem"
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
<!-- Documentation, polish pass (extras, comics, and footer), and reading-width revision done by DeepSeek V4.1 Flash 1214 Free -->

# Design System: The Gadfly

## Overview

**Creative North Star: "The Print-Room Broadsheet"**

The Gadfly's site reads like a school newsroom broadsheet set in green ink on warm cream stock: a deep gadfly-green masthead and dark-green footer frame a single off-white reading sheet, Cormorant serifs carry every heading, label, and line of body text, and hairline rules separate content where cards and shadows would normally go. Density is the house style. Desktop is the primary target and stays compact—small controls, slim gutters, and section padding that sits between 1rem and 1.75rem—while narrow screens and coarse pointers are the accommodation, loosening gutters, tap targets, and the wordmark height back up to thumb-friendly sizes.

The tone is deadpan editorial, not corporate: the layout is orderly and archival (issue grid, timeline, FAQ, document pages), while the comics, extras, and group-picture pages keep their own paper-scoped skins that inherit the same tokens and lightbox grammar. Motion is sparse—a 0.25s ease for links, buttons, and the collapsing nav, plus handmade liveliness confined to the extras bug-swatting minigame—and every interactive surface exposes a 2px gadfly-green focus outline (off-white on the dark header and footer).

Confirmed rejections: saturated secondary colour, pill buttons, card-stacked dashboards, glass or blur decoration, heavy ambient shadows, decorative icons, and departing from the Cormorant pair. The one deliberate exception to the green-only colour rule is the consent form, which uses a restrained Gadfly red for selected options and the submit button.

**Key Characteristics:**
- Deep gadfly-green chrome (#09461d) over warm off-white paper (#fffdf4), with mint-green (#e1e7e3) as the only secondary surface tint.
- Cormorant Garamond for display, headings, and UI labels; Cormorant Infant for body copy and form controls; both self-hosted, with no sans-serif or monospace voice.
- Compact desktop-first density; touch and narrow screens restore 2.75rem tap targets, wider gutters, and a larger wordmark through token overrides in `@media (max-width: 767px), (pointer: coarse)`.
- Flat tonal layering and 1px/1.5px hairlines; shadows are reserved for the wordmark and burger icons, the comic panel hover lift, and the extras play area.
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

**The Cream Sheet Rule.** Main reading content sits on an off-white sheet (#fffdf4) framed by gadfly-green header chrome and a dark-green footer. No gradients, glass, or coloured panels on the reading surface.

**The Dark-Footer Recede Rule.** The footer sitemap is deliberately dimmed to #768079 (not mint-green) so it recedes into dark-green while remaining AA-readable; hover returns links to off-white with an underline. Footer external links are off-white as a documented readability exception to the green-external-link rule.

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
A dark, quiet colophon in dark-green (#0b130c) with mint text, off-white links, a compact ghost jump button, and a dimmed full sitemap.

`footer`: flex column, `gap: 0.6rem`, padding `0.875rem max(var(--gutter), env(safe-area-inset-right, 0px)) calc(0.875rem + env(safe-area-inset-bottom, 0px)) max(var(--gutter), env(safe-area-inset-left, 0px))`, background dark-green, color mint-green, font-size 0.85rem. `.footer-main`: grid `minmax(0, 1fr) auto minmax(0, 1fr)`, align-items center, `gap: 0.6rem 1.5rem`, keeping the contact links centred on the page between the unequal side items. `.footer-copy`: start-aligned, margin 0, italic, line-height 1.4, mint-green at opacity 0.8. `.footer-links`: centre-aligned flex wrap, `gap: 0.35rem 0.8rem`, margin 0, Cormorant Garamond 600, line-height 1.4; links off-white, no underline, transition color; hover and focus-visible mint-green with underline and `text-underline-offset: 0.2em`; `.footer-sep` mint at opacity 0.4, weight 400.

`.footer-jump`: compact ghost control, not a full-size button: end-aligned inline-flex centered, `min-height: var(--tap-target)`, transparent background, mint-green text, `border: 1px solid rgba(225, 231, 227, 0.4)` (clears 3:1 on dark-green), 4px radius, `padding: 0.35rem 0.7rem`, Cormorant Garamond 600 0.8rem with `letter-spacing: 0.04em`, line-height 1.4; hover and active off-white text, border `rgba(255, 255, 255, 0.55)`, background `rgba(255, 255, 255, 0.06)`.

`.footer-sitemap`: `border-top: 1px solid rgba(255, 255, 255, 0.12)`, padding-top 0.6rem, Cormorant Garamond 600 with `letter-spacing: 0.02em`. List is 0.78rem, centred inline flow with `line-height: 2` and `text-wrap: balance` so wrapped lines stay balanced instead of stranding one link; `li` are inline and nowrap; dot separators "·" in #768079 with 0.55rem inline margin; links #768079, no underline, transition color; hover and focus-visible off-white plus underline and 0.2em offset. At `(max-width: 767px), (pointer: coarse)` the footer stacks centred with 0.6rem gaps and `padding-block: 1rem calc(1rem + env(safe-area-inset-bottom, 0px))`; `.footer-main` becomes a centred flex column with 0.5rem gap; sitemap dots hide and items take 1rem inline margin so wrapped rows stay clean.

### Issue Cards
A compact catalogue of paper covers separated by borders, not shadows.

`.issues-grid`: `grid-template-columns: repeat(auto-fill, minmax(min(100%, 9rem), 1fr))` (12rem from 768px), `gap: clamp(0.75rem, 1.5vw, 1.25rem)`, `margin-top: clamp(1rem, 2.5vw, 1.5rem)`. `.issue-card`: block anchor, off-white background, `1px solid var(--line)`, 4px radius, overflow hidden, no underline, ink colour, transition border-color; hover border-color gadfly-green. `.issue-card.coming-soon`: `cursor: default`; it stays muted through ink-soft title and ink-faint date tones rather than a parent opacity stack so the text keeps AA contrast; hover keeps line border. `.issue-thumbnail`: block, width 100%, `aspect-ratio: 8.5 / 11`, `object-fit: cover`, `border-bottom: 1px solid var(--line)`. `.issue-info`: `padding: 0.5rem 0.75rem`; h2 1.05rem margin `0 0 0.25rem`; `.issue-date` 0.85rem italic ink-soft. `.coming-soon-placeholder`: flex center, width 100%, 8.5/11 aspect ratio, mint-green background, line border-bottom; inner span is Cormorant Garamond 600 italic, `clamp(1rem, 3vw, 1.6rem)`, gadfly-green, letter-spacing 1px; coming-soon h2 uses ink-soft and date ink-faint.

### Document Pages
The legal and citation reading sheet: 52rem wide, centred, with a ruled title and generous line-height.

`.document-page`: width 100%, max-width `var(--document-max)` (52rem), `margin: clamp(0.75rem, 2vw, 1.5rem) auto`, `padding: clamp(1.25rem, 2.5vw, 2rem) var(--gutter)`, off-white background, `line-height: 1.65`. h1 `clamp(1.5rem, 3.5vw, 2rem)`, centered, `border-bottom: 2px solid var(--gadfly-green)`, padding-bottom 0.75rem, margin-bottom 0.5rem. The first paragraph has `margin-bottom: 2rem`. h2 `clamp(1.15rem, 2.5vw, 1.5rem)` with `margin: 1.5rem 0 0.75rem`, padding-bottom 0.35rem (`:first-of-type` margin-top 0). h3 1.15rem in ink, `margin: 1.25rem 0 0.5rem`. Paragraphs `margin-bottom: 1rem`; lists `margin-left: clamp(1.25rem, 4vw, 2rem)`, list items `margin-bottom: 0.75rem`, nested lists `margin-top: 0.5rem; margin-left: 1.5rem`. Blockquote `margin: 1.25rem 0`, `padding-left: clamp(0.75rem, 3vw, 1rem)`, `border-left: 3px solid var(--line)`, ink-soft. `.document-meta`: centered, ink-soft, italic, `margin-bottom: 2rem`. Last child keeps 1.75rem bottom margin. The legacy `.article-section` wrappers (used on consent/contact) share the same h2/h3/p/list scale and add `margin-bottom: 1.75rem` per section.

Body links inside `main` default to gadfly-green with green-hover on hover; `.text-link` and `.text-link.strong` (600) make the colour explicit; `.subtle-link` and its hover inherit colour and remove underline.

### Homepage Hero, Timeline, and FAQ
The editorial homepage: a centered mascot-and-tagline hero, a green-ruled timeline, and hairline-separated FAQ entries.

`.hero-section`: text centered, `padding: var(--section-pad)`, off-white background; h1 `clamp(1.75rem, 4vw, 2.25rem)`, margin-bottom 0.5rem; `.hero-mascot`/`.hero-image` height `var(--hero-image-size)` (`clamp(5rem, 16vw, 7.5rem)`), width auto, centered, `margin: 0 auto 1rem`, `object-fit: contain`; `.intro-text` max-width `var(--measure)` (68ch), centered, ink-soft, `clamp(1rem, 2vw, 1.125rem)`, italic.

`.timeline-item`: `margin-bottom: 1.25rem`, `padding-left: 1.5rem`, `border-left: 3px solid var(--gadfly-green)`; last child margin 0; h3 `margin: 0 0 0.5rem`; p ink-soft, margin 0. `.faq-item`: `margin-bottom: 1.25rem`, `padding-bottom: 1.25rem`, `border-bottom: 1px solid var(--line)`; last child removes border, padding, and margin; h3 `margin: 0 0 0.5rem`; p ink-soft, margin 0.

### Author Cards
A directory of people with square portraits and hairline row dividers.

`.authors-grid`: grid, gap 0, `margin-top: clamp(1rem, 2.5vw, 1.5rem)`. `.author-card`: grid `auto minmax(0, 1fr)`, `gap: var(--author-gap)` (`clamp(0.625rem, 1.75vw, 1.125rem)`), align start, `padding: 0.875rem 0`, `border-top: 1px solid var(--line)`; first child has no top border. `.author-image`: square `var(--author-image-size)` (`clamp(5.5rem, 14vw, 7rem)`), `aspect-ratio: 1`, `object-fit: cover`, 4px radius. `.author-info`: min-width 0; h2 `margin: 0 0 0.5rem`; p margin 0; `.author-role` `margin-bottom: 0.5rem !important`, ink-soft, 0.9rem italic; author-name links inherit the heading colour and reveal an underline on hover. At ≤600px the card stacks into one centered column with `text-align: center` and auto inline margins on paragraphs. `.author-group-photo` supplies `margin-top: clamp(2rem, 5vw, 3.5rem)` for the group photo after author lists. `.inline-image`: block, width auto, height auto, max-width 100%, `max-height: 37.5rem`, centered, `object-fit: contain`, 4px radius.

### Group Pictures and Lightbox
A grid of issue group photos that opens a paper lightbox to reveal the issue's team.

`.groupies-section`: max-width `var(--container-max)`, centered, `padding: 0 var(--gutter) clamp(1.5rem, 4vw, 2rem)`; h1 `margin-top: clamp(1rem, 3vw, 1.5rem)`, centered. `.groupies-grid`: grid `repeat(auto-fit, minmax(min(100%, 20rem), 1fr))`, `gap: clamp(1rem, 2vw, 1.5rem)`, max-width 60rem, `margin: clamp(1rem, 2.5vw, 1.5rem) auto 0`. `.groupie-card`: flex column centered, `gap: clamp(0.5rem, 2vw, 0.875rem)`, `padding: 0.875rem 0`, centered text; h2 `clamp(1.1rem, 2.5vw, 1.35rem)`, margin 0; img width 100%, height auto, object-fit cover, 4px radius, `cursor: zoom-in`. `.groupies-section .groupies:focus-visible` uses a 2px gadfly-green outline with 2px offset.

`.g-lightbox`: fixed inset 0, z-index 2000, hidden until `.open`; flex column centered, `gap: clamp(0.8rem, 3vw, 1.2rem)`, off-white background, safe-area padding, overscroll contain; title Cormorant Garamond 600 `clamp(1.25rem, 3.5vw, 1.75rem)` green, centered; subtitle italic ink-soft with `margin: -0.4rem 0 0`; `.g-lb-grid` grid `repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr))`, centered items, `gap: clamp(0.75rem, 3vw, 1.2rem)`, max-width 56.25rem, max-height 65vh/65dvh, padding 0.5rem, `overflow-y: auto`, overscroll contain. `.g-lb-author img` `clamp(6.5rem, 18vw, 9.375rem)` square cover, 4px radius, mint-green loading background; author name Cormorant Garamond 600 green, `margin-top: 0.5rem`. `.g-lb-close`: absolute top/right `calc(1rem + env(safe-area-inset-*))`, 48px circle, `1.5px solid var(--line)`, off-white background, green 1.6rem glyph, cursor pointer, transition border-color/background-color; hover border gadfly-green and mint-green background; focus-visible same plus `outline: 2px solid var(--gadfly-green); outline-offset: 2px`.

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
- **Do** keep body text in Cormorant Infant and headings, buttons, and navigation in Cormorant Garamond, using the self-hosted woff2 files with `Georgia, serif` fallback.
- **Do** use gadfly-green (#09461d) for headings, primary buttons, body links, focus outlines, and editorial accents; use green-hover (#0a5523) for hover on primary actions and links.
- **Do** set reading surfaces on off-white (#fffdf4) with ink (#2b2b26) body text and ink-soft (#55554e) for secondary copy; use mint-green (#e1e7e3) for the newsletter band, secondary hovers, and loading placeholders.
- **Do** frame the cream sheet with a gadfly-green masthead and dark-green footer; separate content with whitespace and 1px/1.5px hairlines rather than cards or shadows.
- **Do** keep desktop compact by editing the `:root` tokens (`--container-max` 68rem, `--document-max` 52rem, `--gutter`, `--section-pad-block`, `--tap-target` 2.25rem, `--logo-height`, `--author-gap`, image-size tokens) and `--c-panel-w` (18rem) for comics, not one-off clamps.
- **Do** restore roomier touch and narrow-screen values only in `@media (max-width: 767px), (pointer: coarse)` (2.75rem tap targets, wider gutters, 1.5rem section padding, larger wordmark) and the min-width blocks in §14 of `css/style.css`; keep the `(min-width: 1024px) and (pointer: fine)` inline-nav query in sync with `js/main.js`.
- **Do** use 4px radii on buttons, inputs, cards, photos, and comic panels; reserve full circles for 48px lightbox controls (44px at ≤600px).
- **Do** keep every comic panel uncropped at `height: auto`, sharing `--c-panel-w`; lead issue panels are 30rem, the first panel of ordinary issues is 22rem at ≥64rem, and panels go 100% at ≤480px.
- **Do** keep the comics jump-nav on one line (auto-centring the active issue chip when it scrolls on small screens) and preserve the lightbox grammar: paper overlay, 48px circular icon controls in a centred row under the caption, 2px gadfly-green focus outlines, Escape/arrow keys, body scroll lock, preloading, and focus return to the opened panel.
- **Do** keep the comics page line-light: only the sticky-nav hairline, lightbox image hairline, and circular control borders; no issue-head rules, no panel borders at rest, no dot separators, and no removed focus outlines.
- **Do** preserve `width`/`height` attributes on images, the wordmark's `translateY(0.3rem)` optical nudge, the `.author-group-photo` spacing wrapper, and `env(safe-area-inset-*)` padding on header, footer, newsletter, and lightboxes.
- **Do** keep external links in main content gadfly-green; footer links stay off-white/mint and the footer sitemap stays #768079 as documented readability exceptions.

### Don't:
- **Don't** introduce red, blue, purple, or any non-green colour; other greens (sage #5d8a6b, mint #e1e7e3, dark-green #0b130c) are allowed, and Gadfly red (#9e2b25, #7c211c, #fdf4f3) stays quarantined to the consent form's selected options and submit button.
- **Don't** use gradients on reading surfaces, glass or blur decoration, or ambient shadows; shadows appear only on the wordmark and burger drop-shadows, the comics hover lift (`translateY(-3px)` with `0 12px 28px rgba(11, 19, 12, 0.18)`, hover-capable pointers only), and the extras bug/swatter.
- **Don't** replace or add fonts, and don't set UI labels or body copy in sans-serif or monospace.
- **Don't** use pill buttons, rounded corners above 4px, or nested card-in-card layouts.
- **Don't** invent new breakpoints or sprinkle one-off `clamp()` values through components; adjust the existing token knobs instead.
- **Don't** crop comic artwork or force comic panels into fixed aspect ratios; images keep natural ratios except square author photos (`aspect-ratio: 1`, `object-fit: cover`) and 8.5/11 issue thumbnails.
- **Don't** add decorative kickers, eyebrow labels, numbered section markers, emoji, or ornamental icons; headings stand alone.
- **Don't** write or rewrite user-facing copy, generate or edit images, or edit PDFs; use `TODO: copy` placeholders for new text, including headlines, buttons, alt text, titles, and meta descriptions.
- **Don't** add inline CSS or inline JS in new code; put styles in `css/` and scripts in `js/` with vanilla JS only, and leave the known existing inline JS on comics, extras, group pictures, and consent pages alone (do not refactor or copy the pattern).
- **Don't** touch Buttondown, Web3Forms, or hCaptcha configuration and markup, or the consent form wording.

