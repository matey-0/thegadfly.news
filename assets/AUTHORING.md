# Authoring pages (The Gadfly)

Written by Inkling 2 Small — for developer use only. Local cheat sheet for adding or filling in pages.

## Layouts

| Layout | Use for | Renders |
|---|---|---|
| `document` | Prose/article pages (Articles of Agreement, citation guide) | `<h1>` + content inside `<article class="document-page">` (centered, max-width, serif) |
| `coming-soon` | One-line placeholder | The usual "Coming Soon-ish" block; body = just the message sentence |
| `default` | Fully custom pages | Just the site chrome (header/footer); you write all the markup |

## New page

Create `pages/mypage.md`:

```markdown
---
layout: document
title: Page Title
---

# Page Title

<p class="document-meta">Optional subtitle line</p>

## Section

Text with *emphasis*, [links](/pages/citing), `code`.

- lists

> blockquotes
```

- URL is `/pages/mypage/` (from the filename; no config to touch). Link to pages as `/pages/mypage` — no trailing slash, no `.html`.
- The subtitle line is optional; keep the raw `<p class="document-meta">…</p>` for the italic centered line under the `<h1>`.
- Front matter is mandatory. Without it the file is copied to the site as-is instead of rendered.
- To get it into the nav, edit `_includes/header.html` (or wherever it belongs).
- Check your work: `nix develop -c jekyll build`, then look at `_site/pages/mypage/index.html`.

## Filling in a "Coming Soon-ish" page

`howtowrite.md`, `manifesto.md`, `styleguide.md` use `layout: coming-soon` with a one-line body. To replace one:

1. Change the front matter to `layout: document`.
2. Write the page body like any document page (heading, sections, …).
3. Done — the placeholder wrapper disappears on its own. No need to keep the old message anywhere.

## kramdown gotchas

- Straight quotes/apostrophes become curly. To keep straight, escape with `\'` (see `'last will'` in `pages/aoa.md`).
- Headings automatically get `id`s.
- Raw inline HTML works (`<u>underline</u>`). Raw HTML blocks work if surrounded by blank lines.
- `&` is fine; it gets emitted as `&amp;`.
- Body text is taken verbatim — don't fix typos or restyle unless that's the job.

## Keep these as HTML (don't convert)

Forms (Web3Forms / hCaptcha), the consent page wording, comics / extras / group-pictures (JS-heavy), the issue grids (`site.data` loops), the homepage, `fuck.html`, `404.html`.

## Gotchas from the HTML→Markdown conversion

- Article sections are just `##` headings now — the old `<section class="article-section">` wrappers are gone (styling lives in the "9b" block of `css/style.css`).
- A raw `<p class="document-meta">` line after the `# H1` reproduces the old subtitle line.
