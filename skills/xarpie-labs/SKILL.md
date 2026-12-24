---
name: xarpie-labs
description: Xarpie Labs brand rules. Use when designing, building, writing or reviewing anything for Xarpie Labs: website pages and sections, CMS content, social posts, decks, documents and emails. Covers the logo, colours and contrast pairs, typefaces and heading rules, spacing, radius, motion, imagery, voice and tone, and how to read the brand's tokens.json.
---

# Xarpie Labs

Use this skill for any Xarpie Labs design or copy. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `companies/venture-studios/xarpie-labs/` in machanigroup/brands-guidelines (palette, typography, guidelines, logos, `tokens.json`). Website: [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website) (www.xarpie.com). If this skill and those files disagree, the files win; say so.

## Logo

Files are in `companies/venture-studios/xarpie-labs/logo/`. SVG is the source of truth; PNG exports sit beside each SVG. Use `-light` files on light backgrounds and `-dark` files on dark ones.

| File | Use |
| --- | --- |
| `xarpie-labs-mark.svg` | The infinity loops (from xarpie.com's favicon), in ink. |
| `xarpie-labs-mark-light.svg` | On light backgrounds (ink #05070c). |
| `xarpie-labs-mark-dark.svg` | On dark backgrounds (frost #edeff4). |

- The mark is the original infinity loops from xarpie.com's favicon (src/lib/mark.ts, a 16 by 16 grid); the site draws it in the current text colour.

- Never stretch, rotate, recolour (beyond the variants), outline or add effects to a logo.
- Give it clear space: no text, edges or other marks crowding it.

> [!WARNING]
> Missing artwork:
> - Full logo (mark with the Xarpie name) as SVG: the site sets the name in type next to the mark; no lockup artwork exists in the repository.
> Ask the owner for the file; never redraw a logo.

## Colour

Default theme: light.

### Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `blue` | `#1F55FF` | `31, 85, 255` | The one electric blue. |
| `violet` | `#7C3AED` | `124, 58, 237` | Accent from the CXO suite's guide v7: strokes, rules and diagram accents beside the blue; never a second primary. |
| `teal` | `#0EA5A4` | `14, 165, 164` | Accent from the CXO suite's guide v7: strokes and diagram accents only (2.9:1 on paper, so never text). |

### Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F7F8FA` | `247, 248, 250` | Paper: page background. |
| `surface` | `#EEF0F4` | `238, 240, 244` | Raised areas. |
| `ink` | `#05070C` | `5, 7, 12` | Text. |
| `mute` | `#4F5564` | `79, 85, 100` | Secondary text and mono labels. |
| `blue` | `#1F55FF` | `31, 85, 255` | Links, selection, focus. |
| `blue-ink` | `#1F55FF` | `31, 85, 255` | Blue text. |
| `violet` | `#7C3AED` | `124, 58, 237` | Violet accent on paper; may be text (5.4:1). |
| `teal` | `#0EA5A4` | `14, 165, 164` | Teal accent on paper: strokes and fills only, never text. |

### Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#030407` | `3, 4, 7` | Night: page background. |
| `surface` | `#0A0C12` | `10, 12, 18` | Raised areas. |
| `ink` | `#EDEFF4` | `237, 239, 244` | Frost: text. |
| `mute` | `#9198A8` | `145, 152, 168` | Secondary text and mono labels. |
| `blue` | `#2E6BFF` | `46, 107, 255` | Links underline, selection, focus. |
| `blue-ink` | `#8FB0FF` | `143, 176, 255` | Blue text on night. |
| `violet` | `#B89CFF` | `184, 156, 255` | Violet accent on night; may be text. |
| `teal` | `#5FE0D6` | `95, 224, 214` | Teal accent on night; may be text. |

### Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `bg` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#030407` | `3, 4, 7` | The dark theme's bg. |
| `surface` | `#0A0C12` | `10, 12, 18` | The dark theme's surface. |
| `ink` | `#EDEFF4` | `237, 239, 244` | The dark theme's ink. |
| `mute` | `#9198A8` | `145, 152, 168` | The dark theme's mute. |
| `blue-ink` | `#8FB0FF` | `143, 176, 255` | The dark theme's blue-ink. |

### Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `bg` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F7F8FA` | `247, 248, 250` | The light theme's bg. |
| `surface` | `#EEF0F4` | `238, 240, 244` | The light theme's surface. |
| `ink` | `#05070C` | `5, 7, 12` | The light theme's ink. |
| `mute` | `#4F5564` | `79, 85, 100` | The light theme's mute. |
| `blue-ink` | `#1F55FF` | `31, 85, 255` | The light theme's blue-ink. |

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| ink | bg | Light theme | 18.96:1 | AAA |
| mute | bg | Light theme | 7.02:1 | AAA |
| blue-ink | bg | Light theme | 5.20:1 | AA |
| ink | bg | Dark theme | 17.82:1 | AAA |
| mute | bg | Dark theme | 7.09:1 | AAA |
| blue-ink | bg | Dark theme | 9.59:1 | AAA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Speaks: headings and display | Newsreader | Light serif, letter-spacing -0.02em, line-height 1.02. |
| Explains: body and interface | Familjen Grotesk | Body 17px, line-height 1.6. |
| Labels: kickers, metadata | JetBrains Mono | 11.5px, 0.12em tracking, uppercase, mute colour. |

### Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Newsreader | 200-500 used (headings 300), optical size 6-72 | normal | [Google Fonts](https://fonts.google.com/specimen/Newsreader) | SIL Open Font License 1.1 | `fonts/newsreader/` |
| Familjen Grotesk | 400-700 | normal | [Google Fonts](https://fonts.google.com/specimen/Familjen+Grotesk) | SIL Open Font License 1.1 | `fonts/familjen-grotesk/` |
| JetBrains Mono | 400, 500 | normal | [Google Fonts](https://fonts.google.com/specimen/JetBrains+Mono) | SIL Open Font License 1.1 | `fonts/jetbrains-mono/` |

### Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `serif` | `"Newsreader", Georgia, serif` |
| `sans` | `"Familjen Grotesk", system-ui, sans-serif` |
| `mono` | `"JetBrains Mono", ui-monospace, monospace` |

### Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(52px, 7.6vw, 112px)` | 0.98 | -0.025em | 300 | Page titles (t-display). |
| `display-long` | `clamp(36px, 4.6vw, 68px)` | 1.04 | -0.025em | 300 | CMS titles over 48 characters (data-long-title). |
| `title` | `clamp(36px, 4.6vw, 64px)` | 1.02 | -0.02em | 300 | Section titles (t-title). |
| `lead` | `clamp(18px, 1.5vw, 21px)` | 1.5 | 0 | 400 | Leads, mute colour. |
| `body` | `17px` | 1.6 | 0 | 400 | Running text. |
| `mono` | `11.5px` | 1.4 | 0.12em | 400 | Labels, uppercase. |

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
| gutter | `clamp(20px, 4.5vw, 64px)` | Page gutter; every section sits inside it. |
| tap | `2.5rem` | Minimum tap target for links below 1024px. |

### Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Everything. No rounded corners, no boxes for their own sake: structure comes from hairlines and type. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out-expo | `cubic-bezier(0.16, 1, 0.3, 1)` | Every reveal and the link underline. |
| duration-link | `600ms` | Link underline growing from the left. |
| duration-theme | `500ms` | Theme colour change. |
| duration-reveal | `700ms` | Reveals (GSAP expo.out, 700 to 1100ms). |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Imagery

- Diagrams, lines and type before photographs; hairlines (ink at 10-11%) structure the page.
- Glass panels (80% bg with 16px blur) only for bars over content.

## Voice and tone

- Declarative and evidence-led: "Build or buy is a question of evidence, not preference." "The foundation decides whether the intelligence works."
- Short sentences, no hype words. Claims are backed by a case or a number.
- Sentence case for every title; mono labels are the only capitals (set by CSS).

## Other rules

- Selection: blue with white text. Focus: 2px solid blue, 3px offset.
- Theme: system by default; data-theme on <html> overrides.

## Do

- Use black, blue and white: paper and ink in light, night and frost in dark, one electric blue.
- Let Newsreader Light speak (headings), Familjen Grotesk explain (body) and JetBrains Mono label.
- Build structure from hairlines and type.
- Write declarative, evidence-led sentences in sentence case.

## Don't

- Round corners or draw boxes for their own sake.
- Add a second accent colour.
- Use hype words or claims without a case or a number.

## Reading tokens.json

`companies/venture-studios/xarpie-labs/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `font`, `typography`, `spacing`, `radius`, `motion`. Fluid sizes are CSS strings (`clamp()`); `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed; `color.light.*` and `color.dark.*` hold the same names with each theme's value. Example: `color.light.bg` is `#f7f8fa`.
- Inverted sections: `color.inverted.light.*` is a band on a light page and `color.inverted.dark.*` a band on a dark page (references to the other theme). They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/xarpie-labs/tokens.css` (custom properties), `/xarpie-labs/theme.css` (Tailwind v4), `/xarpie-labs/tailwind-preset.js` (Tailwind v3) and `/xarpie-labs/fonts.css` (bundled fonts).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- To read a value in a script: `jq '.color.light["bg"].\$value' companies/venture-studios/xarpie-labs/tokens.json`.
