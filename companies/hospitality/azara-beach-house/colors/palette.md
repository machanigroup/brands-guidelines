# Azara Beach House — Color palette

> [!NOTE]
> Exact values from the live website's code: [machanigroup/azara-website](https://github.com/machanigroup/azara-website) (`src/styles/theme.css`, `src/styles/base.css`, `src/styles/motion.css`, `src/assets/azara-beach-house.svg`).
> Change a colour on the website and here together.

## Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `logo-ink` | `#231F20` | `35, 31, 32` | The emblem artwork colour (the site switches it to currentColor). |
| `gold-muted` | `#9A7A52` | `154, 122, 82` | Muted gold for rules on dark. |
| `forest` | `#1A3A2A` | `26, 58, 42` | Forest green bands. |
| `gold-glow` | `#B8976A` | `184, 151, 106` | Base of the gold glow (used at 25%). |

## Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `charcoal` | `#F5F0E8` | `245, 240, 232` | Warm cream page background. |
| `warm-black` | `#ECE3D4` | `236, 227, 212` | Raised surfaces. |
| `cream` | `#1A1712` | `26, 23, 18` | Headings (near-black ink). |
| `body` | `#241F18` | `36, 31, 24` | Body text, deep enough that faded text still passes AA. |
| `gold` | `#6B551F` | `107, 85, 31` | Solid small gold text (4.5:1 or more on cream). |
| `line` | `#1A1712` | `26, 23, 18` | Hairlines (used at low opacity). |

## Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `charcoal` | `#0A0A0A` | `10, 10, 10` | Page background (the default theme). |
| `warm-black` | `#111111` | `17, 17, 17` | Raised surfaces: cards, bands. |
| `cream` | `#FAF7F1` | `250, 247, 241` | Headings. |
| `body` | `#E0DAD0` | `224, 218, 208` | Body text. |
| `gold` | `#CBA877` | `203, 168, 119` | Gold text and accents. |
| `line` | `#FFFFFF` | `255, 255, 255` | Hairlines (used at low opacity). |

## Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `charcoal` is its background and `body` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `charcoal` | `#0A0A0A` | `10, 10, 10` | The dark theme's charcoal. |
| `warm-black` | `#111111` | `17, 17, 17` | The dark theme's warm-black. |
| `cream` | `#FAF7F1` | `250, 247, 241` | The dark theme's cream. |
| `body` | `#E0DAD0` | `224, 218, 208` | The dark theme's body. |
| `gold` | `#CBA877` | `203, 168, 119` | The dark theme's gold. |
| `line` | `#FFFFFF` | `255, 255, 255` | The dark theme's line. |

## Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `charcoal` is its background and `body` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `charcoal` | `#F5F0E8` | `245, 240, 232` | The light theme's charcoal. |
| `warm-black` | `#ECE3D4` | `236, 227, 212` | The light theme's warm-black. |
| `cream` | `#1A1712` | `26, 23, 18` | The light theme's cream. |
| `body` | `#241F18` | `36, 31, 24` | The light theme's body. |
| `gold` | `#6B551F` | `107, 85, 31` | The light theme's gold. |
| `line` | `#1A1712` | `26, 23, 18` | The light theme's line. |

## Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| cream | charcoal | Dark theme | 18.52:1 | AAA |
| body | charcoal | Dark theme | 14.24:1 | AAA |
| gold | charcoal | Dark theme | 8.87:1 | AAA |
| gold | warm-black | Dark theme | 8.46:1 | AAA |
| cream | charcoal | Light theme | 15.75:1 | AAA |
| body | charcoal | Light theme | 14.42:1 | AAA |
| gold | charcoal | Light theme | 6.29:1 | AA |
| gold | warm-black | Light theme | 5.61:1 | AA |
