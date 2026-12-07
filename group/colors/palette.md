# Machani Group — Color palette

> [!NOTE]
> Exact values from the live website's code: [machanigroup/machanigroup-website](https://github.com/machanigroup/machanigroup-website) (`src/styles/global.css`, `src/assets/machani_group.svg`).
> Change a colour on the website and here together.

## Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `logo-blue` | `#115B78` | `17, 91, 120` | The logo's blue. Accent on eggshell (6.3:1). |
| `logo-blue-deep` | `#004057` | `0, 64, 87` | Logo shape only. |
| `logo-yellow` | `#FBDC7C` | `251, 220, 124` | The logo's pebble. Tool outlines in development mode only; never text. |
| `logo-green` | `#7E8D3E` | `126, 141, 62` | Logo shape; legacy-business text on black (5.8:1). |
| `logo-green-deep` | `#435122` | `67, 81, 34` | Logo shape; legacy-business text on eggshell (7.2:1). |
| `logo-grey` | `#96989B` | `150, 152, 155` | Logo lettering detail only. |

## Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#F0EAD6` | `240, 234, 214` | Eggshell page background. |
| `fg` | `#000000` | `0, 0, 0` | All text and rules. |
| `accent` | `#115B78` | `17, 91, 120` | The menu's industry headings, links that need colour. |
| `legacy` | `#435122` | `67, 81, 34` | The businesses that built the group, in the home headline. |

## Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#000000` | `0, 0, 0` | Black page background. |
| `fg` | `#FFFFFF` | `255, 255, 255` | All text and rules. |
| `accent` | `#4D9CBD` | `77, 156, 189` | Lighter tint of the logo blue, readable on black (6.8:1). |
| `legacy` | `#7E8D3E` | `126, 141, 62` | The businesses that built the group, in the home headline. |

## Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `canvas` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#000000` | `0, 0, 0` | The dark theme's canvas. |
| `fg` | `#FFFFFF` | `255, 255, 255` | The dark theme's fg. |
| `accent` | `#4D9CBD` | `77, 156, 189` | The dark theme's accent. |
| `legacy` | `#7E8D3E` | `126, 141, 62` | The dark theme's legacy. |

## Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `canvas` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#F0EAD6` | `240, 234, 214` | The light theme's canvas. |
| `fg` | `#000000` | `0, 0, 0` | The light theme's fg. |
| `accent` | `#115B78` | `17, 91, 120` | The light theme's accent. |
| `legacy` | `#435122` | `67, 81, 34` | The light theme's legacy. |

## Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| fg | canvas | Light theme | 17.45:1 | AAA |
| accent | canvas | Light theme | 6.25:1 | AA |
| legacy | canvas | Light theme | 7.15:1 | AAA |
| fg | canvas | Dark theme | 21.00:1 | AAA |
| accent | canvas | Dark theme | 6.81:1 | AA |
| legacy | canvas | Dark theme | 5.77:1 | AA |
