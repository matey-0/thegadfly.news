# thegadfly.news

Satirical school newspaper. Jekyll static site on GitHub Pages (no custom plugins, no build pipeline). Dev environment is a Nix flake.

## Rules
- No inline CSS or JS in new code. Styles go in `css/`, scripts in `js/`.
- Existing inline JS on the comics, extras, group pictures, and consent pages is known. Don't refactor it or copy the pattern.
- Vanilla JS only, no libraries. The only intended scripts are the burger menu and Vim keybinds. Prefer HTML/CSS; add JS only when CSS can't do it.
- All copy is human-written. Never write or rewrite text, including headlines, buttons, alt text, titles, and meta descriptions. Use `TODO: copy` placeholders for new text and leave existing text as is.
- Don't generate, replace, or edit images.
- Don't change fonts (Cormorant Infant, Cormorant Garamond).
- Don't touch Buttondown, Web3Forms, or hCaptcha config and markup, or the consent pages' wording.
- `_site/` is generated. Never edit it. Never touch `CNAME`.
- The Backcast & Fuck are both hidden 'easteregg' pages—make sure that you never refer to them yourself. I have them in certain places around the site. Do not change those. They are referred to with silent-link CSS tags, don't change that either. 
- All external links must be gadfly-green (as per the CSS). Unless otherwise specificed (e.g. in the footer) for readability or style reasons. In any case, there should never be any *unstyled* links anywhere.
- When colour is used, it must be gadfly-green, no other colour. Black, white, cream, grey, etc aren't "colours" for the purposes of this rule.
