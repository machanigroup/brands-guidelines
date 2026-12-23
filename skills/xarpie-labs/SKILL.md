---
name: xarpie-labs
description: Xarpie Labs brand rules (the CXO suite's brand, from the Website content and build guide v7). Use when designing, building, writing or reviewing anything for Xarpie Labs: website pages and sections, CMS content, social posts, decks, documents and emails. Covers the logo, colours, the accent gradient and contrast pairs, typefaces and heading rules, layout, spacing, radius, motion, imagery, voice and tone, and how to read the brand's tokens.json.
---

# Xarpie Labs

Use this skill for any Xarpie Labs design or copy. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `companies/venture-studios/xarpie-labs/` in machanigroup/brands-guidelines (palette, typography, guidelines, logos, `tokens.json`), taken from the CXO suite's Website content and build guide v7 (December 2026, slides 4 and 5) and its dark mockup. Slide 4: "Use exactly these values. Do not add new colours or fonts." Website: [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website) (www.xarpie.com). If this skill and those files disagree, the files win; say so.

## Logo

Files are in `companies/venture-studios/xarpie-labs/logo/`. SVG is the source of truth; PNG exports sit beside each SVG. Use `-light` files on light backgrounds and `-dark` files on dark ones.

| File | Use |
| --- | --- |
| `xarpie-labs-mark.svg` | The full mark: seven concentric rings, blue and graphite (ink). Above the hero headline. |
| `xarpie-labs-mark-light.svg` | The full mark on light backgrounds (graphite #121826). |
| `xarpie-labs-mark-dark.svg` | The full mark on dark backgrounds (near-white graphite, as in the dark mockup). |
| `xarpie-labs-mark-small.svg` | The small mark: three rings, for the header and footer. |
| `xarpie-labs-mark-small-light.svg` | The small mark on light backgrounds (graphite #121826). |
| `xarpie-labs-mark-small-dark.svg` | The small mark on dark backgrounds (near-white graphite). |

- The stretched, tilted infinity mark with concentric rings: blue rings in deep blue #3b5bdb in every theme, graphite rings in ink (light) or near-white (dark). Copied from the guide's mockup, never redrawn.
- Use the full mark on its own above the hero headline, and the small mark in the header.
- Clear space: the height of one ring on all sides.
- Never rotate it further, recolour (beyond the variants), stretch, outline or add effects.

> [!WARNING]
> Missing artwork:
> - Full logo (mark with the Xarpie Labs name) as SVG: the guide sets the name in type next to the mark; no lockup artwork exists.
> Ask the owner for the file; never redraw a logo.

## Colour

Default theme: light. Use exactly these colours; add none.

### Brand

The same in both themes.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `blue` | `#3B5BDB` | `59, 91, 219` | Deep blue: the mark's blue rings, the accent gradient's first stop. |
| `violet` | `#7C3AED` | `124, 58, 237` | Violet: the accent gradient's middle stop. |
| `teal` | `#0EA5A4` | `14, 165, 164` | Teal: the accent gradient's last stop. |

### Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F6F7FA` | `246, 247, 250` | Light mist: the ground of most zones. |
| `surface` | `#FFFFFF` | `255, 255, 255` | White: cards and panels. |
| `mist` | `#EEF0F4` | `238, 240, 244` | Mist: quiet panels, chips and icon wells. |
| `ink` | `#121826` | `18, 24, 38` | Ink: headings and text. |
| `mute` | `#414B5C` | `65, 75, 92` | Slate text: body copy, leads and labels. |
| `blue` | `#3B5BDB` | `59, 91, 219` | Deep blue: links, buttons, focus and selection. |
| `blue-ink` | `#3B5BDB` | `59, 91, 219` | Deep blue text: eyebrows and links. |
| `violet` | `#7C3AED` | `124, 58, 237` | Violet accents: tags and diagram strokes. |
| `teal` | `#0EA5A4` | `14, 165, 164` | Teal accents: diagram strokes, dots and icons only; never text (2.83:1 on bg). |

### Dark theme

The guide's dark mockup. The roles are the light theme's; violet and teal are lighter so they read on night.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#0B0F1D` | `11, 15, 29` | Night: the ground of most zones. |
| `surface` | `#141B30` | `20, 27, 48` | Panels: cards and panels. |
| `mist` | `#0D1326` | `13, 19, 38` | Night mist: quiet panels, chips and icon wells. |
| `ink` | `#F2F5FD` | `242, 245, 253` | Frost: headings and text. |
| `mute` | `#C3CBE0` | `195, 203, 224` | Slate text on night: body copy, leads and labels. |
| `blue` | `#5B7BFF` | `91, 123, 255` | Blue: links, buttons, focus and selection. |
| `blue-ink` | `#9FB6FF` | `159, 182, 255` | Blue text on night: eyebrows and links. |
| `violet` | `#B89CFF` | `184, 156, 255` | Violet on night: tags and diagram strokes. |
| `teal` | `#5FE0D6` | `95, 224, 214` | Teal on night: diagram strokes, dots and icons. |

### Inverted on light

The band on a light page: the guide's ink zones (Principles, the Firm, contact accents), which stay dark in both themes. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `bg` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#121826` | `18, 24, 38` | Ink: the band's ground. |
| `surface` | `#1A2236` | `26, 34, 54` | Raised ink: cards on the band. |
| `ink` | `#F2F5FD` | `242, 245, 253` | Frost: text on the band. |
| `mute` | `#C9D0DE` | `201, 208, 222` | Slate on ink: body copy on the band. |
| `blue-ink` | `#9FB3FF` | `159, 179, 255` | Blue text on ink. |
| `violet` | `#B89CFF` | `184, 156, 255` | Violet on ink. |
| `teal` | `#5FE0D6` | `95, 224, 214` | Teal on ink. |

### Inverted on dark

The band on a dark page: a deeper night than the page, so the ink zone still reads as its own band (`color.inverted.dark` in `tokens.json`).

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#070A14` | `7, 10, 20` | Deep night: the band's ground on a night page. |
| `surface` | `#10182E` | `16, 24, 46` | Raised deep night: cards on the band. |
| `ink` | `#F2F5FD` | `242, 245, 253` | Frost: text on the band. |
| `mute` | `#C3CBE0` | `195, 203, 224` | Slate on night: body copy on the band. |
| `blue-ink` | `#A9BEFF` | `169, 190, 255` | Blue text on deep night. |
| `violet` | `#B89CFF` | `184, 156, 255` | Violet on deep night. |
| `teal` | `#5FE0D6` | `95, 224, 214` | Teal on deep night. |

### Gradient

| Token | Value | Usage |
| --- | --- | --- |
| `gradient.accent` | blue `#3B5BDB` 0%, violet `#7C3AED` 55%, teal `#0EA5A4` 100%, at 90deg | Accents only: rules, the typing cursor, icon strokes, progress and the method track. Never behind text, never as a fill for a whole panel. |

In CSS: `--gradient-accent` (the `linear-gradient(90deg, ...)`) and `--gradient-accent-stops` (the stops alone, for another angle: `linear-gradient(135deg, var(--gradient-accent-stops))`). The Tailwind v3 preset names it `bg-gradient-accent`.

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text. Light teal (`#0EA5A4`) is not a text colour: 2.83:1 on bg and 3.03:1 on surface, so use it only for strokes, dots and icons beside a label in another colour. In the dark theme, a label on a blue button is night (`bg`), not frost (frost on `#5B7BFF` is 3.37:1).

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| ink | bg | Light theme | 16.55:1 | AAA |
| mute | bg | Light theme | 8.22:1 | AAA |
| blue-ink | bg | Light theme | 5.29:1 | AA |
| violet | bg | Light theme | 5.32:1 | AA |
| ink | surface | Light theme | 17.73:1 | AAA |
| mute | surface | Light theme | 8.80:1 | AAA |
| blue-ink | surface | Light theme | 5.67:1 | AA |
| violet | surface | Light theme | 5.70:1 | AA |
| ink | mist | Light theme | 15.54:1 | AAA |
| mute | mist | Light theme | 7.71:1 | AAA |
| blue-ink | mist | Light theme | 4.97:1 | AA |
| violet | mist | Light theme | 4.99:1 | AA |
| surface | blue | Light theme | 5.67:1 | AA |
| bg | blue | Dark theme | 5.20:1 | AA |
| ink | bg | Dark theme | 17.50:1 | AAA |
| mute | bg | Dark theme | 11.76:1 | AAA |
| blue-ink | bg | Dark theme | 9.64:1 | AAA |
| violet | bg | Dark theme | 8.40:1 | AAA |
| teal | bg | Dark theme | 11.92:1 | AAA |
| ink | surface | Dark theme | 15.66:1 | AAA |
| mute | surface | Dark theme | 10.53:1 | AAA |
| blue-ink | surface | Dark theme | 8.63:1 | AAA |
| violet | surface | Dark theme | 7.52:1 | AAA |
| teal | surface | Dark theme | 10.67:1 | AAA |
| ink | mist | Dark theme | 16.92:1 | AAA |
| mute | mist | Dark theme | 11.37:1 | AAA |
| blue-ink | mist | Dark theme | 9.32:1 | AAA |
| violet | mist | Dark theme | 8.12:1 | AAA |
| teal | mist | Dark theme | 11.53:1 | AAA |
| ink | bg | Inverted on light | 16.26:1 | AAA |
| mute | bg | Inverted on light | 11.45:1 | AAA |
| blue-ink | bg | Inverted on light | 8.75:1 | AAA |
| violet | bg | Inverted on light | 7.80:1 | AAA |
| teal | bg | Inverted on light | 11.08:1 | AAA |
| ink | surface | Inverted on light | 14.52:1 | AAA |
| mute | surface | Inverted on light | 10.23:1 | AAA |
| blue-ink | surface | Inverted on light | 7.82:1 | AAA |
| violet | surface | Inverted on light | 6.97:1 | AA |
| teal | surface | Inverted on light | 9.89:1 | AAA |
| ink | bg | Inverted on dark | 18.12:1 | AAA |
| mute | bg | Inverted on dark | 12.18:1 | AAA |
| blue-ink | bg | Inverted on dark | 10.82:1 | AAA |
| violet | bg | Inverted on dark | 8.69:1 | AAA |
| teal | bg | Inverted on dark | 12.35:1 | AAA |
| ink | surface | Inverted on dark | 16.15:1 | AAA |
| mute | surface | Inverted on dark | 10.85:1 | AAA |
| blue-ink | surface | Inverted on dark | 9.64:1 | AAA |
| violet | surface | Inverted on dark | 7.75:1 | AAA |
| teal | surface | Inverted on dark | 11.01:1 | AAA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Headings: H1, H2, H3 | Sora | Bold (700). H1 64-80px, H2 36-46px, H3 19-24px on desktop. |
| Body and interface | IBM Plex Sans | 15-18px; body 16px, line-height 1.6. |
| Labels, tags, eyebrows | IBM Plex Mono | Capitals, 11-12px (11.5px), 0.16em tracking. |

### Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Sora | 100-800 (variable); headings 700 | normal | [Google Fonts](https://fonts.google.com/specimen/Sora) | SIL Open Font License 1.1 | `fonts/sora/` |
| IBM Plex Sans | 100-700 (variable, width 85-100); body 400, emphasis 500-600 | normal | [Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Sans) | SIL Open Font License 1.1 | `fonts/ibm-plex-sans/` |
| IBM Plex Mono | 400, 500, 600 | normal | [Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Mono) | SIL Open Font License 1.1 | `fonts/ibm-plex-mono/` |

### Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `serif` | `Sora, "IBM Plex Sans", system-ui, sans-serif` |
| `sans` | `"IBM Plex Sans", system-ui, sans-serif` |
| `mono` | `"IBM Plex Mono", ui-monospace, Menlo, monospace` |

> [!IMPORTANT]
> `serif` is the heading slot: the group's sites set headings in `font-serif` / `var(--font-serif)`. For Xarpie Labs it holds Sora, a geometric sans, not a serif. The name stays so every heading class and rule keeps working; there is no separate `display` font.

### Type scale

Fluid sizes use `clamp()` and reach the guide's largest size on wide screens. Headings are Sora Bold, body IBM Plex Sans, labels IBM Plex Mono in capitals.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(40px, 6vw, 80px)` | 1.04 | -0.035em | 700 | Headline H1 (64-80px on desktop). |
| `display-long` | `clamp(34px, 4.4vw, 60px)` | 1.08 | -0.03em | 700 | CMS titles over 48 characters (data-long-title). |
| `title` | `clamp(28px, 3.4vw, 46px)` | 1.12 | -0.02em | 700 | Section H2 (36-46px on desktop). |
| `card-title` | `clamp(19px, 1.7vw, 24px)` | 1.25 | -0.01em | 700 | Card title H3 (19-24px). |
| `lead` | `clamp(16px, 1.3vw, 18px)` | 1.6 | 0 | 400 | The zone's optional lead line, slate text. |
| `body` | `16px` | 1.6 | 0 | 400 | Running text (15-18px). |
| `mono` | `11.5px` | 1.4 | 0.16em | 400 | Labels, eyebrows and tags, uppercase (11-12px). |

The hero punchline is Sora Bold 24-30px in ink on a near-white card.

### Headings

These rules are checked by the website's UI suite (`tests/e2e/ui/checks/wrap.ts` in [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website)) and apply to anything set in the brand's type:

- One `h1` per page. Each zone has an eyebrow (number and name, in mono capitals), one `h2` and an optional lead line.
- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- **No single word on the last line.** An `h1` or `h2` must not end on one word on its own line. The exceptions:
  - **Four-word rule:** a heading of four words or fewer may end on one word.
  - **60% rule:** a last word at least 60% as wide as the heading's widest line is allowed (a long word such as "Tutankhamun" cannot be kept company).
  - A word longer than its line, which has to break, is allowed.
  - A heading that would still need more than six lines may end on one word (browsers balance at most six lines); give long titles a smaller size instead.
  - `data-allow-orphan` opts one heading out; say why in the markup.
- A word or address longer than its line breaks (`overflow-wrap`) instead of pushing the page sideways.
- Long titles get a smaller size on phones (`data-long-title`), so they read as a heading in a few lines, not a column of single words.

## Layout

From slide 5 of the guide:

- **Grid:** at most 1200px wide (`page-max`). Three columns on desktop, two on tablet, one on phones.
- **Cards** sit in normal flow only: no absolute positioning, no rotated or stacked cards. Each card shows in full without hover.
- **Zones:** an eyebrow (number and name), one H2 and an optional lead line. The menu scrolls to a zone; no menu item opens another page.
- **Zone padding:** 104px top and bottom (`zone`), 76px on phones (`zone-mobile`).
- **Check:** no two cards overlap at 1440px or 390px wide.
- **Grounds:** light mist (`bg`) for most zones; ink (the Inverted band) for Principles, the Firm and contact accents only.

## Spacing, radius and motion

### Spacing

| Token | Value | Use |
| --- | --- | --- |
| gutter | `clamp(20px, 4vw, 40px)` | Page gutter; every zone sits inside it. |
| page-max | `1200px` | The grid's widest. |
| zone | `104px` | Zone padding, top and bottom. |
| zone-mobile | `76px` | Zone padding on phones, top and bottom. |
| tap | `2.5rem` | Minimum tap target for links below 1024px. |

### Radius

The brand is rounded now (the previous brand had no radius).

| Token | Value | Use |
| --- | --- | --- |
| card | `16px` | Cards and panels. |
| pill | `999px` | Buttons and chips. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out-expo | `cubic-bezier(0.16, 1, 0.3, 1)` | Every reveal and the link underline. |
| duration-link | `600ms` | Link underline growing from the left. |
| duration-theme | `500ms` | Theme colour change. |
| duration-reveal | `700ms` | Reveals (GSAP expo.out, 700 to 1100ms). |
| duration-hero-clip | `6s` | Hero clips change every 6 seconds; the punchline matches the clip on screen. |
| duration-type | `34ms` | The hero punchline types out about 34ms per character, with a blinking cursor. |
| duration-band | `1.8s` | Domain bands advance every 1.8 seconds once they scroll into view; a click pauses, a second click resumes. |

Reduced motion stops all motion: with `prefers-reduced-motion: reduce` the hero clips, typing, bands and reveals stop, the full punchline and every tile show at once, and content is visible without JavaScript.

## Imagery

- Hero domain clips: data network, factory line, port and warehouse hub, life-sciences lab, boardroom, analytics wall, road paving. The punchline must match the clip on screen; never name the sector on screen.
- Always a veil under text over video or photographs, so text keeps its contrast pair.
- Diagrams (the system map, the loop, the method's four rings on a track) in the brand colours and the accent gradient.

## Voice and tone

- Plain, senior, specific. Say what we do and what it changes for the client.
- **Abstract, never name:** no client names, no client figures, no case studies. Describe the capability and the outcome type.
- **No invented numbers:** every figure comes from the source deck and is approved; otherwise remove it. Illustrative figures are labelled as design intent until confirmed.
- **Domain agnostic:** the same method across logistics, healthcare, manufacturing, construction and corporate functions.
- **Length:** headline 8 words or fewer, card body 25 words or fewer, bullet 9 words or fewer.
- **Avoid:** "best-in-class", "cutting-edge", "synergy", "transformational".
- Hero punchlines are questions to the visitor (are you, do you, what if), never a claim about us.
- Sentence case for every title; mono labels are the only capitals (set by CSS).

## Other rules

- Body text is slate (`mute`) on white (`surface`) or mist (`bg`, `mist`); headings in ink.
- The gradient (blue to violet at 55% to teal) is for accents only: never behind text.
- Light teal is never text (2.83:1); it marks strokes, dots and icons.
- Never place text on a moving video without the veil.
- Selection: blue with white text. Focus: 2px solid blue, 3px offset.
- Theme: light by default; data-theme on `<html>` overrides, and the device's setting applies when none is chosen.

## Do

- Use the six guide colours in their roles: ink and slate text on light mist and white, deep blue for links and buttons, violet and teal as accents.
- Keep the gradient (blue, violet, teal) for accents: rules, the cursor, icon strokes, progress.
- Set headings in Sora Bold, body in IBM Plex Sans and labels in IBM Plex Mono capitals.
- Round cards (16px) and make buttons and chips pills.
- Give every zone an eyebrow, one H2 and an optional lead; keep cards in normal flow.
- Write plain, senior, specific copy within the length limits.

## Don't

- Add a colour or a font, or use light teal for text.
- Put the gradient behind text, or text on video without the veil.
- Rotate, stack, overlap or absolutely position cards, or hide card content behind hover.
- Name clients, quote client figures or invent numbers.
- Use "best-in-class", "cutting-edge", "synergy" or "transformational".
- Rotate the mark further, recolour, outline or add effects.

## Reading tokens.json

`companies/venture-studios/xarpie-labs/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `gradient`, `font`, `typography`, `spacing`, `radius`, `motion`. Fluid sizes are CSS strings (`clamp()`); `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed (`--color-brand-blue`, `--color-brand-violet`, `--color-brand-teal`); `color.light.*` and `color.dark.*` hold the same names with each theme's value (`--color-bg`, `--color-surface`, `--color-mist`, `--color-ink`, `--color-mute`, `--color-blue`, `--color-blue-ink`, `--color-violet`, `--color-teal`). Example: `color.light.bg` is `#f6f7fa`.
- Inverted sections: `color.inverted.light.*` is a band on a light page and `color.inverted.dark.*` a band on a dark page; both stay dark (the guide's ink zones). They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- The gradient: `gradient.accent` is a list of stops (`{ color, position }`, references to the brand colours). In CSS, `--gradient-accent` (a 90deg `linear-gradient`) and `--gradient-accent-stops` (the stops alone, for another angle); in the Tailwind v3 preset, `bg-gradient-accent`.
- Headings: `font.serif` holds Sora. It is the heading slot every brand's sites use (`font-serif`), not a serif face.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/xarpie-labs/tokens.css` (custom properties), `/xarpie-labs/theme.css` (Tailwind v4), `/xarpie-labs/tailwind-preset.js` (Tailwind v3) and `/xarpie-labs/fonts.css` (bundled fonts).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--gradient-x`, `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- To read a value in a script: `jq '.color.light["bg"].\$value' companies/venture-studios/xarpie-labs/tokens.json`.
