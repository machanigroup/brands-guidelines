---
name: starter
description: Starter, the neutral placeholder brand of astro-site-starter. Use when building or reviewing the template itself, or a new site that has not switched to its company's brand yet. Covers its colours and contrast pairs, system fonts, heading rules, spacing, radius, motion and how to read its tokens.json, and says when to leave it for a company's brand.
---

# Starter

Use this skill for the astro-site-starter template and for a new site that still names `brand: 'starter'`. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `shared/templates/starter/` in machanigroup/brands-guidelines (palette, typography, guidelines, `tokens.json`). If this skill and those files disagree, the files win; say so.

> [!IMPORTANT]
> Starter is no company's look. Before a company website goes live it names its company's brand in `site.config.ts`. A company without a brand gets one added to brands-guidelines first; never design a company's look on top of Starter.

## Logo

Starter has no logo, on purpose: the template sets the site's name in type (`fg`, the `heading` style). Never draw a placeholder logo; a company's logo comes from its own brand folder.

## Colour

Default theme: light; the device's setting picks dark.

### Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `accent` | `#1D4ED8` | `29, 78, 216` | The one accent: links, focus, the primary button. |

### Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#FAFAFA` | `250, 250, 250` | Page background. |
| `surface` | `#FFFFFF` | `255, 255, 255` | Raised areas: cards, fields, menus. |
| `fg` | `#171717` | `23, 23, 23` | Text. |
| `muted` | `#525252` | `82, 82, 82` | Secondary text, captions, field borders. |
| `line` | `#D4D4D4` | `212, 212, 212` | Decorative hairlines only; never the only cue, never text. |
| `accent` | `#1D4ED8` | `29, 78, 216` | Links, focus ring, primary button. |
| `accent-fg` | `#FFFFFF` | `255, 255, 255` | Text on the accent. |

### Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#141414` | `20, 20, 20` | Page background. |
| `surface` | `#1F1F1F` | `31, 31, 31` | Raised areas: cards, fields, menus. |
| `fg` | `#EDEDED` | `237, 237, 237` | Text. |
| `muted` | `#A3A3A3` | `163, 163, 163` | Secondary text, captions, field borders. |
| `line` | `#404040` | `64, 64, 64` | Decorative hairlines only; never the only cue, never text. |
| `accent` | `#7EA6FF` | `126, 166, 255` | Links, focus ring, primary button. |
| `accent-fg` | `#0A0A0A` | `10, 10, 10` | Text on the accent. |

### Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `bg` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#141414` | `20, 20, 20` | The dark theme's bg. |
| `surface` | `#1F1F1F` | `31, 31, 31` | The dark theme's surface. |
| `fg` | `#EDEDED` | `237, 237, 237` | The dark theme's fg. |
| `muted` | `#A3A3A3` | `163, 163, 163` | The dark theme's muted. |
| `line` | `#404040` | `64, 64, 64` | The dark theme's line. |
| `accent` | `#7EA6FF` | `126, 166, 255` | The dark theme's accent. |
| `accent-fg` | `#0A0A0A` | `10, 10, 10` | The dark theme's accent-fg. |

### Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `bg` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#FAFAFA` | `250, 250, 250` | The light theme's bg. |
| `surface` | `#FFFFFF` | `255, 255, 255` | The light theme's surface. |
| `fg` | `#171717` | `23, 23, 23` | The light theme's fg. |
| `muted` | `#525252` | `82, 82, 82` | The light theme's muted. |
| `line` | `#D4D4D4` | `212, 212, 212` | The light theme's line. |
| `accent` | `#1D4ED8` | `29, 78, 216` | The light theme's accent. |
| `accent-fg` | `#FFFFFF` | `255, 255, 255` | The light theme's accent-fg. |

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| fg | bg | Light theme | 17.18:1 | AAA |
| muted | bg | Light theme | 7.49:1 | AAA |
| accent | bg | Light theme | 6.42:1 | AA |
| fg | surface | Light theme | 17.93:1 | AAA |
| muted | surface | Light theme | 7.81:1 | AAA |
| accent | surface | Light theme | 6.70:1 | AA |
| accent-fg | accent | Light theme | 6.70:1 | AA |
| fg | bg | Dark theme | 15.74:1 | AAA |
| muted | bg | Dark theme | 7.30:1 | AAA |
| accent | bg | Dark theme | 7.71:1 | AAA |
| fg | surface | Dark theme | 14.08:1 | AAA |
| muted | surface | Dark theme | 6.53:1 | AA |
| accent | surface | Dark theme | 6.90:1 | AA |
| accent-fg | accent | Dark theme | 8.28:1 | AAA |

