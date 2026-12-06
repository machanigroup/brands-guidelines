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
- [Conventions](#conventions)
- [Adding a new brand](#adding-a-new-brand)

## How it's organised

```text
brands-assets/
├── group/                     # Machani Group's own brand
├── shared/                    # cross-group assets (icons, fonts, templates)
└── companies/
    └── <vertical>/<company>/  # per-company brand assets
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
| `typography/` | Brand fonts (`fonts/`) and usage notes. |
| `imagery/` | Photos, product renders, hero images. |
| `guidelines/` | Brand guide, if one exists. |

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

## Conventions

- **SVG is the source of truth** for logos; commit PNG exports alongside.
- **Lowercase, hyphenated** file and folder names — no spaces.
- Logo filenames: `<company>-logo-full.svg`, `<company>-mark.svg`, plus `-light` / `-dark` variants.
- Record palettes in each brand's `colors/palette.md` (HEX + RGB + usage).

## Adding a new brand

1. Create `companies/<vertical>/<company-slug>/`.
2. Add the standard subfolders: `logo/ colors/ typography/ imagery/ guidelines/`.
3. Add a `.gitkeep` to any empty folder so git tracks it.
4. Add a row to the matching table above.

---
Copyright © 2026 Machani Group. All rights reserved.
