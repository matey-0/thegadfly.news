# Product

<!-- impeccable:product-schema 1 -->
<!-- Anti-UI & brand preferences updated by Gemini Neon -->

## Platform

web

## Users

*Inferred (interview tool unavailable during init; confirm before relying on this).*

- Primary: current and former students of Laurel Heights Secondary School (LHSS) who know the paper and its reputation, looking for the latest issue or the archive.
- Secondary: curious outsiders who find the site via search or links; prospective contributors and fans who reach out via the contact form.

## Product Purpose

The Gadfly is a satirical newspaper at LHSS. The website is the paper's permanent home: it hosts the full issue archive (PDFs with thumbnails), the paper's history and constitution (Articles of Agreement), author information, and ways to get in touch or subscribe. Success means readers can find and read the issues, and the paper's identity and lore survive intact.

## Positioning

A student-run satirical paper with a real constitution, democratic governance (supermajority votes, steering committee), and self-aware "official" framing — the joke and the institution are the same thing. No neighbouring product could copy the combination of a genuine student newspaper archive and a parody of bureaucratic governance documents.

## Operating Context

- Issues are authored, written, and published by student staff ("Gadflies"); issues are distributed as PDFs (5¢ in-person price at school, per site copy).
- New issues are added by editing `_data/issues.yml`, not the page HTML.
- Newsletter subscribers (Buttondown free tier) and contact-form senders (Web3Forms + hCaptcha) are part of the reader workflow.
- Dev environment is a Nix flake; site builds with Jekyll and deploys to GitHub Pages.

## Capabilities and Constraints

- Jekyll static site, GitHub Pages hosting, no custom plugins (only jekyll-feed and jekyll-seo-tag), no build pipeline beyond Jekyll.
- Pages: home (hero, about, history timeline, FAQ), issue archive, about authors, contact (Web3Forms), extras, comics, group pictures, style guide, citing guide, how-to-write guide, Articles of Agreement, hidden easter-egg pages (Backcast, and another).
- Issues 1–9 published (Sep 2025 – May 2026); issue 10 in progress, expected June 2027, shown as "coming soon" in the archive.
- Terminology: "Gadfly"/"Gadflies" = members; "Steering Committee" = governing body; "Staff Intermediary" = teacher sponsor.

## Brand Commitments

- Name: The Gadfly; mascot is a bug character created by the paper's artist (Lianne).
- Fonts are fixed: Cormorant Infant and Cormorant Garamond.
- All user-facing copy is human-written; AI must never write or rewrite copy (use `TODO: copy` placeholders).
- Colour rule: gadfly-green is the only colour accent; no red/blue/purple. Avoid pure white (`#fff`) wherever possible in favour of warm cream (`#fffdf4`).
- Visual craft: embrace playful "anti-UI" (deliberately mischievous, asymmetric, interactive, slightly unruly layouts rather than polished corporate grids), and avoid decorative grey divider lines everywhere.
- Footer stays minimal and non-generic (asymmetric editorial colophon with no sitemap).
- Hidden easter-egg pages and their silent-link tags must not be referenced or altered.
- Buttondown, Web3Forms, hCaptcha markup/config, and consent-page wording are off-limits.
- `_site/` is generated; `CNAME` is off-limits.

## Evidence on Hand

- 9 published issues as PDFs under `assets/issues/The-Gadfly/` with webp thumbnails; issue archive data in `_data/issues.yml`.
- Articles of Agreement (thirteenth revision) at `pages/aoa.md` — the paper's constitution.
- Author bios and group pictures under `pages/aboutauthors.html`, `assets/author-images/`, `assets/group-pictures/`.
- Mascot and wordmark assets under `assets/misc/`, `assets/wordmarks/`.
- Design system documented in `AGENTS.md` (density tokens, breakpoints, hairline rules).

## Product Principles

1. The archive is sacred: every issue, its date, and its PDF must remain reachable and unaltered.
2. Satire stays human: no AI-written copy anywhere user-facing, ever.
3. Embrace anti-UI personality: the site should feel handmade, interactive, slightly mischievous, and asymmetric—not like a sterile template.
4. Constraints are commitments: fixed fonts, the green-only palette (avoiding pure white and grey divider clutter), and off-limits services are part of the product's identity.

## Accessibility & Inclusion

- Vanilla-JS burger menu with `aria-label`/`aria-expanded`/`aria-controls`; tap-target tokens exist for touch devices. No formal standard established yet. *(Inferred from code; confirm.)*

