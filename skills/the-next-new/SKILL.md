---
name: the-next-new
description: The Next New brand rules. Use when designing, building, writing or reviewing anything for The Next New, Machani Group's AI venture studio: website pages and sections, CMS content, social posts, decks, documents and emails. Covers the logo, colours and contrast pairs, typefaces and heading rules, the grid, spacing, radius, motion, imagery, voice and tone, and how to read the brand's tokens.json.
---

# The Next New

Use this skill for any The Next New design or copy. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `companies/venture-studios/the-next-new/` in machanigroup/brands-guidelines (palette, typography, guidelines, logos, `tokens.json`). Website: [machanigroup/the-next-new-website](https://github.com/machanigroup/the-next-new-website) (thenextnew.com). If this skill and those files disagree, the files win; say so.

## Logo

Files are in `companies/venture-studios/the-next-new/logo/`. SVG is the source of truth; PNG exports sit beside each SVG. Use `-light` files on light backgrounds and `-dark` files on dark ones.

| File | Use |
| --- | --- |
| [`the-next-new-logo-full.svg`](../../companies/venture-studios/the-next-new/logo/the-next-new-logo-full.svg) | The jointed N and the wordmark, in text colour (#0d100e). |
| [`the-next-new-logo-full-light.svg`](../../companies/venture-studios/the-next-new/logo/the-next-new-logo-full-light.svg) | On light backgrounds (fg #0d100e). |
| [`the-next-new-logo-full-dark.svg`](../../companies/venture-studios/the-next-new/logo/the-next-new-logo-full-dark.svg) | On dark backgrounds (fg #eef1ec). |
| [`the-next-new-mark.svg`](../../companies/venture-studios/the-next-new/logo/the-next-new-mark.svg) | The jointed N alone, in text colour: favicons, the phone bar, small spaces. |
| [`the-next-new-mark-light.svg`](../../companies/venture-studios/the-next-new/logo/the-next-new-mark-light.svg) | On light backgrounds (fg #0d100e). |
| [`the-next-new-mark-dark.svg`](../../companies/venture-studios/the-next-new/logo/the-next-new-mark-dark.svg) | On dark backgrounds (fg #eef1ec). |

- The mark is an N made of two identical halves, the founder and the investor, joined by a round connector. The wordmark "The Next New" is set in Geist 500 and outlined, one path per letter. Both come from the website's `public/brand/` and `src/data/logo.ts`; the site draws them in the current text colour.
- The logo is new with this website; the full logo kit (app icon, social images, usage guide) is still waiting for sign-off.

- Never stretch, rotate, recolour (beyond the variants), outline or add effects to a logo.
- Give it clear space: no text, edges or other marks crowding it.
- Never redraw the Machani Group logo next to it; use the group's own files.

## Colour

Default theme: light. Light, dark and the device's setting (System).

### Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `green` | `#0A7A4B` | `10, 122, 75` | The electric green, the one accent. |

### Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F6F7F4` | `246, 247, 244` | Bone: page background. |
| `surface` | `#EAECE6` | `234, 236, 230` | Raised areas, cards and the Regalium band. |
| `fg` | `#0D100E` | `13, 16, 14` | Text and solid buttons. |
| `muted` | `#5B615C` | `91, 97, 92` | Secondary text, labels and figures’ captions. |
| `line` | `#DADFD7` | `218, 223, 215` | Hairlines and rules between items. |
| `accent` | `#0A7A4B` | `10, 122, 75` | The electric green: the news strip, the main button, rules that lead a row. |
| `accent-fg` | `#FFFFFF` | `255, 255, 255` | Text on the green. |

### Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#0A0C0B` | `10, 12, 11` | Night: page background. |
| `surface` | `#151816` | `21, 24, 22` | Raised areas, cards and the Regalium band. |
| `fg` | `#EEF1EC` | `238, 241, 236` | Text and solid buttons. |
| `muted` | `#959B95` | `149, 155, 149` | Secondary text, labels and figures’ captions. |
| `line` | `#262A27` | `38, 42, 39` | Hairlines and rules between items. |
| `accent` | `#3DDC97` | `61, 220, 151` | The electric green, brighter on night. |
| `accent-fg` | `#0A0C0B` | `10, 12, 11` | Text on the green. |

### Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `bg` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#0A0C0B` | `10, 12, 11` | The dark theme's bg. |
| `surface` | `#151816` | `21, 24, 22` | The dark theme's surface. |
| `fg` | `#EEF1EC` | `238, 241, 236` | The dark theme's fg. |
| `muted` | `#959B95` | `149, 155, 149` | The dark theme's muted. |
| `line` | `#262A27` | `38, 42, 39` | The dark theme's line. |
| `accent` | `#3DDC97` | `61, 220, 151` | The dark theme's accent. |
| `accent-fg` | `#0A0C0B` | `10, 12, 11` | The dark theme's accent-fg. |

### Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `bg` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F6F7F4` | `246, 247, 244` | The light theme's bg. |
| `surface` | `#EAECE6` | `234, 236, 230` | The light theme's surface. |
| `fg` | `#0D100E` | `13, 16, 14` | The light theme's fg. |
| `muted` | `#5B615C` | `91, 97, 92` | The light theme's muted. |
| `line` | `#DADFD7` | `218, 223, 215` | The light theme's line. |
| `accent` | `#0A7A4B` | `10, 122, 75` | The light theme's accent. |
| `accent-fg` | `#FFFFFF` | `255, 255, 255` | The light theme's accent-fg. |

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| fg | bg | Light theme | 17.79:1 | AAA |
| muted | bg | Light theme | 5.90:1 | AA |
| accent | bg | Light theme | 5.01:1 | AA |
| muted | surface | Light theme | 5.33:1 | AA |
| accent-fg | accent | Light theme | 5.39:1 | AA |
| fg | bg | Dark theme | 17.22:1 | AAA |
| muted | bg | Dark theme | 6.91:1 | AA |
| accent | bg | Dark theme | 11.10:1 | AAA |
| muted | surface | Dark theme | 6.30:1 | AA |
| accent-fg | accent | Dark theme | 11.10:1 | AAA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Everything: display, headings, body and interface | Hanken Grotesk | Display and titles at 500 with tight tracking (-0.045em to -0.035em); body 16px at 400. |
| Technical labels | Geist Mono | Rare; numbers in code. |

### Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Hanken Grotesk | 400, 500 used (variable 100-900) | normal | [Google Fonts](https://fonts.google.com/specimen/Hanken+Grotesk) | SIL Open Font License 1.1 | [`fonts/hanken-grotesk/`](../../companies/venture-studios/the-next-new/typography/fonts/hanken-grotesk/) |
| Geist Mono | 400-600 | normal | [Google Fonts](https://fonts.google.com/specimen/Geist+Mono) | SIL Open Font License 1.1 | [`fonts/geist-mono/`](../../companies/venture-studios/the-next-new/typography/fonts/geist-mono/) |

### Font stacks

| Name | Stack |
| --- | --- |
| `sans` | `"Hanken Grotesk", system-ui, sans-serif` |
| `mono` | `"Geist Mono", ui-monospace, monospace` |

### Type scale

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(3rem, 7.4vw, 7.25rem)` | 0.95 | -0.045em | 500 | The page's h1. |
| `equation` | `clamp(2.5rem, 6.2vw, 6rem)` | 1.02 | -0.045em | 500 | The how-it-works equation (Founders + The Next New + Machani Group = a company). |
| `title` | `clamp(2rem, 3.4vw, 3rem)` | 1.05 | -0.035em | 500 | Section titles (h2). |
| `lede` | `clamp(1.5rem, 2.5vw, 2.25rem)` | 1.22 | -0.025em | 400 | Large statements under a title. |
| `figure` | `clamp(2.25rem, 4vw, 3.75rem)` | 1 | -0.045em | 400 | Figures (8, 7,000+, 104,032). |
| `body` | `1rem` | 1.5 | 0 | 400 | Running text. |
| `label` | `0.8125rem` | 1.4 | 0.01em | 400 | Labels and metadata, in muted. |

### Headings

- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- **No single word on the last line.** An `h1` or `h2` must not end on one word on its own line. The exceptions:
  - **Four-word rule:** a heading of four words or fewer may end on one word.
  - **60% rule:** a last word at least 60% as wide as the heading's widest line is allowed.
  - A word longer than its line, which has to break, is allowed.
  - `data-allow-orphan` opts one heading out; say why in the markup.
- A word or address longer than its line breaks (`overflow-wrap`) instead of pushing the page sideways.

## Grid, spacing, radius and motion

- A 12-column grid, max 1440px wide: 20px side margins and 20px gaps on phones, 40px margins and 24px gaps from 768px. Every block starts on a column line: four-up rows on columns 1, 4, 7 and 10; three-up on 1, 5 and 9; halves on 1 and 7.
- Section titles start on the left margin; a link beside a title ends on the right margin, on the title's baseline.
- Every gap between sections is the same (`spacing.section`); full-width bands sit flush and carry the same space inside.

### Spacing

| Token | Value | Use |
| --- | --- | --- |
| gutter | `1.25rem` | Page side margin on phones. |
| gutter-wide | `2.5rem` | Page side margin from 768px. |
| gap | `1.5rem` | Gap between the 12 grid columns from 768px (1.25rem on phones). |
| section | `clamp(5.5rem, 10vw, 9rem)` | Space between sections: 144px on desktop, 88px on phones. |
| sub | `clamp(4.5rem, 7vw, 6.5rem)` | Space between parts inside a section. |
| inset | `clamp(1.5rem, 3vw, 2.5rem)` | Text inset inside cards and over media: 24px, 40px from 768px. |
| wide | `90rem` | The widest the page gets (1440px). |
| tap | `2.75rem` | Buttons and pills (the UI suite requires 40px on phones). |

### Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Photos, films, cards and bands. |
| tile | `1.25rem` | Tiles in the phone menu. |
| full | `9999px` | Pills, the phone bar and round buttons. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals, zooms, the menu and the logo letters. |
| ease-in-out | `cubic-bezier(0.65, 0, 0.35, 1)` | The splash mark flying to the header. |
| duration-fast | `200ms` | Hover and colour changes. |
| duration-menu | `350ms` | The phone menu opening. |
| duration-reveal | `900ms` | Blocks rising in as they arrive. |
| duration-step | `7000ms` | Each how-it-works step before the next. |

Every animation respects `prefers-reduced-motion: reduce`.

## Imagery

- Real people and real work: the studio's own film and photographs of its teams, programmes and products. Stock footage only where the studio has none, and never presented as the studio's own.
- Photos and films run edge to edge in their grid columns, square-cornered, no frames or shadows.
- Leadership portraits in greyscale.

## Voice and tone

- Plain and factual, written for investors and partners first: what the studio builds, with whom, and the numbers behind it ("8 ventures", "7,000+ AI engineers trained").
- Short declarative sentences. No hype words, no claims, dates or figures the studio has not published.
- Sentence case for every title and button.

## Do

- Use bone, ink and one electric green: green for the news strip, the main call to action and the rule that leads a row.
- Set everything in Hanken Grotesk; let size and tracking make the hierarchy.
- Put every block on the 12-column grid and keep the gaps between sections equal.
- Use the studio's own facts and figures, as published.

## Don't

- Add a second accent colour or tint the green.
- Round photos or cards, or add shadows and gradients.
- Invent claims, dates, figures or quotes.
- Put text in green on green or below the contrast pairs above.

## Reading tokens.json

`companies/venture-studios/the-next-new/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `font`, `typography`, `spacing`, `radius`, `motion`. Fluid sizes are CSS strings (`clamp()`); `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed; `color.light.*` and `color.dark.*` hold the same names with each theme's value. Example: `color.light.accent` is `#0a7a4b`.
- Inverted sections: `color.inverted.light.*` is a band on a light page and `color.inverted.dark.*` a band on a dark page (references to the other theme). They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/the-next-new/tokens.css` (custom properties), `/the-next-new/theme.css` (Tailwind v4), `/the-next-new/tailwind-preset.js` (Tailwind v3) and `/the-next-new/fonts.css` (bundled fonts).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- To read a value in a script: `jq '.color.light["accent"].\$value' companies/venture-studios/the-next-new/tokens.json`.