Use only these pairs for text. `line` is a decorative hairline, never text and never the only cue; field borders use `muted`.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Everything: headings, body and interface | ui-sans-serif (the system font) | Headings 700 (h3 600), body 400, line-height 1.6. |
| Code | ui-monospace (the system monospace) | 0.9375rem, line-height 1.5. |

No font files: nothing to load, so the package has no `starter/fonts.css`.

### Type scale

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(2.2rem, 6vw, 3.8rem)` | 1.15 | -0.01em | 700 | The page's h1. |
| `title` | `clamp(1.5rem, 3.5vw, 2.2rem)` | 1.15 | -0.01em | 700 | Section headings (h2). |
| `heading` | `1.25rem` | 1.3 | 0 | 600 | Sub-headings (h3) and card titles. |
| `body` | `1rem` | 1.6 | 0 | 400 | Running text. |
| `small` | `0.875rem` | 1.5 | 0 | 400 | Captions, metadata, the footer. |
| `code` | `0.9375rem` | 1.5 | 0 | 400 | Code. |

### Headings

- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- **No single word on the last line.** An `h1` or `h2` must not end on one word on its own line. The exceptions:
  - **Four-word rule:** a heading of four words or fewer may end on one word.
  - **60% rule:** a last word at least 60% as wide as the heading's widest line is allowed.
  - A word longer than its line, which has to break, is allowed.
  - `data-allow-orphan` opts one heading out; say why in the markup.
- One `h1` per page. Sentence case for every heading.
- A word or address longer than its line breaks (`overflow-wrap`) instead of pushing the page sideways.
- `tokens.json` carries these thresholds for the UI suite: `$extensions["com.machanigroup"]` sets `headings.shortWords` 4, `headings.lastWordRatio` 0.6 and `tapTarget` 40 (px).

## Spacing, radius and motion

### Spacing

| Token | Value | Use |
| --- | --- | --- |
| gap | `clamp(1rem, 3vw, 2rem)` | Page side margin and the gap between blocks. |
| section | `clamp(2rem, 6vw, 4rem)` | Space above and below a section. |
| measure | `42rem` | Reading measure for running text (about 70 characters). |
| wide | `72rem` | The widest a page's content gets. |
| tap | `2.75rem` | Links and buttons that stand alone (the UI suite requires 40px on phones). |

### Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Images and full-width bands. |
| control | `0.375rem` | Buttons, fields and cards. |
| full | `9999px` | Pills and round controls only. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out | `cubic-bezier(0.2, 0, 0, 1)` | Everything that moves. |
| duration-fast | `150ms` | Hover and focus changes. |
| duration-base | `250ms` | Menus opening, content appearing. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Imagery

- None. Placeholder images are plain `surface` blocks with alt text that says what belongs there.

## Voice and tone

- Plain and neutral: placeholder copy says what belongs there ("Your company's name", "A sentence about what you do").
- Short sentences, sentence case, no hype words.

## Do

- Use the tokens (`var(--color-fg)`, `var(--text-body)`, `var(--radius-control)`), never copied values, so switching to the company's brand changes the whole site.
- Keep one accent, used for links, focus and the primary button.
- Switch to the company's brand before the site goes live.

## Don't

- Add colours, fonts or a logo to Starter for one site: that is the company's brand, added to brands-guidelines.
- Use `line` for text or as the only border of a control.
- Ship a company website on Starter.

## Reading tokens.json

`shared/templates/starter/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `font`, `typography`, `spacing`, `radius`, `motion`. `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed; `color.light.*` and `color.dark.*` hold the same names with each theme's value. Example: `color.light.bg` is `#fafafa`.
- Inverted sections: `color.inverted.light.*` is a band on a light page and `color.inverted.dark.*` a band on a dark page (references to the other theme). They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/starter/tokens.css` (custom properties), `/starter/theme.css` (Tailwind v4) and `/starter/tailwind-preset.js` (Tailwind v3).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- The UI suite's thresholds: `$extensions["com.machanigroup"]` (`headings.shortWords`, `headings.lastWordRatio`, `tapTarget` in px), read by astro-site-kit's `brand` option.
- To read a value in a script: `jq '.color.light["bg"].\$value' shared/templates/starter/tokens.json`.
