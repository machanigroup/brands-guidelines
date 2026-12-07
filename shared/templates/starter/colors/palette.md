# Starter — Color palette

> [!NOTE]
> The neutral brand of [machanigroup/astro-site-starter](https://github.com/machanigroup/astro-site-starter): neutral greys and one accent, so a new site starts from a plain page. It is no company's look. A site switches to its company's brand before it goes live.

## Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `accent` | `#1D4ED8` | `29, 78, 216` | The one accent: links, focus, the primary button. |

## Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#FAFAFA` | `250, 250, 250` | Page background. |
| `surface` | `#FFFFFF` | `255, 255, 255` | Raised areas: cards, fields, menus. |
| `fg` | `#171717` | `23, 23, 23` | Text. |
| `muted` | `#525252` | `82, 82, 82` | Secondary text, captions, field borders. |
| `line` | `#D4D4D4` | `212, 212, 212` | Decorative hairlines only; never the only cue, never text. |
| `accent` | `#1D4ED8` | `29, 78, 216` | Links, focus ring, primary button. |
| `accent-fg` | `#FFFFFF` | `255, 255, 255` | Text on the accent. |

## Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#141414` | `20, 20, 20` | Page background. |
| `surface` | `#1F1F1F` | `31, 31, 31` | Raised areas: cards, fields, menus. |
| `fg` | `#EDEDED` | `237, 237, 237` | Text. |
| `muted` | `#A3A3A3` | `163, 163, 163` | Secondary text, captions, field borders. |
| `line` | `#404040` | `64, 64, 64` | Decorative hairlines only; never the only cue, never text. |
| `accent` | `#7EA6FF` | `126, 166, 255` | Links, focus ring, primary button. |
| `accent-fg` | `#0A0A0A` | `10, 10, 10` | Text on the accent. |

## Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `bg` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#141414` | `20, 20, 20` | The dark theme's bg. |
| `surface` | `#1F1F1F` | `31, 31, 31` | The dark theme's surface. |
| `fg` | `#EDEDED` | `237, 237, 237` | The dark theme's fg. |
| `muted` | `#A3A3A3` | `163, 163, 163` | The dark theme's muted. |
| `line` | `#404040` | `64, 64, 64` | The dark theme's line. |
| `accent` | `#7EA6FF` | `126, 166, 255` | The dark theme's accent. |
| `accent-fg` | `#0A0A0A` | `10, 10, 10` | The dark theme's accent-fg. |

## Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `bg` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#FAFAFA` | `250, 250, 250` | The light theme's bg. |
| `surface` | `#FFFFFF` | `255, 255, 255` | The light theme's surface. |
| `fg` | `#171717` | `23, 23, 23` | The light theme's fg. |
| `muted` | `#525252` | `82, 82, 82` | The light theme's muted. |
| `line` | `#D4D4D4` | `212, 212, 212` | The light theme's line. |
| `accent` | `#1D4ED8` | `29, 78, 216` | The light theme's accent. |
| `accent-fg` | `#FFFFFF` | `255, 255, 255` | The light theme's accent-fg. |

## Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| fg | bg | Light theme | 17.18:1 | AAA |
| muted | bg | Light theme | 7.49:1 | AAA |
| accent | bg | Light theme | 6.42:1 | AA |
| fg | surface | Light theme | 17.93:1 | AAA |
| muted | surface | Light theme | 7.81:1 | AAA |
| accent | surface | Light theme | 6.70:1 | AA |
| accent-fg | accent | Light theme | 6.70:1 | AA |
| fg | bg | Dark theme | 15.74:1 | AAA |
| muted | bg | Dark theme | 7.30:1 | AAA |
| accent | bg | Dark theme | 7.71:1 | AAA |
| fg | surface | Dark theme | 14.08:1 | AAA |
| muted | surface | Dark theme | 6.53:1 | AA |
| accent | surface | Dark theme | 6.90:1 | AA |
| accent-fg | accent | Dark theme | 8.28:1 | AAA |

`line` is for decorative hairlines only (1.42:1 light, 1.78:1 dark): never text, and never the only thing that marks a control. Field borders use `muted`, which passes 3:1 for UI on `bg` and `surface` in both themes.
