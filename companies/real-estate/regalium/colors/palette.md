# Regalium by Svasa — Color palette

> [!NOTE]
> Exact values from the live website's code: [machanigroup/regalium-website](https://github.com/machanigroup/regalium-website) (`src/styles/global.css`).
> Change a colour on the website and here together.

## Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `navy` | `#010F1A` | `1, 15, 26` | Inverted bands and the location hero. |
| `gold` | `#BB924D` | `187, 146, 77` | Gold that stays the same in both themes: header, hero and journal eyebrows, pills and ornaments (2.6:1 on white: not small text on light backgrounds). |
| `gold-light` | `#DBB477` | `219, 180, 119` | Gold text on navy, in both themes. |
| `white` | `#FFFFFF` | `255, 255, 255` | Text on navy, in both themes. |

## Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `brand` | `#0211A2` | `2, 17, 162` | Regalium blue: headings and brand marks. |
| `gold` | `#BB924D` | `187, 146, 77` | Gold rules and ornaments (not small text). |
| `gold-ink` | `#7D5E26` | `125, 94, 38` | Gold for small text on paper (4.9:1). |
| `surface` | `#FFFFFF` | `255, 255, 255` | Page background. |
| `ink` | `#333333` | `51, 51, 51` | Default text. |
| `paper` | `#ECE8DC` | `236, 232, 220` | Paper bands. |
| `body-copy` | `#5C5857` | `92, 88, 87` | Body copy. |
| `year-idle` | `#757575` | `117, 117, 117` | Idle years in the timeline. |
| `lead-copy` | `#0F0F0F` | `15, 15, 15` | Lead paragraphs. |

## Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `brand` | `#F2EEE7` | `242, 238, 231` | Brand text turns ivory in dark. |
| `gold` | `#DBB477` | `219, 180, 119` | Gold rules. |
| `gold-ink` | `#DBB477` | `219, 180, 119` | Gold small text (8:1 on paper). |
| `surface` | `#181715` | `24, 23, 21` | Page background. |
| `ink` | `#F2EEE7` | `242, 238, 231` | Default text. |
| `paper` | `#24231F` | `36, 35, 31` | Paper bands. |
| `body-copy` | `#DBD7D1` | `219, 215, 209` | Body copy. |
| `year-idle` | `#AAA59D` | `170, 165, 157` | Idle years. |
| `lead-copy` | `#F2EEE7` | `242, 238, 231` | Lead paragraphs. |

## Inverted

One band, whatever the theme. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted` in `tokens.json`); `paper` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#010F1A` | `1, 15, 26` | Band background: navy. |
| `brand` | `#FFFFFF` | `255, 255, 255` | Brand text: white. |
| `ink` | `#FFFFFF` | `255, 255, 255` | Default text: white. |
| `body-copy` | `#FFFFFFD9` | `255, 255, 255, 0.85` | Body copy: white at 85%. |
| `lead-copy` | `#FFFFFF` | `255, 255, 255` | Lead paragraphs: white. |
| `gold-ink` | `#DBB477` | `219, 180, 119` | Gold small text: light gold. |

## Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| brand | surface | Light theme | 13.09:1 | AAA |
| ink | surface | Light theme | 12.63:1 | AAA |
| body-copy | surface | Light theme | 7.03:1 | AAA |
| gold-ink | paper | Light theme | 4.90:1 | AA |
| ink | surface | Dark theme | 15.49:1 | AAA |
| body-copy | surface | Dark theme | 12.50:1 | AAA |
| gold-ink | paper | Dark theme | 8.09:1 | AAA |
| ink | paper | Inverted | 19.36:1 | AAA |
| body-copy | paper | Inverted | 13.95:1 | AAA |
| gold-ink | paper | Inverted | 9.96:1 | AAA |
