---
name: azara-beach-house
description: Azara Beach House brand rules. Use when designing, building, writing or reviewing anything for Azara Beach House: website pages and sections, CMS content, social posts, decks, documents and emails. Covers the logo, colours and contrast pairs, typefaces and heading rules, spacing, radius, motion, imagery, voice and tone, and how to read the brand's tokens.json.
---

# Azara Beach House

Use this skill for any Azara Beach House design or copy. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `companies/hospitality/azara-beach-house/` in machanigroup/brands-guidelines (palette, typography, guidelines, logos, `tokens.json`). Website: [machanigroup/azara-website](https://github.com/machanigroup/azara-website). If this skill and those files disagree, the files win; say so.

## Logo

Files are in `companies/hospitality/azara-beach-house/logo/`. SVG is the source of truth; PNG exports sit beside each SVG. Use `-light` files on light backgrounds and `-dark` files on dark ones.

| File | Use |
| --- | --- |
| `azara-beach-house-logo-full.svg` | Original artwork and artboard (#231f20). |
| `azara-beach-house-logo-full-light.svg` | For light backgrounds (light theme ink #1a1712). |
| `azara-beach-house-logo-full-dark.svg` | For dark backgrounds (cream #faf7f1). |
| `azara-beach-house-mark.svg` | The circular emblem (the site's crop). |
| `azara-beach-house-mark-light.svg` | Emblem on light backgrounds. |
| `azara-beach-house-mark-dark.svg` | Emblem on dark backgrounds (the site also uses gold #cba877). |

- The site crops the artwork to the circular emblem (viewBox 84 24 184 186) and fills it with currentColor (cream or gold).

- Never stretch, rotate, recolour (beyond the variants), outline or add effects to a logo.
- Give it clear space: no text, edges or other marks crowding it.

> [!WARNING]
> Missing artwork:
> - App icon: the site's favicon is still the Astro starter icon, not Azara artwork (not committed).
> Ask the owner for the file; never redraw a logo.

## Colour

Default theme: dark.

### Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `logo-ink` | `#231F20` | `35, 31, 32` | The emblem artwork colour (the site switches it to currentColor). |
| `gold-muted` | `#9A7A52` | `154, 122, 82` | Muted gold for rules on dark. |
| `forest` | `#1A3A2A` | `26, 58, 42` | Forest green bands. |
| `gold-glow` | `#B8976A` | `184, 151, 106` | Base of the gold glow (used at 25%). |

### Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `charcoal` | `#F5F0E8` | `245, 240, 232` | Warm cream page background. |
| `warm-black` | `#ECE3D4` | `236, 227, 212` | Raised surfaces. |
| `cream` | `#1A1712` | `26, 23, 18` | Headings (near-black ink). |
| `body` | `#241F18` | `36, 31, 24` | Body text, deep enough that faded text still passes AA. |
| `gold` | `#6B551F` | `107, 85, 31` | Solid small gold text (4.5:1 or more on cream). |
| `line` | `#1A1712` | `26, 23, 18` | Hairlines (used at low opacity). |

### Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `charcoal` | `#0A0A0A` | `10, 10, 10` | Page background (the default theme). |
| `warm-black` | `#111111` | `17, 17, 17` | Raised surfaces: cards, bands. |
| `cream` | `#FAF7F1` | `250, 247, 241` | Headings. |
| `body` | `#E0DAD0` | `224, 218, 208` | Body text. |
| `gold` | `#CBA877` | `203, 168, 119` | Gold text and accents. |
| `line` | `#FFFFFF` | `255, 255, 255` | Hairlines (used at low opacity). |

### Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `charcoal` is its background and `body` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `charcoal` | `#0A0A0A` | `10, 10, 10` | The dark theme's charcoal. |
| `warm-black` | `#111111` | `17, 17, 17` | The dark theme's warm-black. |
| `cream` | `#FAF7F1` | `250, 247, 241` | The dark theme's cream. |
| `body` | `#E0DAD0` | `224, 218, 208` | The dark theme's body. |
| `gold` | `#CBA877` | `203, 168, 119` | The dark theme's gold. |
| `line` | `#FFFFFF` | `255, 255, 255` | The dark theme's line. |

### Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `charcoal` is its background and `body` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `charcoal` | `#F5F0E8` | `245, 240, 232` | The light theme's charcoal. |
| `warm-black` | `#ECE3D4` | `236, 227, 212` | The light theme's warm-black. |
| `cream` | `#1A1712` | `26, 23, 18` | The light theme's cream. |
| `body` | `#241F18` | `36, 31, 24` | The light theme's body. |
| `gold` | `#6B551F` | `107, 85, 31` | The light theme's gold. |
| `line` | `#1A1712` | `26, 23, 18` | The light theme's line. |

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| cream | charcoal | Dark theme | 18.52:1 | AAA |
| body | charcoal | Dark theme | 14.24:1 | AAA |
| gold | charcoal | Dark theme | 8.87:1 | AAA |
| gold | warm-black | Dark theme | 8.46:1 | AAA |
| cream | charcoal | Light theme | 15.75:1 | AAA |
| body | charcoal | Light theme | 14.42:1 | AAA |
| gold | charcoal | Light theme | 6.29:1 | AA |
| gold | warm-black | Light theme | 5.61:1 | AA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Headings and display | Cormorant Garamond | Light (300) in both themes; do not bump weights in the light theme. |
| Body, navigation and labels | Jost | Body 400 at line-height 1.7. Labels use wide tracking (0.15em to 0.4em), uppercase. |

### Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Cormorant Garamond | 300 (headings), 400, 500, 600 | normal, italic (400) | [Google Fonts (self-hosted through @fontsource/cormorant-garamond)](https://fonts.google.com/specimen/Cormorant+Garamond) | SIL Open Font License 1.1 | `fonts/cormorant-garamond/` |
| Jost | 300, 400 (body), 500 | normal | [Google Fonts (self-hosted through @fontsource/jost)](https://fonts.google.com/specimen/Jost) | SIL Open Font License 1.1 | `fonts/jost/` |

### Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `serif` | `"Cormorant Garamond", Georgia, serif` |
| `sans` | `"Jost", system-ui, sans-serif` |

### Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `body-copy` | `1rem` | 1.7 | 0 | 400 | Jost body (`text-body-copy`; `text-body` is the body colour). |
| `label` | `0.75rem` | 1.6 | 0.3em | 400 | Uppercase labels and navigation (tracking-wider). |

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
| breakpoint-lg | `75rem` | Desktop starts at 1200px; every iPad gets the tablet layout. |

### Radius

| Token | Value | Use |
| --- | --- | --- |
| hairline | `2px` | Small controls. |
| card | `0.5rem` | Cards and sheets. |
| full | `9999px` | Pills, chips and the WhatsApp button. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out-expo | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals, clip reveals and drawn rules. |
| duration-reveal | `1100ms` | Fade and rise 40px. |
| duration-clip | `1000ms` | Headings rising from a mask; hero entrance. |
| duration-draw | `900ms` | Gold hairlines drawing from the left. |
| duration-ken-burns | `22s` | Hero drift to scale 1.07, alternate. |
| duration-ui | `300ms` | Hovers and control changes. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Imagery

- Cinematic photography of the house, the water and the food; hero video and Ken Burns drift.
- Text over photos sits in data-dark sections that keep the dark palette in both themes.

## Voice and tone

- Warm luxury hospitality: a beach house with a team guests name ("Chef Vikram is a star").
- Short, sensory titles: "On the Water", "Dine & Unwind". Title case for section names.
- English is the source language; Hindi translations follow the English. Brand names are never translated.

## Other rules

- Dark is the default theme; the light theme flips the same tokens.
- Tracking scale: luxury 0.15em, wide 0.2em, wider 0.3em, widest 0.4em.

## Do

- Default to the dark theme; the light theme flips the same tokens.
- Use Cormorant Garamond Light (300) for headings and Jost 400 for body in both themes.
- Keep text over photos in data-dark sections so it stays light in both themes.
- Use solid gold for small labels.

## Don't

- Bump font weights in the light theme.
- Use faded (reduced-opacity) gold text.
- Translate brand names; English is the source language.

## Reading tokens.json

`companies/hospitality/azara-beach-house/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `font`, `typography`, `spacing`, `radius`, `motion`. Fluid sizes are CSS strings (`clamp()`); `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed; `color.light.*` and `color.dark.*` hold the same names with each theme's value. Example: `color.light.charcoal` is `#f5f0e8`.
- Inverted sections: `color.inverted.light.*` is a band on a light page and `color.inverted.dark.*` a band on a dark page (references to the other theme). They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/azara-beach-house/tokens.css` (custom properties), `/azara-beach-house/theme.css` (Tailwind v4), `/azara-beach-house/tailwind-preset.js` (Tailwind v3) and `/azara-beach-house/fonts.css` (bundled fonts).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- To read a value in a script: `jq '.color.light["charcoal"].\$value' companies/hospitality/azara-beach-house/tokens.json`.
