---
name: svasa-life
description: Svasa Life brand rules. Use when designing, building, writing or reviewing anything for Svasa Life: website pages and sections, CMS content, social posts, decks, documents and emails. Covers the logo, colours and contrast pairs, typefaces and heading rules, spacing, radius, motion, imagery, voice and tone, and how to read the brand's tokens.json.
---

# Svasa Life

Use this skill for any Svasa Life design or copy. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `companies/real-estate/svasa-life/` in machanigroup/brands-guidelines (palette, typography, guidelines, logos, `tokens.json`). Website: [machanigroup/svasa-life-website](https://github.com/machanigroup/svasa-life-website). If this skill and those files disagree, the files win; say so.

## Logo

Files are in `companies/real-estate/svasa-life/logo/`. SVG is the source of truth; PNG exports sit beside each SVG. Use `-light` files on light backgrounds and `-dark` files on dark ones.

| File | Use |
| --- | --- |
| `svasa-life-logo-full.svg` | The "svasa life" wordmark, original colour (#231f20). |
| `svasa-life-logo-full-light.svg` | For light backgrounds. |
| `svasa-life-logo-full-dark.svg` | For dark backgrounds (white, the dark theme's ink). |
| `svasa-life-mark.svg` | The S from the wordmark (the site's favicon). |
| `svasa-life-mark-light.svg` | The S on light backgrounds. |
| `svasa-life-mark-dark.svg` | The S on dark backgrounds. |

- The wordmark artwork is taken from svasa-homes-website (public/logo/svasalife.svg), the same geometry svasa-life-website draws inline (src/lib/brand/logo.ts).

- Never stretch, rotate, recolour (beyond the variants), outline or add effects to a logo.
- Give it clear space: no text, edges or other marks crowding it.

## Colour

Default theme: light.

### Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `logo-ink` | `#231F20` | `35, 31, 32` | The wordmark's artwork colour (svasalife.svg). |
| `mark-ink` | `#222222` | `34, 34, 34` | The S mark on light backgrounds (favicon). |
| `mark-ink-dark` | `#F2EFE9` | `242, 239, 233` | The S mark on dark backgrounds (favicon). |

### Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#FFFFFF` | `255, 255, 255` | Page background. |
| `ink` | `#000000` | `0, 0, 0` | Text and headings. |
| `muted` | `#666666` | `102, 102, 102` | Secondary text, meta, bylines (6.0:1). |
| `slate` | `#1F1F1F` | `31, 31, 31` | Dark panels. |
| `veil` | `#858687` | `133, 134, 135` | Menu overlay veil. |
| `hairline` | `#E5E5E5` | `229, 229, 229` | Rules and dividers. |
| `footer` | `#F5F5F5` | `245, 245, 245` | Footer background. |
| `footer-muted` | `#5C5C5C` | `92, 92, 92` | Footer secondary text. |
| `bar` | `#FFFFFF` | `255, 255, 255` | Bottom bar background. |
| `bar-edge` | `#D4D4D4` | `212, 212, 212` | Bottom bar border. |

### Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#0D0D0D` | `13, 13, 13` | Page background. |
| `ink` | `#FFFFFF` | `255, 255, 255` | Text and headings. |
| `muted` | `#A6A6A6` | `166, 166, 166` | Secondary text (7.9:1). |
| `slate` | `#1A1A1A` | `26, 26, 26` | Dark panels. |
| `veil` | `#1C1C1C` | `28, 28, 28` | Menu overlay veil. |
| `hairline` | `#2B2B2B` | `43, 43, 43` | Rules and dividers. |
| `footer` | `#050505` | `5, 5, 5` | Footer background. |
| `footer-muted` | `#A6A6A6` | `166, 166, 166` | Footer secondary text. |
| `bar` | `#141414` | `20, 20, 20` | Bottom bar background. |
| `bar-edge` | `#2B2B2B` | `43, 43, 43` | Bottom bar border. |

### Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `paper` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#0D0D0D` | `13, 13, 13` | The dark theme's paper. |
| `ink` | `#FFFFFF` | `255, 255, 255` | The dark theme's ink. |
| `muted` | `#A6A6A6` | `166, 166, 166` | The dark theme's muted. |
| `hairline` | `#2B2B2B` | `43, 43, 43` | The dark theme's hairline. |

### Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `paper` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#FFFFFF` | `255, 255, 255` | The light theme's paper. |
| `ink` | `#000000` | `0, 0, 0` | The light theme's ink. |
| `muted` | `#666666` | `102, 102, 102` | The light theme's muted. |
| `hairline` | `#E5E5E5` | `229, 229, 229` | The light theme's hairline. |

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| ink | paper | Light theme | 21.00:1 | AAA |
| muted | paper | Light theme | 5.74:1 | AA |
| footer-muted | footer | Light theme | 6.13:1 | AA |
| ink | paper | Dark theme | 19.44:1 | AAA |
| muted | paper | Dark theme | 7.98:1 | AAA |
| footer-muted | footer | Dark theme | 8.37:1 | AAA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Display, headlines, pull quotes | EB Garamond | The family name on the site is "EB Garamond Variable". |
| Body and interface | Roboto | Body is Roboto Light (300) at 15px. Only Latin and Latin Extended are loaded on the site. |

### Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| EB Garamond | 400-800 (variable) | normal, italic | [Google Fonts (self-hosted on the site through Fontsource)](https://fonts.google.com/specimen/EB+Garamond) | SIL Open Font License 1.1 | `fonts/eb-garamond/` |
| Roboto | 300, 400 | normal, italic (300) | [Google Fonts (self-hosted through Fontsource)](https://fonts.google.com/specimen/Roboto) | SIL Open Font License 1.1 | `fonts/roboto/` |

### Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `sans` | `"Roboto", ui-sans-serif, system-ui, sans-serif` |
| `serif` | `"EB Garamond Variable", "EB Garamond", ui-serif, Georgia, serif` |

### Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens. Headlines and article titles are EB Garamond, sized per section in the website's designs; there is no shared display size yet.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `body` | `15px` | 1.6 | 0 | 300 | Running text, Roboto Light. |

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
| breakpoint-m | `750px` | Phone to tablet (the original theme's breakpoints). |
| breakpoint-t | `900px` | Tablet. |
| breakpoint-d | `1100px` | Small desktop. |

### Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Photos, cards and panels. |
| sm | `4px` | Small inputs. |
| chip | `10px` | Chips and buttons. |
| full | `999px` | Pills and round controls. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| ease | `cubic-bezier(0.22, 1, 0.36, 1)` | --ease-svasa: every reveal and hover. |
| duration-fast | `300ms` | Hovers. |
| duration-theme | `350ms` | Theme crossfade, only while the reader switches themes. |
| duration-base | `600ms` | Reveals. |
| duration-slow | `1200ms` | Hero and image reveals. |
| duration-reduced | `0.01ms` | prefers-reduced-motion. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Imagery

- Photography leads: full-bleed features, artworks shown whole, credited every time.
- Images fade in as they load; never animate a photo's colour.
- Overlays on photos use a 45% (light) or 55% (dark) veil so text reads.

## Voice and tone

- Tagline: "Inspiring people, places, and ideas". Svasa Life is the lifestyle magazine of the Svasa brand.
- Editorial and curious: art, design, architecture, craft and culture, written as features and interviews.
- Credits are part of the voice: "Words by <name>." and "Image courtesy <source>." close a story.
- Titles may be long and descriptive, in title case as written by the author; keep the author's wording.

## Other rules

- Dark mode is a class on <html> (`dark`), set before first paint.
- Focus: 1px solid currentColor, 3px offset.

## Do

- Set headlines in EB Garamond and running text in Roboto Light (300).
- Credit every story and image ("Words by", "Image courtesy").
- Keep text true black on white (or white on near-black) with one grey for secondary text.
- Draw the wordmark in currentColor so it follows the theme.

## Don't

- Introduce accent colours: the magazine is monochrome and lets the photographs carry colour.
- Rewrite an author's title or wording.
- Set body text in the serif.

## Reading tokens.json

`companies/real-estate/svasa-life/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `font`, `typography`, `spacing`, `radius`, `motion`. Fluid sizes are CSS strings (`clamp()`); `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed; `color.light.*` and `color.dark.*` hold the same names with each theme's value. Example: `color.light.paper` is `#ffffff`.
- Inverted sections: `color.inverted.light.*` is a band on a light page and `color.inverted.dark.*` a band on a dark page (references to the other theme). They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/svasa-life/tokens.css` (custom properties), `/svasa-life/theme.css` (Tailwind v4), `/svasa-life/tailwind-preset.js` (Tailwind v3) and `/svasa-life/fonts.css` (bundled fonts).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- To read a value in a script: `jq '.color.light["paper"].\$value' companies/real-estate/svasa-life/tokens.json`.
