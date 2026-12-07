---
name: regalium
description: Regalium by Svasa brand rules. Use when designing, building, writing or reviewing anything for Regalium by Svasa: website pages and sections, CMS content, social posts, decks, documents and emails. Covers the logo, colours and contrast pairs, typefaces and heading rules, spacing, radius, motion, imagery, voice and tone, and how to read the brand's tokens.json.
---

# Regalium by Svasa

Use this skill for any Regalium by Svasa design or copy. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `companies/real-estate/regalium/` in machanigroup/brands-guidelines (palette, typography, guidelines, logos, `tokens.json`). Website: [machanigroup/regalium-website](https://github.com/machanigroup/regalium-website) (www.regalium.com). If this skill and those files disagree, the files win; say so.

## Logo

Files are in `companies/real-estate/regalium/logo/`. SVG is the source of truth; PNG exports sit beside each SVG. Use `-light` files on light backgrounds and `-dark` files on dark ones.

No logo artwork is in the repository yet.

- Never stretch, rotate, recolour (beyond the variants), outline or add effects to a logo.
- Give it clear space: no text, edges or other marks crowding it.

> [!WARNING]
> Missing artwork:
> - Regalium wordmark SVG: only in the CMS media bucket (regalium/branding/regalium-wordmark-337f80a7da40.svg), not in the site repository.
> - Mark and light/dark variants: none exist in the repository.
> Ask the owner for the file; never redraw a logo.

## Colour

Default theme: light.

### Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `navy` | `#010F1A` | `1, 15, 26` | Inverted bands and the location hero. |
| `gold` | `#BB924D` | `187, 146, 77` | Gold that stays the same in both themes: header, hero and journal eyebrows, pills and ornaments (2.6:1 on white: not small text on light backgrounds). |
| `gold-light` | `#DBB477` | `219, 180, 119` | Gold text on navy, in both themes. |
| `white` | `#FFFFFF` | `255, 255, 255` | Text on navy, in both themes. |

### Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `brand` | `#0211A2` | `2, 17, 162` | Regalium blue: headings and brand marks. |
| `gold` | `#BB924D` | `187, 146, 77` | Gold rules and ornaments (not small text). |
| `gold-ink` | `#7D5E26` | `125, 94, 38` | Gold for small text on paper (4.9:1). |
| `surface` | `#FFFFFF` | `255, 255, 255` | Page background. |
| `ink` | `#333333` | `51, 51, 51` | Default text. |
| `paper` | `#ECE8DC` | `236, 232, 220` | Paper bands. |
| `body-copy` | `#5C5857` | `92, 88, 87` | Body copy. |
| `year-idle` | `#757575` | `117, 117, 117` | Idle years in the timeline. |
| `lead-copy` | `#0F0F0F` | `15, 15, 15` | Lead paragraphs. |

### Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `brand` | `#F2EEE7` | `242, 238, 231` | Brand text turns ivory in dark. |
| `gold` | `#DBB477` | `219, 180, 119` | Gold rules. |
| `gold-ink` | `#DBB477` | `219, 180, 119` | Gold small text (8:1 on paper). |
| `surface` | `#181715` | `24, 23, 21` | Page background. |
| `ink` | `#F2EEE7` | `242, 238, 231` | Default text. |
| `paper` | `#24231F` | `36, 35, 31` | Paper bands. |
| `body-copy` | `#DBD7D1` | `219, 215, 209` | Body copy. |
| `year-idle` | `#AAA59D` | `170, 165, 157` | Idle years. |
| `lead-copy` | `#F2EEE7` | `242, 238, 231` | Lead paragraphs. |

### Inverted

One band, whatever the theme. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted` in `tokens.json`); `paper` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#010F1A` | `1, 15, 26` | Band background: navy. |
| `brand` | `#FFFFFF` | `255, 255, 255` | Brand text: white. |
| `ink` | `#FFFFFF` | `255, 255, 255` | Default text: white. |
| `body-copy` | `#FFFFFFD9` | `255, 255, 255, 0.85` | Body copy: white at 85%. |
| `lead-copy` | `#FFFFFF` | `255, 255, 255` | Lead paragraphs: white. |
| `gold-ink` | `#DBB477` | `219, 180, 119` | Gold small text: light gold. |

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| brand | surface | Light theme | 13.09:1 | AAA |
| ink | surface | Light theme | 12.63:1 | AAA |
| body-copy | surface | Light theme | 7.03:1 | AAA |
| gold-ink | paper | Light theme | 4.90:1 | AA |
| ink | surface | Dark theme | 15.49:1 | AAA |
| body-copy | surface | Dark theme | 12.50:1 | AAA |
| gold-ink | paper | Dark theme | 8.09:1 | AAA |
| ink | paper | Inverted | 19.36:1 | AAA |
| body-copy | paper | Inverted | 13.95:1 | AAA |
| gold-ink | paper | Inverted | 9.96:1 | AAA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Serif headings | Bona Nova |  |
| Body and interface | Work Sans |  |
| Labels, years and figures | Chivo Mono | The bundled file is the variable font; set font-weight 300 or 400. |

### Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Bona Nova | 400 | normal | [Google Fonts (the site self-hosts the original TTF as "BonaNova")](https://fonts.google.com/specimen/Bona+Nova) | SIL Open Font License 1.1 | `fonts/bona-nova/` |
| Work Sans | 100-900 (variable) | normal | [Google Fonts (the site self-hosts the variable TTF as "WorkSans")](https://fonts.google.com/specimen/Work+Sans) | SIL Open Font License 1.1 | `fonts/work-sans/` |
| Chivo Mono | 300 (family "ChivoMono"), 400 (family "ChivoMono-Regular") | normal | [Google Fonts (the site self-hosts the Light and Regular TTFs)](https://fonts.google.com/specimen/Chivo+Mono) | SIL Open Font License 1.1 | `fonts/chivo-mono/` |

### Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `serif` | `"BonaNova", "Bona Nova", Georgia, serif` |
| `sans` | `"WorkSans", "Work Sans", sans-serif` |
| `mono` | `"ChivoMono-Regular", "Chivo Mono", monospace` |
| `mono-light` | `"ChivoMono", "Chivo Mono", monospace` |

### Type scale

The website sets sizes per section; there is no shared scale in its CSS yet. Use the families and weights in the typography notes.

### Headings

- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- **No single word on the last line.** An `h1` or `h2` must not end on one word on its own line. The exceptions:
  - **Four-word rule:** a heading of four words or fewer may end on one word.
  - **60% rule:** a last word at least 60% as wide as the heading's widest line is allowed (a long word such as "Tutankhamun" cannot be kept company).
  - A word longer than its line, which has to break, is allowed.
  - A heading that would still need more than six lines may end on one word (browsers balance at most six lines); give long titles a smaller size instead.
  - `data-allow-orphan` opts one heading out; say why in the markup.
- A word or address longer than its line breaks (`overflow-wrap`) instead of pushing the page sideways.
- Long titles get a smaller size on phones (`data-long-title`), so they read as a heading in a few lines, not a column of single words.

## Spacing, radius and motion

### Spacing

| Token | Value | Use |
| --- | --- | --- |
| gallery-gap | `1rem` | Article galleries. |
| figure-gap | `2em` | Text beside a floated photo. |

### Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Photos, panels. |
| full | `9999px` | Buttons, pills and round controls. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| duration-fast | `280ms` | Menu and panel changes. |
| duration-base | `400ms` | Header and menu reveals; none with reduced motion. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Imagery

- Workplaces, members and the family's legacy; timeline photographs with years.
- Inverted bands use navy (#010f1a) with white type.

## Voice and tone

- Preserve the original website's wording: change copy only through the CMS, never by rewriting it.
- A members' community of the Svasa and Machani family of businesses: workplaces, networking, accelerator programmes, ESG advisory.
- Titles are short noun phrases in title case ("Meaningful Networking", "Venture Radar"); some milestones are set in capitals as written.

## Other rules

- Focus: 2px solid gold, 3px offset.

## Do

- Use the theme-stable gold (`--color-brand-gold`, #bb924d) where the gold must not change with the theme, and `tone-inverted` for navy bands, instead of writing the colours into a page.
- Preserve the original website's wording, design and typography.
- Use Regalium blue (#0211a2) for brand text on white and gold-ink (#7d5e26) for small gold text on paper.
- Set headings in Bona Nova, body in Work Sans and years and labels in Chivo Mono.
- Use navy (#010f1a) with white type for inverted bands.

## Don't

- Use the rule gold (#bb924d) for small text.
- Rewrite copy outside the CMS.
- Redraw the wordmark: it is only in the CMS media bucket until it is added here.

## Reading tokens.json

`companies/real-estate/regalium/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `font`, `spacing`, `radius`, `motion`. Fluid sizes are CSS strings (`clamp()`); `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed; `color.light.*` and `color.dark.*` hold the same names with each theme's value. Example: `color.light.brand` is `#0211a2`.
- Inverted sections: `color.inverted.*` is the band's colours, the same in both themes. They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/regalium/tokens.css` (custom properties), `/regalium/theme.css` (Tailwind v4), `/regalium/tailwind-preset.js` (Tailwind v3) and `/regalium/fonts.css` (bundled fonts).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- To read a value in a script: `jq '.color.light["brand"].\$value' companies/real-estate/regalium/tokens.json`.
