---
name: machanigroup
description: Machani Group brand rules. Use when designing, building, writing or reviewing anything for Machani Group: website pages and sections, CMS content, social posts, decks, documents and emails. Covers the logo, colours and contrast pairs, typefaces and heading rules, spacing, radius, motion, imagery, voice and tone, and how to read the brand's tokens.json.
---

# Machani Group

Use this skill for any Machani Group design or copy. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `group/` in machanigroup/brands-guidelines (palette, typography, guidelines, logos, `tokens.json`). Website: [machanigroup/machanigroup-website](https://github.com/machanigroup/machanigroup-website) (machanigroup.com). If this skill and those files disagree, the files win; say so.

## Logo

Files are in `group/logo/`. SVG is the source of truth; PNG exports sit beside each SVG. Use `-light` files on light backgrounds and `-dark` files on dark ones.

| File | Use |
| --- | --- |
| `machanigroup-logo-full.svg` | Original artwork and colours (white lettering), cropped to the logo as the site does. |
| `machanigroup-logo-full-dark.svg` | For dark backgrounds: the original colours (the lettering is white). |
| `machanigroup-logo-full-light.svg` | For light backgrounds: white lettering switched to black. Derived here; confirm with the owner. |
| `machanigroup-app-icon.svg` | The full logo centred in a square, as the site's favicon (the owner's choice: the icon keeps the lettering). |

- Never stretch, rotate, recolour (beyond the variants), outline or add effects to a logo.
- Give it clear space: no text, edges or other marks crowding it.

## Colour

Default theme: dark.

### Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `logo-blue` | `#115B78` | `17, 91, 120` | The logo's blue. Accent on eggshell (6.3:1). |
| `logo-blue-deep` | `#004057` | `0, 64, 87` | Logo shape only. |
| `logo-yellow` | `#FBDC7C` | `251, 220, 124` | The logo's pebble. Tool outlines in development mode only; never text. |
| `logo-green` | `#7E8D3E` | `126, 141, 62` | Logo shape; legacy-business text on black (5.8:1). |
| `logo-green-deep` | `#435122` | `67, 81, 34` | Logo shape; legacy-business text on eggshell (7.2:1). |
| `logo-grey` | `#96989B` | `150, 152, 155` | Logo lettering detail only. |

### Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#F0EAD6` | `240, 234, 214` | Eggshell page background. |
| `fg` | `#000000` | `0, 0, 0` | All text and rules. |
| `accent` | `#115B78` | `17, 91, 120` | The menu's industry headings, links that need colour. |
| `legacy` | `#435122` | `67, 81, 34` | The businesses that built the group, in the home headline. |

### Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#000000` | `0, 0, 0` | Black page background. |
| `fg` | `#FFFFFF` | `255, 255, 255` | All text and rules. |
| `accent` | `#4D9CBD` | `77, 156, 189` | Lighter tint of the logo blue, readable on black (6.8:1). |
| `legacy` | `#7E8D3E` | `126, 141, 62` | The businesses that built the group, in the home headline. |

### Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `canvas` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#000000` | `0, 0, 0` | The dark theme's canvas. |
| `fg` | `#FFFFFF` | `255, 255, 255` | The dark theme's fg. |
| `accent` | `#4D9CBD` | `77, 156, 189` | The dark theme's accent. |
| `legacy` | `#7E8D3E` | `126, 141, 62` | The dark theme's legacy. |

### Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `canvas` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#F0EAD6` | `240, 234, 214` | The light theme's canvas. |
| `fg` | `#000000` | `0, 0, 0` | The light theme's fg. |
| `accent` | `#115B78` | `17, 91, 120` | The light theme's accent. |
| `legacy` | `#435122` | `67, 81, 34` | The light theme's legacy. |

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| fg | canvas | Light theme | 17.45:1 | AAA |
| accent | canvas | Light theme | 6.25:1 | AA |
| legacy | canvas | Light theme | 7.15:1 | AAA |
| fg | canvas | Dark theme | 21.00:1 | AAA |
| accent | canvas | Dark theme | 6.81:1 | AA |
| legacy | canvas | Dark theme | 5.77:1 | AA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Display and body | Figtree | Its soft, open shapes sit closest to the rounded wordmark. Display: weight 600, letter-spacing -0.035em, line-height 0.95. Fallback: "Figtree Fallback" (Arial or Roboto with size-adjust 101.53%, ascent 93.57%, descent 24.62%, line gap 0%) so text does not reflow. The package's `machanigroup/fonts.css` ships this face. |
| Code (rich text only) | System monospace | Never used for display or labels. |

### Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Figtree | 300-800 (variable) | normal, italic | [Google Fonts](https://fonts.google.com/specimen/Figtree) | SIL Open Font License 1.1 | `fonts/figtree/` |
| System monospace | 400 | normal | System (ui-monospace, SFMono-Regular, Menlo) | n/a | Not redistributable: get it from the source |

### Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `sans` | `"Figtree", "Figtree Fallback", system-ui, sans-serif` |
| `mono` | `ui-monospace, SFMono-Regular, Menlo, monospace` |

### Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `title-phone` | `clamp(2.25rem, min(12vw, 7svh), 3.5rem)` | 0.95 | -0.035em | 600 | Every page title on phones, the menu's sections and the history's years. |
| `title-phone-long` | `clamp(1.75rem, min(8.5vw, 5svh), 2.5rem)` | 0.95 | -0.035em | 600 | Long titles (data-long-title) on phones. |
| `rich-h1` | `2rem` | 1.05 | -0.035em | 600 | Headings inside CMS rich text. |
| `story-body` | `1.125rem` | 1.7 | 0 | 400 | Story text on phones, 40rem measure, 80% of fg. |
| `story-body-md` | `1.25rem` | 1.7 | 0 | 400 | Story text from 768px. |
| `caption` | `0.875rem` | 1.5 | 0 | 400 | Captions and sources, 60% of fg. |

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
| margin | `24px` | Page side margin on phones. |
| margin-md | `40px` | Page side margin from 768px. |
| gap | `clamp(8px, 1vw, 14px)` | Gallery and grid gap. |
| band | `4rem` | Section band padding on phones. |
| band-md | `6rem` | Section band padding from 768px. |
| measure | `40rem` | Reading measure (about 70 characters). |
| top-phone | `max(3.5rem, calc(env(safe-area-inset-top) + 1.25rem))` | Room above a page title on phones. |

### Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Everything: tiles, photos, bands, fields. |
| full | `9999px` | Dots and round controls only. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out | `ease-out` | The arrival veil fade. |
| ease-expo-out | `cubic-bezier(0.16, 1, 0.3, 1)` | GSAP expo.out: reveals and the splash glide. |
| ease-power3-out | `cubic-bezier(0.215, 0.61, 0.355, 1)` | GSAP power3.out: lettering rising. |
| duration-veil | `600ms` | Page arrival fade. |
| duration-short | `500ms` | Menu and tile changes. |
| duration-long | `1100ms` | Splash and hero moves. |
| duration-reduced | `1ms` | prefers-reduced-motion: everything finishes at once. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Imagery

- Monochrome site: the only colour is the logo and its blue. Photos carry the colour.
- Each company tile's first photo shows what the company does today; archive photographs carry their printed captions and dates.
- Photos are cropped to their tile (4:5 in galleries) with a focus point; never stretched.

## Voice and tone

- Tagline: "A family enterprise since 1940". The group speaks as a family, in the first person plural, with dates and names.
- Titles are short, sentence case, plain nouns: "A cooperative for weavers", "A name like breath", "Back to Yemmiganur".
- History is narrated and sourced: every story ends with a small "Sources:" line. State facts the owner has confirmed; leave out what cannot be confirmed.
- Legal copy says every company, name, logo and photograph on the site is owned by Machani Group. Never write "belongs to its owners" or "used with permission".

## Other rules

- Themes: Dark (black) and Light (eggshell), plus System. Section bands may be "Inverted" (the other theme's colours) or "Subtle" (5% of fg mixed into the canvas).
- Keyboard focus: 2px solid fg ring, 3px offset. Text fields darken their underline instead.
- Phones: a stand-alone link or button is at least 44 by 44px.

## Do

- Keep the site monochrome: black or eggshell, with the logo's blue as the only accent.
- Use the lighter blue (#4d9cbd) on black and the logo's own blue (#115b78) on eggshell.
- Set display text in Figtree 600 with -0.035em tracking.
- Show the logo in its original colours; it links home everywhere except the hero tile.
- End every history story with a small "Sources:" line.

## Don't

- Add new colours, gradients or tinted backgrounds beyond the Subtle band (5% of fg).
- Use the logo yellow (#fbdc7c) for text.
- Write "belongs to its owners" or "used with permission" about group names, logos or photos.
- Round corners on tiles, photos or bands.

## Reading tokens.json

`group/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `font`, `typography`, `spacing`, `radius`, `motion`. Fluid sizes are CSS strings (`clamp()`); `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed; `color.light.*` and `color.dark.*` hold the same names with each theme's value. Example: `color.light.canvas` is `#f0ead6`.
- Inverted sections: `color.inverted.light.*` is a band on a light page and `color.inverted.dark.*` a band on a dark page (references to the other theme). They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/machanigroup/tokens.css` (custom properties), `/machanigroup/theme.css` (Tailwind v4), `/machanigroup/tailwind-preset.js` (Tailwind v3) and `/machanigroup/fonts.css` (bundled fonts).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- To read a value in a script: `jq '.color.light["canvas"].\$value' group/tokens.json`.
