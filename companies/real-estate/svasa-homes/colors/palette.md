# Svasa Homes — Color palette

> [!NOTE]
> Exact values from the live website's code: [machanigroup/svasa-homes-website](https://github.com/machanigroup/svasa-homes-website) (`src/styles/global.css`, `public/logo/svasahomes.svg`).
> Change a colour on the website and here together.

## Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `ink` | `#000000` | `0, 0, 0` | Night sky. Fixed black, any theme. |
| `paper` | `#FAF8F2` | `250, 248, 242` | Fixed paper white, buttons on photos. |
| `granite` | `#E4E6E3` | `228, 230, 227` | Granite: quiet fills. |
| `stone` | `#6B6F6A` | `107, 111, 106` | Stone: secondary text on paper. |
| `brass` | `#B0843A` | `176, 132, 58` | Brass: focus rings, button wipes, rules. |
| `brass-light` | `#D9B26A` | `217, 178, 106` | Light brass: selection, button wipes on dark. |
| `pool` | `#1F5F63` | `31, 95, 99` | Pool water: rare accent. |
| `logo-grey` | `#4D4C47` | `77, 76, 71` | Logo lettering (switched to currentColor on the site). |
| `logo-pink` | `#F05B78` | `240, 91, 120` | Logo leaf. |
| `logo-saffron` | `#E5A939` | `229, 169, 57` | Logo leaf. |
| `logo-green` | `#7CAF8B` | `124, 175, 139` | Logo leaf. |

## Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#F3EFE5` | `243, 239, 229` | Eggshell page background. |
| `fg` | `#1A1813` | `26, 24, 19` | Warm near-black text. |
| `surface` | `#E8E2D4` | `232, 226, 212` | Cards and raised panels. |
| `muted` | `#625C51` | `98, 92, 81` | Secondary text. |
| `accent` | `#7D5C24` | `125, 92, 36` | Brass deepened for small text (4.5:1 or more on canvas and surface). |

## Dark theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#000000` | `0, 0, 0` | Page background. |
| `fg` | `#F4F3EE` | `244, 243, 238` | Text. |
| `surface` | `#141513` | `20, 21, 19` | Cards and raised panels. |
| `muted` | `#9A9E96` | `154, 158, 150` | Secondary text. |
| `accent` | `#D9B26A` | `217, 178, 106` | Brass for text on black. |

## Inverted on light

The band on a light page: the dark theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `canvas` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#000000` | `0, 0, 0` | The dark theme's canvas. |
| `fg` | `#F4F3EE` | `244, 243, 238` | The dark theme's fg. |
| `surface` | `#141513` | `20, 21, 19` | The dark theme's surface. |
| `muted` | `#9A9E96` | `154, 158, 150` | The dark theme's muted. |
| `accent` | `#D9B26A` | `217, 178, 106` | The dark theme's accent. |

## Inverted on dark

The band on a dark page: the light theme's colours. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.dark` in `tokens.json`); `canvas` is its background and `fg` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `canvas` | `#F3EFE5` | `243, 239, 229` | The light theme's canvas. |
| `fg` | `#1A1813` | `26, 24, 19` | The light theme's fg. |
| `surface` | `#E8E2D4` | `232, 226, 212` | The light theme's surface. |
| `muted` | `#625C51` | `98, 92, 81` | The light theme's muted. |
| `accent` | `#7D5C24` | `125, 92, 36` | The light theme's accent. |

## Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text.

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| fg | canvas | Light theme | 15.45:1 | AAA |
| muted | canvas | Light theme | 5.77:1 | AA |
| accent | canvas | Light theme | 5.33:1 | AA |
| accent | surface | Light theme | 4.74:1 | AA |
| fg | canvas | Dark theme | 18.90:1 | AAA |
| muted | canvas | Dark theme | 7.71:1 | AAA |
| accent | canvas | Dark theme | 10.53:1 | AAA |
