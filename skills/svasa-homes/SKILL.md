---
name: svasa-homes
description: Svasa Homes brand rules. Use when designing, building, writing or reviewing anything for Svasa Homes: website pages and sections, CMS content, social posts, decks, documents and emails. Covers the logo, colours and contrast pairs, typefaces and heading rules, spacing, radius, motion, imagery, voice and tone, and how to read the brand's tokens.json.
---

# Svasa Homes

Use this skill for any Svasa Homes design or copy. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `companies/real-estate/svasa-homes/` in machanigroup/brands-guidelines (palette, typography, guidelines, logos, `tokens.json`). Website: [machanigroup/svasa-homes-website](https://github.com/machanigroup/svasa-homes-website) (svasahomes.com). If this skill and those files disagree, the files win; say so.

## Logo

Files are in `companies/real-estate/svasa-homes/logo/`. SVG is the source of truth; PNG exports sit beside each SVG. Use `-light` files on light backgrounds and `-dark` files on dark ones.

| File | Use |
| --- | --- |
| `svasa-homes-logo-full.svg` | Stacked lockup (leaf and "svasa homes"), original colours. |
| `svasa-homes-logo-full-light.svg` | For light backgrounds: the original grey lettering (#4d4c47). |
| `svasa-homes-logo-full-dark.svg` | For dark backgrounds: lettering in the dark theme's text colour (#f4f3ee). |
| `svasa-homes-mark.svg` | The leaf alone (the site's "mark" crop). |
| `svasa-homes-mark-light.svg` | The leaf on light backgrounds. |
| `svasa-homes-mark-dark.svg` | The leaf on dark backgrounds. |
| `svasa-homes-wordmark.svg` | "svasa homes" alone (the site's "wordmark" crop). |
| `svasa-homes-wordmark-dark.svg` | "svasa homes" on dark backgrounds. |

- The site switches the grey lettering (#4d4c47) to currentColor so it follows the theme; the -light and -dark files do the same with the theme's text colour.

- Never stretch, rotate, recolour (beyond the variants), outline or add effects to a logo.
- Give it clear space: no text, edges or other marks crowding it.

## Colour

Default theme: light.

### Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `ink` | `#000000` | `0, 0, 0` | Night sky. Fixed black, any theme. |
| `paper` | `#FAF8F2` | `250, 248, 242` | Fixed paper white, buttons on photos. |
| `granite` | `#E4E6E3` | `228, 230, 227` | Granite: quiet fills. |
| `stone` | `#6B6F6A` | `107, 111, 106` | Stone: secondary text on paper. |
| `brass` | `#B0843A` | `176, 132, 58` | Brass: focus rings, button wipes, rules. |
| `brass-light` | `#D9B26A` | `217, 178, 106` | Light brass: selection, button wipes on dark. |
| `pool` | `#1F5F63` | `31, 95, 99` | Pool water: rare accent. |
| `logo-grey` | `#4D4C47` | `77, 76, 71` | Logo lettering (switched to currentColor on the site). |
| `logo-pink` | `#F05B78` | `240, 91, 120` | Logo leaf. |
| `logo-saffron` | `#E5A939` | `229, 169, 57` | Logo leaf. |
| `logo-green` | `#7CAF8B` | `124, 175, 139` | Logo leaf. |

### Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#F3EFE5` | `243, 239, 229` | Eggshell page background. |
| `fg` | `#1A1813` | `26, 24, 19` | Warm near-black text. |
| `surface` | `#E8E2D4` | `232, 226, 212` | Cards and raised panels. |
| `muted` | `#625C51` | `98, 92, 81` | Secondary text. |
| `accent` | `#7D5C24` | `125, 92, 36` | Brass deepened for small text (4.5:1 or more on canvas and surface). |

### Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#000000` | `0, 0, 0` | Page background. |
| `fg` | `#F4F3EE` | `244, 243, 238` | Text. |
| `surface` | `#141513` | `20, 21, 19` | Cards and raised panels. |
| `muted` | `#9A9E96` | `154, 158, 150` | Secondary text. |
| `accent` | `#D9B26A` | `217, 178, 106` | Brass for text on black. |

### Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `canvas` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#000000` | `0, 0, 0` | The dark theme's canvas. |
| `fg` | `#F4F3EE` | `244, 243, 238` | The dark theme's fg. |
| `surface` | `#141513` | `20, 21, 19` | The dark theme's surface. |
| `muted` | `#9A9E96` | `154, 158, 150` | The dark theme's muted. |
| `accent` | `#D9B26A` | `217, 178, 106` | The dark theme's accent. |

### Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `canvas` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#F3EFE5` | `243, 239, 229` | The light theme's canvas. |
| `fg` | `#1A1813` | `26, 24, 19` | The light theme's fg. |
| `surface` | `#E8E2D4` | `232, 226, 212` | The light theme's surface. |
| `muted` | `#625C51` | `98, 92, 81` | The light theme's muted. |
| `accent` | `#7D5C24` | `125, 92, 36` | The light theme's accent. |

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| fg | canvas | Light theme | 15.45:1 | AAA |
| muted | canvas | Light theme | 5.77:1 | AA |
| accent | canvas | Light theme | 5.33:1 | AA |
| accent | surface | Light theme | 4.74:1 | AA |
| fg | canvas | Dark theme | 18.90:1 | AAA |
| muted | canvas | Dark theme | 7.71:1 | AAA |
| accent | canvas | Dark theme | 10.53:1 | AAA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Headlines (display, headline, title) | Newsreader | A soft, optically sized serif that stays smooth from captions to hero sizes. font-optical-sizing: auto. |
| Body, interface, labels and figures | Inter | font-feature-settings "kern", "cv11"; letter-spacing -0.006em on body. Labels and figures (the "mono" role) are Inter with tabular numbers, never a monospace font. |
| Kannada text | Noto Serif Kannada | Only for words in Kannada script. |

### Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Newsreader | 200-800 (variable, optical size 6-72); headings at 340 | normal, italic | [Google Fonts (self-hosted through @fontsource-variable/newsreader)](https://fonts.google.com/specimen/Newsreader) | SIL Open Font License 1.1 | `fonts/newsreader/` |
| Inter | 100-900 (variable, optical size) | normal | [Google Fonts (self-hosted through @fontsource-variable/inter)](https://fonts.google.com/specimen/Inter) | SIL Open Font License 1.1 | `fonts/inter/` |
| Noto Serif Kannada | 100-900 (variable) | normal | [Google Fonts (self-hosted through @fontsource-variable/noto-serif-kannada)](https://fonts.google.com/specimen/Noto+Serif+Kannada) | SIL Open Font License 1.1 | `fonts/noto-serif-kannada/` |

### Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `sans` | `"Inter Variable", "Inter", ui-sans-serif, system-ui, sans-serif` |
| `display` | `"Newsreader Variable", "Newsreader", ui-serif, Georgia, serif` |
| `kannada` | `"Noto Serif Kannada Variable", "Noto Serif Kannada", serif` |

### Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(2.5rem, max(min(13vw, 3.5rem), 11vw), 11rem)` | 0.92 | -0.025em | 340 | Hero words ("Basavanagudi." fits one line at 320px). |
| `headline` | `clamp(2.5rem, 6vw, 5.5rem)` | 1 | -0.02em | 340 | Section headlines. |
| `title` | `clamp(1.75rem, 3.2vw, 2.75rem)` | 1.1 | -0.01em | 340 | Card and block titles. |
| `lede` | `clamp(1.25rem, 2.1vw, 1.75rem)` | 1.35 | -0.01em | 400 | Introductions (a 1.25 ratio for text). |
| `button` | `0.75rem` | 1 | 0.12em | 500 | Buttons and chips: Inter capitals, like HOMES and LIFE in the logos. |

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
| shell | `90rem` | Maximum content width. |
| shell-pad | `1rem` | Side padding on phones. |
| shell-pad-sm | `2rem` | Side padding from 640px. |
| shell-pad-lg | `3rem` | Side padding from 1024px. |
| button-height | `3rem` | Minimum button height. |

### Radius

| Token | Value | Use |
| --- | --- | --- |
| button | `10px` | Buttons and chips: friendlier than square, still architectural, never a pill. |
| focus | `6px` | Focus ring corners. |
| card-sm | `1.25rem` | Small cards. |
| card | `1.5rem` | Cards. |
| card-lg | `2rem` | Large panels and films. |
| full | `999px` | Round icon buttons only. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out-expo | `cubic-bezier(0.16, 1, 0.3, 1)` | Every hover, wipe and reveal (GSAP expo.out). |
| duration-hover | `500ms` | Button colour change. |
| duration-wipe | `600ms` | The second colour wiping up a button from its bottom edge. |
| duration-reveal | `700ms` | Section reveals. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Imagery

- Architecture and daily life in the building: dusk to night, the pool, amenities, residences.
- Films and photos run edge to edge in rounded panels (1.25rem to 2rem).
- Never place text on a photo without the ghost button style or a veil.

## Voice and tone

- The residential brand of Machani Group in Bengaluru (Basavanagudi).
- Calm and architectural: describe light, greenery, materials and how a day feels in the home, not specifications alone.
- Colours and words are drawn from the building: night sky, granite, brass, pool water.
- The journal is helpful and practical ("Natural Light", "Proximity to Greenery"); cite studies by name.

## Other rules

- Focus: 2px solid brass, 3px offset, 6px corners.
- Selection: light brass on ink.

## Do

- Draw colours and words from the building: night sky, granite, brass, pool water.
- Set headlines in Newsreader at weight 340 and body in Inter.
- Give buttons 10px corners and letter-spaced Inter capitals.
- Use the deepened brass (#7d5c24) for small text on eggshell; brass (#b0843a) only for rules, rings and fills.

## Don't

- Make buttons into pills or square boxes.
- Put small text in the bright brass (#b0843a) on eggshell.
- Use a monospace font for labels: the "mono" role is Inter with tabular numbers.
- Recolour the leaf's pink, saffron and green.

## Reading tokens.json

`companies/real-estate/svasa-homes/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `font`, `typography`, `spacing`, `radius`, `motion`. Fluid sizes are CSS strings (`clamp()`); `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed; `color.light.*` and `color.dark.*` hold the same names with each theme's value. Example: `color.light.canvas` is `#f3efe5`.
- Inverted sections: `color.inverted.light.*` is a band on a light page and `color.inverted.dark.*` a band on a dark page (references to the other theme). They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/svasa-homes/tokens.css` (custom properties), `/svasa-homes/theme.css` (Tailwind v4), `/svasa-homes/tailwind-preset.js` (Tailwind v3) and `/svasa-homes/fonts.css` (bundled fonts).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- To read a value in a script: `jq '.color.light["canvas"].\$value' companies/real-estate/svasa-homes/tokens.json`.
