# The Next New — Color palette

> [!NOTE]
> Exact values from the website's code: [machanigroup/the-next-new-website](https://github.com/machanigroup/the-next-new-website) (`src/styles/global.css`).
> Change a colour on the website and here together.

## Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `green` | `#0A7A4B` | `10, 122, 75` | The electric green, the one accent. |

## Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F6F7F4` | `246, 247, 244` | Bone: page background. |
| `surface` | `#EAECE6` | `234, 236, 230` | Raised areas, cards and the Regalium band. |
| `fg` | `#0D100E` | `13, 16, 14` | Text and solid buttons. |
| `muted` | `#5B615C` | `91, 97, 92` | Secondary text, labels and figures’ captions. |
| `line` | `#DADFD7` | `218, 223, 215` | Hairlines and rules between items. |
| `accent` | `#0A7A4B` | `10, 122, 75` | The electric green: the news strip, the main button, rules that lead a row. |
| `accent-fg` | `#FFFFFF` | `255, 255, 255` | Text on the green. |

## Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#0A0C0B` | `10, 12, 11` | Night: page background. |
| `surface` | `#151816` | `21, 24, 22` | Raised areas, cards and the Regalium band. |
| `fg` | `#EEF1EC` | `238, 241, 236` | Text and solid buttons. |
| `muted` | `#959B95` | `149, 155, 149` | Secondary text, labels and figures’ captions. |
| `line` | `#262A27` | `38, 42, 39` | Hairlines and rules between items. |
| `accent` | `#3DDC97` | `61, 220, 151` | The electric green, brighter on night. |
| `accent-fg` | `#0A0C0B` | `10, 12, 11` | Text on the green. |

## Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `bg` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#0A0C0B` | `10, 12, 11` | The dark theme's bg. |
| `surface` | `#151816` | `21, 24, 22` | The dark theme's surface. |
| `fg` | `#EEF1EC` | `238, 241, 236` | The dark theme's fg. |
| `muted` | `#959B95` | `149, 155, 149` | The dark theme's muted. |
| `line` | `#262A27` | `38, 42, 39` | The dark theme's line. |
| `accent` | `#3DDC97` | `61, 220, 151` | The dark theme's accent. |
| `accent-fg` | `#0A0C0B` | `10, 12, 11` | The dark theme's accent-fg. |

## Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `bg` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F6F7F4` | `246, 247, 244` | The light theme's bg. |
| `surface` | `#EAECE6` | `234, 236, 230` | The light theme's surface. |
| `fg` | `#0D100E` | `13, 16, 14` | The light theme's fg. |
| `muted` | `#5B615C` | `91, 97, 92` | The light theme's muted. |
| `line` | `#DADFD7` | `218, 223, 215` | The light theme's line. |
| `accent` | `#0A7A4B` | `10, 122, 75` | The light theme's accent. |
| `accent-fg` | `#FFFFFF` | `255, 255, 255` | The light theme's accent-fg. |

## Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| fg | bg | Light theme | 17.79:1 | AAA |
| muted | bg | Light theme | 5.90:1 | AA |
| accent | bg | Light theme | 5.01:1 | AA |
| muted | surface | Light theme | 5.33:1 | AA |
| accent-fg | accent | Light theme | 5.39:1 | AA |
| fg | bg | Dark theme | 17.22:1 | AAA |
| muted | bg | Dark theme | 6.91:1 | AA |
| accent | bg | Dark theme | 11.10:1 | AAA |
| muted | surface | Dark theme | 6.30:1 | AA |
| accent-fg | accent | Dark theme | 11.10:1 | AAA |

Use only these pairs for text. Anything else: check it reaches 4.5:1 (3:1 for large text) before using it.
