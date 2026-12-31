<!-- Restructure and copyedit done by Claude Sonnet 5.5. Rule content is unchanged from the human-written original; only grouping, wording and typos were touched. Reading-column token references updated by DeepSeek V4.1 Flash 1214 Free. Anti-UI, line-free, colour, layout, and commit trailer rules updated by Gemini Neon. -->

# thegadfly.news

Satirical school newspaper. Jekyll static site on GitHub Pages (no custom plugins, no build pipeline). The dev environment is a Nix flake.

## Rules

### Code
- No inline CSS or JS in new code. Styles go in `css/`, scripts in `js/`.
- Existing inline JS on the comics, extras, group pictures and consent pages is known. Don't refactor it and don't copy the pattern.
- Vanilla JS only, no libraries. Prefer HTML/CSS; add JS only when CSS can't do it (e.g., burger menu, Vim keybinds, procedural history arrows in `js/history-arrows.js`, and playful anti-UI interactions in `js/play.js`).
- Leave two newlines at the end of every file unless that breaks functionality.
- Leave detailed comments in code, especially where the code reflects a human-driven design decision. Each comment should explain how the code serves the prompt or design goal.

### Content
- All copy is human-written. Never write or rewrite text, including headlines, buttons, alt text, titles and meta descriptions. Use `TODO: copy` placeholders for new text and leave existing text as is.
- Don't generate, replace or edit images.
- Don't change fonts (Cormorant Infant, Cormorant Garamond).

## Commits
- Commit trailer format is exactly `Assisted-by: TOOL (MODEL)` as the last line, where `TOOL` is the agent/harness you are running in (e.g., `antigravity`, `opencode`) and `MODEL` is the model name given to you in your instructions. Never write `<model-name>` or any placeholder literally. If you were not told your model name, ask the user instead of guessing.
- Never mention your model name, version, or "done by ..." anywhere else: not in the commit subject or body, and not in CSS comments. The trailer is the only place attribution goes.

### Off-limits
- Don't touch Buttondown, Web3Forms or hCaptcha config and markup, or the consent pages' wording.
- `_site/` is generated. Never edit it. Never touch `CNAME`.
- NEVER EDIT ANY PDF, EVER
- The Backcast and Fuck pages are hidden "easteregg" pages. Never refer to them yourself. They appear in certain places around the site; don't change those. They are linked with silent-link CSS tags; don't change those either.

### Links and colour
- All external links must be gadfly-green (as defined in the CSS), unless stated otherwise (e.g. in the footer) for readability or style reasons. There must never be any unstyled links anywhere.
- When colour is used, it must be gadfly-green and no other colour. Black, cream, grey, etc. don't count as "colours" for this rule and are allowed; red, blue, purple, etc. are not. Other shades of green are allowed in special cases.
- Avoid pure white (`#fff`) wherever possible; use warm cream (`var(--off-white)`, `#fffdf4`) so elements don't look like chalky white-on-cream.

### Attribution
- Whenever an AI agent writes copy it must add a comment in the form "Copy/Documentation/etc done by MODEL NAME".
- This includes READMEs, instructions and internal documentation. Any copy written by AI **must** be tagged as such.
- Whenever an AI agent makes _major_ changes to code or structure, it must also attribute itself and its role

## Design system (density & responsive)
> By Inkling 2 Small, based on a redesign session

The site is slim on desktop and roomier on small screens and touch. Desktop is the primary target; small screens are the accommodation, not the other way round. When in doubt, make it smaller and tighter, then check the phone case.

### Tokens
- Density lives in the `:root` tokens in `css/style.css`: `--container-max` (68rem), `--document-max` (52rem), `--measure` (68ch), `--gutter`, `--section-pad-block`, `--tap-target`, `--logo-height`, `--author-gap`, `--author-image-size`, `--hero-image-size`, `--mascot-size`.
- Change tokens, not one-off `clamp()` values scattered through components.
- Comics panel size is one knob: `--c-panel-w` in `css/comics.css`.

### Breakpoints
- Compact by default. Overrides live in exactly two places:
  - `@media (max-width: 767px), (pointer: coarse)`: restores 2.75rem tap targets, roomier gutters and section padding, and a bigger logo.
  - The `min-width` blocks in §14 of `css/style.css`.
- Don't invent new breakpoints; `clamp()` covers the in-between.
- ≥768px: the CTA goes inline and the issues grid minimum is 12rem.
- ≥1024px **and** `(pointer: fine)`: nav is inline in the header and the burger is hidden. Touch laptops keep the burger and the big targets. Keep this in sync with the `matchMedia` in `js/main.js`.

### Type and controls
- Base type is 1rem / 1.6.
- Display type is smaller than instinct suggests: hero ≈ 2.25rem, section headings ≈ 1.15–1.5rem. Headings stay Cormorant.
- Buttons are small: `min-height: var(--tap-target)` (2.25rem on desktop, 2.75rem on touch). The footer Jump To Top is an inverted-cream tilted button in the asymmetric colophon (and dodges desktop hover twice).

### Anti-UI, layout, and interactivity
- **Embrace "anti-UI" & playfulness:** Traditionally "bad" or mildly mischievous UI is welcome when it serves the satire—for example, an unpausable spinning FAQ oval on desktop, a dodging Jump To Top button, skittish/clickable mascots, loose-letterpress headings, pokeable author portraits, and click-to-reroll history arrows. Make as much of the site interactive and fun as possible without breaking archive/PDF access or keyboard/touch use.
- **No decorative grey divider lines:** Never add grey hairline dividers (no FAQ circle tracks, no hero rules, no section/author/FAQ/extras/footer/newsletter grey stripes). Guide the eye with whitespace, alignment, and surface shifts instead. Functional green-tinted outlines are fine where boundaries actually help (e.g., archive issue cards, form inputs).
- **Break up grid-locked symmetry:** Prefer mismatched, asymmetric, and offset layouts over rigid uniform grids (staggered history boxes, swirling oval FAQ with counter-clockwise central mascot on desktop and stepped FAQ on mobile/tablet, tilted desk-scattered issue cards, alternating left/right author cards, staggered borderless group photos, indented extras items).
- **Full-width prose:** Editorial copy sections (such as "About The Gadfly" and author bios) span the full container width rather than sitting left-skewed in a narrow column.
- **History arrows:** Thick solid gadfly-green ink paths (never dotted), smooth turns with generous minimum turning radius, free to loop/cross over themselves and roam through open space, never clipping under/through boxes, targeting both sides and tops of boxes, with arrowheads arriving squarely at 70°–110° to the target box edge. No little circles next to history titles.
- **Author bios:** Photo size comes from `--author-image-size`; the bio/photo gap comes from `--author-gap` on the `.author-card` grid gap. On `≥768px`, even cards flip the portrait to the right and right-align the author's name, role title, and bio text beside it. The group photo's wrapper needs `.author-group-photo` for spacing to apply, and group photos stay borderless on cream stock.
- **Footer:** Asymmetric dark-green editorial colophon with no sitemap—oversized staggered contact links on the left, dodging Jump To Top and clickable mascot + copyright on the right.
- Sticky sub-navs are one line and horizontally scrollable on small screens, never a tall wrapped sticky block.
- The wordmark image carries a small `translateY` optical nudge because it sits high in its viewBox. Don't compensate with header padding instead.
- Images keep their `width`/`height` attributes.

### Checks
- After CSS changes, `jekyll build` must pass. Eyeball ~380px, ~768px and ≥1024px widths, plus a coarse-pointer check if tap targets moved.
- `nix develop -c <cmd>` does **not** run the command, because the flake hook `exec`s fish. Run commands inside the shell instead.



