---
name: machani-brand
description: Shared Machani Group brand rules for every company. Use with the company's own brand skill whenever you design, build, write or review a group website, page, CMS content, document or asset, or add or change anything in the brands-guidelines repository (its folder structure, naming, palettes, tokens and logos).
---

# Machani Group brand rules

Every company keeps its own look; these rules hold for all of them. Load the company's skill as well:

| Brand | Skill | Folder |
| --- | --- | --- |
| Machani Group | `machanigroup` | `group/` |
| Svasa Life | `svasa-life` | `companies/real-estate/svasa-life/` |
| Svasa Homes | `svasa-homes` | `companies/real-estate/svasa-homes/` |
| Tresa Motors | `tresa-motors` | `companies/venture-studios/tresa-motors/` |
| Azara Beach House | `azara-beach-house` | `companies/hospitality/azara-beach-house/` |
| Regalium by Svasa | `regalium` | `companies/real-estate/regalium/` |
| Xarpie Labs | `xarpie-labs` | `companies/venture-studios/xarpie-labs/` |
| The Next New | `the-next-new` | `companies/venture-studios/the-next-new/` |
| Starter (template placeholder, no company) | `starter` | `shared/templates/starter/` |

Companies without a skill have only a scaffold (placeholder palette); don't invent their look. Ask the owner.

`starter` is the neutral brand of astro-site-starter (system fonts, neutral greys, one accent). It is no company's look: a company website names its own brand before it goes live.

## Where brand facts live

machanigroup/brands-guidelines is the source of truth. Its structure is fixed; keep it exactly:

```text
group/                                  Machani Group's own brand
shared/{fonts,icons,templates}/         assets reused everywhere
shared/templates/starter/               the neutral template brand (same layout as a company, no logo or fonts)
companies/<vertical>/<company>/         one folder per company
  logo/                                 SVG (source of truth) + PNG: -full, -mark, -light, -dark
  colors/palette.md                     HEX + RGB + usage, and the checked contrast pairs
  typography/README.md                  families, weights, sources, licences, usage
  typography/fonts/<family>/            font files, only when the licence allows (OFL etc.), with the licence
  imagery/                              photos, renders
  guidelines/README.md                  type scale, heading rules, spacing, radius, motion, voice
  tokens.json                           the same values, machine-readable (W3C design tokens)
  README.md                             quick reference and asset checklist
```

- Names are lowercase and hyphenated. Logos: `<company>-logo-full.svg`, `<company>-mark.svg`, plus `-light` and `-dark`.
- The brand index is the root README. A new company gets a row there.
- A colour change goes into `tokens.json` and `colors/palette.md` together (the tests compare them), and into the website.
- Never redistribute commercial fonts (for example Excon, ITF licence): write where they come from instead.
- Never redraw or "clean up" a logo. Missing artwork is listed in the brand's README; ask the owner for it.

## Using the values in code

Install the package from a release's tarball (each GitHub release has the built package attached) and import the built files instead of copying values:

```sh
gh release download v0.4.0 -R machanigroup/brands-guidelines -p 'machanigroup-brand-guidelines-0.4.0.tgz' -D vendor
bun add @machanigroup/brand-guidelines@file:./vendor/machanigroup-brand-guidelines-0.4.0.tgz
```

Sites made from astro-site-starter run `bun run brand:vendor v0.4.0` instead.

```css
@import "@machanigroup/brand-guidelines/svasa-homes/tokens.css";   /* custom properties */
@import "@machanigroup/brand-guidelines/svasa-homes/fonts.css";    /* @font-face for bundled fonts */
```

Tailwind v4 sites import `<brand>/theme.css` instead of `tokens.css`; Tailwind v3 sites add `<brand>/tailwind-preset.js` to `presets`.

- Themes: the built files follow the device's setting unless `<html>` chooses light or dark (`data-theme="light|dark"` or a `.light` / `.dark` class). `data-theme="system"` or `class="system"` follows the device, so sites can store that choice as it is.
- `fonts.css` loads WOFF2 files, a Latin subset first, and declares the brand's metric-matched fallback faces (Machani Group's "Figtree Fallback"). Sites don't write their own.
- Token names never clash with Tailwind v4 utilities (no colour called `base`, which would make `text-base` a colour); the tests fail on one. Machani Group's background colour is `canvas` (`bg-canvas`); `--color-base` is a deprecated alias until 0.5.0.

Every brand's `tokens.json` also carries the sites' UI-suite thresholds in `$extensions["com.machanigroup"]`, which astro-site-kit's `brand` option reads: `headings.shortWords` (4), `headings.lastWordRatio` (0.6) and `tapTarget` (40, a number of px), beside `defaultTheme`. The tests fail on a misspelt rule or a value such as `"40px"`.

### Inverted sections

A section band set to Inverted (`class="tone-inverted"` or `data-tone="inverted"`) takes the colours in `color.inverted` of the brand's `tokens.json`, so no site copies them as hex values:

- `--color-inverted-<role>`: the band's colour for each role, following the page's theme. Most brands use the other theme's colours (`color.inverted.light` is the band on a light page, `color.inverted.dark` on a dark one); Regalium and Tresa Motors have one band for every theme.
- The built `tokens.css` and `theme.css` include a `.tone-inverted, [data-tone="inverted"]` helper (in `@layer components`) that sets each `--color-<role>` to its inverted value inside the band and paints its background and text, so utilities such as `bg-surface` and `text-muted` follow the band.
- Colours that must stay the same in both themes are `color.brand.*` (`--color-brand-*`), for example Regalium's `--color-brand-gold`.

## Rules every website shares

### Headings and text

- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- An `h1` or `h2` must not end on a single word. Allowed: headings of four words or fewer (the four-word rule); a last word at least 60% as wide as the widest line (the 60% rule); a word longer than its line; `data-allow-orphan` with the reason in the markup.
- Long titles get a smaller size on phones (`data-long-title`).
- Long words and addresses break (`overflow-wrap`) instead of pushing the page sideways.

### Layout

- Nothing scrolls sideways at any width (320px and up).
- Phones: links and buttons that stand alone are at least 44 by 44px (40px where a site says so).
- Bars fixed to the bottom on phones leave room so the last line ends above them.

### Colour and contrast

- Body text passes WCAG AA (4.5:1) on its background in both themes; each brand's `palette.md` lists its checked pairs.
- Themes: light, dark and system, set on `<html>` before first paint so pages never flash.

### Motion

- With `prefers-reduced-motion: reduce`, transitions and animations finish at once.
- Without JavaScript, every revealed element is visible.

### Focus

- Every interactive element shows a visible keyboard focus ring (`:focus-visible`), 2px with a 3px offset unless the brand says otherwise.

## Writing and documents

- No emojis in docs or UI. Use GitHub callouts (NOTE, TIP, IMPORTANT, WARNING, CAUTION) and plain mermaid diagrams.
- Keep each company's own voice (its skill). Group-wide: plain words, short sentences, facts the owner has confirmed.
- Legal copy: every company, name, logo and photograph on a group site is owned by Machani Group.

## Scope

These are rules for company websites and brand material. IT and admin apps (the CMS admin, internal dashboards, desktop apps) follow their own component libraries, not a company's brand.
