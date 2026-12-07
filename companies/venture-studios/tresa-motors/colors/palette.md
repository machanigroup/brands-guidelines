# Tresa Motors — Color palette

> [!NOTE]
> Exact values from the live website's code: [machanigroup/tresa-motors-website](https://github.com/machanigroup/tresa-motors-website) (`src/styles/global.css`).
> Change a colour on the website and here together.

## Brand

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

## Inverted

One band, whatever the theme. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted` in `tokens.json`); `paper` is its background and `text` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `paper` | `#F9F9F9` | `249, 249, 249` | Band background: paper. |
| `text` | `#000000B3` | `0, 0, 0, 0.7` | Body copy: black at 70%. |
| `heading` | `#000000` | `0, 0, 0` | Headings, strong text and copy that is mist on dark. |
| `muted` | `#00000099` | `0, 0, 0, 0.6` | Secondary copy (mist at 70% or 80% on dark): black at 60%. |
| `rule` | `#0000001A` | `0, 0, 0, 0.1` | Borders (white at 10% on dark): black at 10%. |

## Contrast pairs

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
