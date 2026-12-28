# brands-assets

Central brand asset library for **Machani Group** — logos, fonts, colors, imagery, and guidelines for the group and every company, in one place.

## Contents

- [How it's organised](#how-its-organised)
- [What's in each brand folder](#whats-in-each-brand-folder)
- [Brand index](#brand-index)
  - [Group](#group)
  - [Manufacturing & Defence](#manufacturing--defence)
  - [Real Estate](#real-estate)
  - [Venture Studios](#venture-studios)
  - [Hospitality](#hospitality)
  - [Templates](#templates)
- [Conventions](#conventions)
- [Design tokens and the package](#design-tokens-and-the-package)
- [Claude skills](#claude-skills)
- [Adding a new brand](#adding-a-new-brand)
- [Releasing](#releasing)

## How it's organised

```text
brands-assets/
├── group/                     # Machani Group's own brand
├── shared/                    # cross-group assets (icons, fonts, templates)
├── companies/
│   └── <vertical>/<company>/  # per-company brand assets
├── skills/                    # Claude skills, one per brand plus machani-brand
├── scripts/                   # scaffold.sh, the token build
└── tests/                     # bun test
```

- **`group/`** — the parent Machani Group brand.
- **`shared/`** — assets reused everywhere: `icons/`, `fonts/`, `templates/`.
- **`companies/`** — every venture, grouped by vertical.

## What's in each brand folder

Every brand folder (group and company alike) follows the same layout:

| Folder | Contents |
| --- | --- |
| `logo/` | SVG (source of truth) + PNG exports — `full`, `mark`, and `light` / `dark` variants. |
| `colors/` | `palette.md` with HEX / RGB values and usage notes. |
| `typography/` | `README.md` (families, weights, sources, licences) and font files (`fonts/`) when the licence allows. |
| `imagery/` | Photos, product renders, hero images. |
| `guidelines/` | `README.md`: type scale, heading rules, spacing, radius, motion, voice and imagery. |
| `tokens.json` | The same values, machine-readable (W3C design tokens). Brands with a website only. |

## Brand index

### Group

| Brand | Assets |
| --- | --- |
| **Machani Group** | [`group/`](group/) |

### Manufacturing & Defence

| Company | Assets |
| --- | --- |
| **SSS Springs** | [`companies/manufacturing-defence/sss-springs/`](companies/manufacturing-defence/sss-springs/) |
| **SSS Defence** | [`companies/manufacturing-defence/sss-defence/`](companies/manufacturing-defence/sss-defence/) |

### Real Estate

| Company | Assets |
| --- | --- |
| **Svasa Homes** | [`companies/real-estate/svasa-homes/`](companies/real-estate/svasa-homes/) |
| **Regalium by Svasa** | [`companies/real-estate/regalium/`](companies/real-estate/regalium/) |
| **Svasa Life** | [`companies/real-estate/svasa-life/`](companies/real-estate/svasa-life/) |

### Venture Studios

| Company | Assets |
| --- | --- |
| **The Next New** | [`companies/venture-studios/the-next-new/`](companies/venture-studios/the-next-new/) |
| **Indivillage Tech Solutions** | [`companies/venture-studios/indivillage-tech/`](companies/venture-studios/indivillage-tech/) |
| **Indivillage Foundation** | [`companies/venture-studios/indivillage-foundation/`](companies/venture-studios/indivillage-foundation/) |
| **Inkers.ai** | [`companies/venture-studios/inkers/`](companies/venture-studios/inkers/) |
| **Machani Robotics** | [`companies/venture-studios/machani-robotics/`](companies/venture-studios/machani-robotics/) |
| **Tresa Motors** | [`companies/venture-studios/tresa-motors/`](companies/venture-studios/tresa-motors/) |
| **Next Defence** | [`companies/venture-studios/next-defence/`](companies/venture-studios/next-defence/) |
| **Xarpie Labs** | [`companies/venture-studios/xarpie-labs/`](companies/venture-studios/xarpie-labs/) |
| **Super Huge Studios** | [`companies/venture-studios/super-huge-studios/`](companies/venture-studios/super-huge-studios/) |

### Hospitality

| Company | Assets |
| --- | --- |
| **Tamarind Tree** | [`companies/hospitality/tamarind-tree/`](companies/hospitality/tamarind-tree/) |
| **Azara Beach House** | [`companies/hospitality/azara-beach-house/`](companies/hospitality/azara-beach-house/) |

### Templates

Neutral brands for templates, not companies. A company website names its own brand before it goes live.

| Brand | Assets |
| --- | --- |
| **Starter** (astro-site-starter's placeholder: system fonts, neutral greys, one accent) | [`shared/templates/starter/`](shared/templates/starter/) |

## Conventions

- **SVG is the source of truth** for logos; commit PNG exports alongside.
- **Lowercase, hyphenated** file and folder names — no spaces.
- Logo filenames: `<company>-logo-full.svg`, `<company>-mark.svg`, plus `-light` / `-dark` variants.
- Record palettes in each brand's `colors/palette.md` (HEX + RGB + usage), and keep `tokens.json` in step (the tests compare them).
- Commit font files only when the licence allows redistribution; for commercial fonts write where they come from.

## Design tokens and the package

The brands with a deployed website have a `tokens.json`. `bun run build` turns each into `dist/<brand>/`:

| File | For |
| --- | --- |
| `tokens.css` | CSS custom properties, both themes: the device's setting unless light or dark is chosen (`data-theme` or a class on `<html>`; `data-theme="system"` or `class="system"` follows the device) |
| `theme.css` | Tailwind CSS v4 (`@theme`) |
| `tailwind-preset.js` | Tailwind CSS v3 presets |
| `fonts.css` | `@font-face` for the bundled fonts (WOFF2 with a Latin subset, the full files as a fallback), with their licences, and metric-matched fallback faces such as "Figtree Fallback" |

Each release attaches the built package, `@machanigroup/brand-guidelines`, to its GitHub release as a tarball (never public npm). Sites vendor it, so it installs with no token:

```sh
gh release download v0.4.0 -R machanigroup/brands-guidelines -p 'machanigroup-brand-guidelines-0.4.0.tgz' -D vendor
bun add @machanigroup/brand-guidelines@file:./vendor/machanigroup-brand-guidelines-0.4.0.tgz
```

```css
@import "@machanigroup/brand-guidelines/svasa-homes/tokens.css";
```

| Brand | Website repository | Tokens |
| --- | --- | --- |
| Machani Group | [machanigroup/machanigroup-website](https://github.com/machanigroup/machanigroup-website) | [`group/tokens.json`](group/tokens.json) |
| Svasa Life | [machanigroup/svasa-life-website](https://github.com/machanigroup/svasa-life-website) | [`companies/real-estate/svasa-life/tokens.json`](companies/real-estate/svasa-life/tokens.json) |
| Svasa Homes | [machanigroup/svasa-homes-website](https://github.com/machanigroup/svasa-homes-website) | [`companies/real-estate/svasa-homes/tokens.json`](companies/real-estate/svasa-homes/tokens.json) |
| Tresa Motors | [machanigroup/tresa-motors-website](https://github.com/machanigroup/tresa-motors-website) | [`companies/venture-studios/tresa-motors/tokens.json`](companies/venture-studios/tresa-motors/tokens.json) |
| Azara Beach House | [machanigroup/azara-website](https://github.com/machanigroup/azara-website) | [`companies/hospitality/azara-beach-house/tokens.json`](companies/hospitality/azara-beach-house/tokens.json) |
| Regalium by Svasa | [machanigroup/regalium-website](https://github.com/machanigroup/regalium-website) | [`companies/real-estate/regalium/tokens.json`](companies/real-estate/regalium/tokens.json) |
| Xarpie Labs | [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website) | [`companies/venture-studios/xarpie-labs/tokens.json`](companies/venture-studios/xarpie-labs/tokens.json) |
| The Next New | [machanigroup/the-next-new-website](https://github.com/machanigroup/the-next-new-website) | [`companies/venture-studios/the-next-new/tokens.json`](companies/venture-studios/the-next-new/tokens.json) |
| Starter (template) | [machanigroup/astro-site-starter](https://github.com/machanigroup/astro-site-starter) | [`shared/templates/starter/tokens.json`](shared/templates/starter/tokens.json) |

Every `tokens.json` also has `color.inverted`: the colours of a section band set to Inverted, as `--color-inverted-*`, with a `.tone-inverted` / `[data-tone="inverted"]` helper in `tokens.css` and `theme.css` that remaps the band's `--color-*` roles ([CONTRIBUTING.md](CONTRIBUTING.md#inverted-section-bands)).

Every `tokens.json` also sets the sites' UI-suite thresholds that [astro-site-kit](https://github.com/machanigroup/astro-site-kit)'s `brand` option reads, in `$extensions["com.machanigroup"]`: `headings.shortWords` 4 and `headings.lastWordRatio` 0.6 (the four-word and 60% rules) and `tapTarget` 40 (px).

How tokens flow to the kit and the websites: [CONTRIBUTING.md](CONTRIBUTING.md#how-tokens-reach-the-websites).

## Claude skills

[`skills/`](skills/) holds a skill per brand with a website and `machani-brand` for the shared rules, so Claude follows each brand's logo, colour, type, heading and voice rules. Install them with:

```sh
mkdir -p ~/.claude/skills && cp -R skills/*/ ~/.claude/skills/
```

See [`skills/README.md`](skills/README.md).

## Adding a new brand

1. Add the company to `scripts/scaffold.sh` and run `bash scripts/scaffold.sh` (idempotent; it never overwrites a filled-in file).
2. Add a row to the matching table above.
3. Fill it in as described in [CONTRIBUTING.md](CONTRIBUTING.md): from its website repository when it has one, with `tokens.json` and a skill.

## Releasing

Bump `version` in `package.json` and merge, then run `bun run release` on an up-to-date `main`: it tests, builds `dist/`, packs the tarball, tags the version and creates the GitHub release with the tarball attached. No GitHub Actions needed. `bun run release --dry-run` does everything up to the tarball (in `release/`) and stops. Details: [CONTRIBUTING.md](CONTRIBUTING.md#releasing).

---
Copyright © 2026 Machani Group. All rights reserved.
