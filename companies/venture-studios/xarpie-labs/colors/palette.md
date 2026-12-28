# Xarpie Labs — Color palette

> [!NOTE]
> Exact values from the live website's code: [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website) (`src/styles/global.css`).
> Change a colour on the website and here together.

## Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `blue` | `#1F55FF` | `31, 85, 255` | The one electric blue. |
| `violet` | `#7C3AED` | `124, 58, 237` | Accent from the CXO suite's guide v7: strokes, rules and diagram accents beside the blue; never a second primary. |
| `teal` | `#0EA5A4` | `14, 165, 164` | Accent from the CXO suite's guide v7: strokes and diagram accents only (2.9:1 on paper, so never text). |

## Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F7F8FA` | `247, 248, 250` | Paper: page background. |
| `surface` | `#EEF0F4` | `238, 240, 244` | Raised areas. |
| `ink` | `#05070C` | `5, 7, 12` | Text. |
| `mute` | `#4F5564` | `79, 85, 100` | Secondary text and mono labels. |
| `blue` | `#1F55FF` | `31, 85, 255` | Links, selection, focus. |
| `blue-ink` | `#1F55FF` | `31, 85, 255` | Blue text. |
| `violet` | `#7C3AED` | `124, 58, 237` | Violet accent on paper; may be text (5.4:1). |
| `teal` | `#0EA5A4` | `14, 165, 164` | Teal accent on paper: strokes and fills only, never text. |

## Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#030407` | `3, 4, 7` | Night: page background. |
| `surface` | `#0A0C12` | `10, 12, 18` | Raised areas. |
| `ink` | `#EDEFF4` | `237, 239, 244` | Frost: text. |
| `mute` | `#9198A8` | `145, 152, 168` | Secondary text and mono labels. |
| `blue` | `#2E6BFF` | `46, 107, 255` | Links underline, selection, focus. |
| `blue-ink` | `#8FB0FF` | `143, 176, 255` | Blue text on night. |
| `violet` | `#B89CFF` | `184, 156, 255` | Violet accent on night; may be text. |
| `teal` | `#5FE0D6` | `95, 224, 214` | Teal accent on night; may be text. |

## Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `bg` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#030407` | `3, 4, 7` | The dark theme's bg. |
| `surface` | `#0A0C12` | `10, 12, 18` | The dark theme's surface. |
| `ink` | `#EDEFF4` | `237, 239, 244` | The dark theme's ink. |
| `mute` | `#9198A8` | `145, 152, 168` | The dark theme's mute. |
| `blue-ink` | `#8FB0FF` | `143, 176, 255` | The dark theme's blue-ink. |

## Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `bg` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F7F8FA` | `247, 248, 250` | The light theme's bg. |
| `surface` | `#EEF0F4` | `238, 240, 244` | The light theme's surface. |
| `ink` | `#05070C` | `5, 7, 12` | The light theme's ink. |
| `mute` | `#4F5564` | `79, 85, 100` | The light theme's mute. |
| `blue-ink` | `#1F55FF` | `31, 85, 255` | The light theme's blue-ink. |

## Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| ink | bg | Light theme | 18.96:1 | AAA |
| mute | bg | Light theme | 7.02:1 | AAA |
| blue-ink | bg | Light theme | 5.20:1 | AA |
| ink | bg | Dark theme | 17.82:1 | AAA |
| mute | bg | Dark theme | 7.09:1 | AAA |
| blue-ink | bg | Dark theme | 9.59:1 | AAA |
