---
name: tresa-motors
description: Tresa Motors brand rules. Use when designing, building, writing or reviewing anything for Tresa Motors: website pages and sections, CMS content, social posts, decks, documents and emails. Covers the logo, colours and contrast pairs, typefaces and heading rules, spacing, radius, motion, imagery, voice and tone, and how to read the brand's tokens.json.
---

# Tresa Motors

Use this skill for any Tresa Motors design or copy. Load `machani-brand` too: it holds the rules every group website shares.

Source of truth: `companies/venture-studios/tresa-motors/` in machanigroup/brands-guidelines (palette, typography, guidelines, logos, `tokens.json`). Website: [machanigroup/tresa-motors-website](https://github.com/machanigroup/tresa-motors-website). If this skill and those files disagree, the files win; say so.

## Logo

Files are in `companies/venture-studios/tresa-motors/logo/`. SVG is the source of truth; PNG exports sit beside each SVG. Use `-light` files on light backgrounds and `-dark` files on dark ones.

| File | Use |
| --- | --- |
| `tresa-motors-app-icon.svg` | Site-drawn triangle (the Delta in the TRESA wordmark) on the ink tile. Not official artwork. |

- The TRESA wordmark is served from the CMS (R2), not from the site repository, so it is not here yet. The triangle app icon is the site's own drawing of the Delta in the wordmark.

- Never stretch, rotate, recolour (beyond the variants), outline or add effects to a logo.
- Give it clear space: no text, edges or other marks crowding it.

> [!WARNING]
> Missing artwork:
> - Official TRESA wordmark SVG (full, light, dark): only in the CMS media bucket.
> - Official mark SVG: the app icon is a site drawing; confirm or replace.
> Ask the owner for the file; never redraw a logo.

## Colour

Default theme: dark only.

### Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `ink` | `#131313` | `19, 19, 19` | Page background (the site is dark only). |
| `ink-2` | `#191919` | `25, 25, 25` | Footer and menu background. |
| `card` | `#1B1B1B` | `27, 27, 27` | Raised cards on dark. |
| `mist` | `#DDDDDD` | `221, 221, 221` | Body copy on dark. |
| `snow` | `#FFFFFF` | `255, 255, 255` | Headings on dark. |
| `paper` | `#F9F9F9` | `249, 249, 249` | Light (blog) sections. |
| `paper-2` | `#EFEFEF` | `239, 239, 239` | Cards on light. |
| `sand` | `#E6DDD3` | `230, 221, 211` | Beige info and feature cards. |

### Inverted

One band, whatever the theme. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted` in `tokens.json`); `paper` is its background and `text` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#F9F9F9` | `249, 249, 249` | Band background: paper. |
| `text` | `#000000B3` | `0, 0, 0, 0.7` | Body copy: black at 70%. |
| `heading` | `#000000` | `0, 0, 0` | Headings, strong text and copy that is mist on dark. |
| `muted` | `#00000099` | `0, 0, 0, 0.6` | Secondary copy (mist at 70% or 80% on dark): black at 60%. |
| `rule` | `#0000001A` | `0, 0, 0, 0.1` | Borders (white at 10% on dark): black at 10%. |

### Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| snow | ink | Brand | 18.58:1 | AAA |
| mist | ink | Brand | 13.68:1 | AAA |
| mist | card | Brand | 12.68:1 | AAA |
| ink | paper | Brand | 17.65:1 | AAA |
| ink | sand | Brand | 13.84:1 | AAA |
| text | paper | Inverted | 8.42:1 | AAA |
| heading | paper | Inverted | 19.95:1 | AAA |
| muted | paper | Inverted | 5.62:1 | AA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Display: page, section and card titles | Excon | Not bundled here: get it from Fontshare. Always uppercase with 2px tracking. |
| Body, leads, labels and buttons | Poppins | Eyebrows and buttons: 13px, 500, 3px tracking, uppercase. |

### Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Excon | 400, 500, 700 (titles at 500) | normal | Fontshare by Indian Type Foundry (https://www.fontshare.com/fonts/excon), loaded from api.fontshare.com | ITF Free Font License (free for commercial use; redistribution of the font files is not allowed) | Not redistributable: get it from the source |
| Poppins | 300, 400, 500, 600 | normal | [Google Fonts](https://fonts.google.com/specimen/Poppins) | SIL Open Font License 1.1 | `fonts/poppins/` |

### Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `display` | `"Excon", "Poppins", sans-serif` |
| `body` | `"Poppins", sans-serif` |

> [!IMPORTANT]
> Excon is licensed under the ITF Free Font License (free for commercial use; redistribution of the font files is not allowed). Its files are not kept in this repository: Fontshare by Indian Type Foundry (https://www.fontshare.com/fonts/excon), loaded from api.fontshare.com.

### Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(36px, 6.6vw, 95px)` | 1.05 | 2px | 500 | Page title (h1), Excon, uppercase. 36px minimum so ENGINEERING fits a 320px phone. |
| `h2` | `clamp(28px, 2.8vw, 40px)` | 1.3 | 2px | 500 | Section title, Excon, uppercase. |
| `h3` | `clamp(18px, 1.53vw, 22px)` | 1.3 | 2px | 500 | Card and block title, Excon, uppercase. |
| `lead` | `clamp(17px, 1.39vw, 20px)` | 1.6 | 0 | 400 | Statements and intros, Poppins. |
| `body` | `15px` | 1.7 | 0 | 400 | Paragraphs and lists, Poppins. |
| `small` | `13px` | 1.6 | 0 | 400 | Dates, meta, captions. |
| `eyebrow` | `13px` | 1.6 | 3px | 500 | Kickers, labels and buttons, uppercase. |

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
| container | `1250px` | Content column (95px gutters at 1440, 20px on phones). |
| grid-gap | `clamp(12px, 4vw, 30px)` | 12-column grid gap. |
| section-y | `80px` | Section vertical padding on phones. |
| section-y-lg | `120px` | Section vertical padding from 1024px. |
| card-pad | `24px` | Card padding on phones. |
| card-pad-lg | `40px` | Card padding from 1024px. |
| stack-title | `24px` | Title to body. |
| stack-para | `16px` | Between paragraphs. |
| stack-section | `60px` | Section head to its content. |

### Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Cards, panels and photos. |
| icon | `12px` | App icon tile. |
| full | `9999px` | Buttons and round controls. |

### Motion

| Token | Value | Use |
| --- | --- | --- |
| ease | `power3.out (cubic-bezier(0.215, 0.61, 0.355, 1))` | Reveals (GSAP). |
| ease-in-out | `expo.inOut` | Sliders. |
| duration | `700ms` | Reveals; 0 with reduced motion. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Imagery

- Trucks, motors and the workshop on a dark ground; product renders on the ink background.
- Faint grid lines show through transparent sections; only cards get a fill.

## Voice and tone

- Engineering-led and confident: heavy electric trucks and axial flux motors made in India.
- Headlines are short claims, set in capitals by the type style (write them in sentence case; the CSS uppercases): "Dreams can be measured in tons!", "Big visions are realized through small steps".
- Use numbers and units precisely (kW, kWh, tons, rupees with lakh).

## Other rules

- Text may only start on a 12-column grid column start, or a column start plus the card padding.
- One Button component: primary, secondary, link, icon; sizes 52px and 44px.
- Headings: the site joins a title's last two words with a no-break space (keepLastWords) when the title has more than four words and its last word is 12 characters or fewer.

## Do

- Keep the site dark: ink (#131313) background, snow headings, mist body copy.
- Set every title in Excon 500, uppercase, 2px tracking, using the seven type styles only.
- Start text on a 12-column grid column (or column plus card padding).
- Use the fixed spacing: sections 120/80px, cards 40/24px.

## Don't

- Bundle or redistribute Excon: load it from Fontshare.
- Invent new text sizes; the site's consistency test fails on drift.
- Fill sections: only cards get a background.
- Use the triangle app icon as the official logo.

## Reading tokens.json

`companies/venture-studios/tresa-motors/tokens.json` is in the W3C design-tokens format: groups of tokens, each with `$value`, a `$type` (on the token or its group) and a `$description`. Groups: `color`, `font`, `typography`, `spacing`, `radius`, `motion`. Fluid sizes are CSS strings (`clamp()`); `{font.sans}` style values are references to another token.

- Colours: `color.brand.*` are fixed; `color.light.*` and `color.dark.*` hold the same names with each theme's value. Example: `color.brand.ink` is `#131313`.
- Inverted sections: `color.inverted.*` is the band's colours, the same in both themes. They are `--color-inverted-*` in CSS; put `class="tone-inverted"` (or `data-tone="inverted"`) on a section to remap its `--color-*` roles to them. Never copy the hex values into a site.
- In CSS, use the built package rather than copying values: `@machanigroup/brand-guidelines/tresa-motors/tokens.css` (custom properties), `/tresa-motors/theme.css` (Tailwind v4), `/tresa-motors/tailwind-preset.js` (Tailwind v3) and `/tresa-motors/fonts.css` (bundled fonts).
- Property names: `color.brand.x` is `--color-brand-x`; theme colours are `--color-x`; `--font-x`, `--text-x` (with `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` suffixes), `--spacing-x`, `--radius-x`, `--ease-x` and `--duration-x`.
- To read a value in a script: `jq '.color.brand["ink"].\$value' companies/venture-studios/tresa-motors/tokens.json`.
