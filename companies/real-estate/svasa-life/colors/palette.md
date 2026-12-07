# Svasa Life — Color palette

> [!NOTE]
> Exact values from the live website's code: [machanigroup/svasa-life-website](https://github.com/machanigroup/svasa-life-website) (`src/styles/tokens.css`, `src/styles/fonts.css`, `src/styles/motion.css`).
> Change a colour on the website and here together.

## Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `logo-ink` | `#231F20` | `35, 31, 32` | The wordmark's artwork colour (svasalife.svg). |
| `mark-ink` | `#222222` | `34, 34, 34` | The S mark on light backgrounds (favicon). |
| `mark-ink-dark` | `#F2EFE9` | `242, 239, 233` | The S mark on dark backgrounds (favicon). |

## Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#FFFFFF` | `255, 255, 255` | Page background. |
| `ink` | `#000000` | `0, 0, 0` | Text and headings. |
| `muted` | `#666666` | `102, 102, 102` | Secondary text, meta, bylines (6.0:1). |
| `slate` | `#1F1F1F` | `31, 31, 31` | Dark panels. |
| `veil` | `#858687` | `133, 134, 135` | Menu overlay veil. |
| `hairline` | `#E5E5E5` | `229, 229, 229` | Rules and dividers. |
| `footer` | `#F5F5F5` | `245, 245, 245` | Footer background. |
| `footer-muted` | `#5C5C5C` | `92, 92, 92` | Footer secondary text. |
| `bar` | `#FFFFFF` | `255, 255, 255` | Bottom bar background. |
| `bar-edge` | `#D4D4D4` | `212, 212, 212` | Bottom bar border. |

## Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#0D0D0D` | `13, 13, 13` | Page background. |
| `ink` | `#FFFFFF` | `255, 255, 255` | Text and headings. |
| `muted` | `#A6A6A6` | `166, 166, 166` | Secondary text (7.9:1). |
| `slate` | `#1A1A1A` | `26, 26, 26` | Dark panels. |
| `veil` | `#1C1C1C` | `28, 28, 28` | Menu overlay veil. |
| `hairline` | `#2B2B2B` | `43, 43, 43` | Rules and dividers. |
| `footer` | `#050505` | `5, 5, 5` | Footer background. |
| `footer-muted` | `#A6A6A6` | `166, 166, 166` | Footer secondary text. |
| `bar` | `#141414` | `20, 20, 20` | Bottom bar background. |
| `bar-edge` | `#2B2B2B` | `43, 43, 43` | Bottom bar border. |

## Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `paper` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#0D0D0D` | `13, 13, 13` | The dark theme's paper. |
| `ink` | `#FFFFFF` | `255, 255, 255` | The dark theme's ink. |
| `muted` | `#A6A6A6` | `166, 166, 166` | The dark theme's muted. |
| `hairline` | `#2B2B2B` | `43, 43, 43` | The dark theme's hairline. |

## Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `paper` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#FFFFFF` | `255, 255, 255` | The light theme's paper. |
| `ink` | `#000000` | `0, 0, 0` | The light theme's ink. |
| `muted` | `#666666` | `102, 102, 102` | The light theme's muted. |
| `hairline` | `#E5E5E5` | `229, 229, 229` | The light theme's hairline. |

## Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| ink | paper | Light theme | 21.00:1 | AAA |
| muted | paper | Light theme | 5.74:1 | AA |
| footer-muted | footer | Light theme | 6.13:1 | AA |
| ink | paper | Dark theme | 19.44:1 | AAA |
| muted | paper | Dark theme | 7.98:1 | AAA |
| footer-muted | footer | Dark theme | 8.37:1 | AAA |
