# Xarpie Labs — Color palette

> [!NOTE]
> From the CXO suite's Website content and build guide v7 (December 2026), slide 4: "Use exactly these values. Do not add new colours or fonts." Ink #121826, deep blue #3B5BDB, violet #7C3AED, teal #0EA5A4, slate text #414B5C, mist #EEF0F4, and light mist #F6F7FA as the ground of most zones. The dark theme is the guide's dark mockup (`xarpie_mockup_7_dark_3.html`, its `:root` and `#v7contrast-dark` styles).
> Change a colour on the website ([machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website)) and here together.

## Brand

The same in both themes.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `blue` | `#3B5BDB` | `59, 91, 219` | Deep blue: the mark's blue rings, the accent gradient's first stop. |
| `violet` | `#7C3AED` | `124, 58, 237` | Violet: the accent gradient's middle stop. |
| `teal` | `#0EA5A4` | `14, 165, 164` | Teal: the accent gradient's last stop. |

## Light theme

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#F6F7FA` | `246, 247, 250` | Light mist: the ground of most zones. |
| `surface` | `#FFFFFF` | `255, 255, 255` | White: cards and panels. |
| `mist` | `#EEF0F4` | `238, 240, 244` | Mist: quiet panels, chips and icon wells. |
| `ink` | `#121826` | `18, 24, 38` | Ink: headings and text. |
| `mute` | `#414B5C` | `65, 75, 92` | Slate text: body copy, leads and labels. |
| `blue` | `#3B5BDB` | `59, 91, 219` | Deep blue: links, buttons, focus and selection. |
| `blue-ink` | `#3B5BDB` | `59, 91, 219` | Deep blue text: eyebrows and links. |
| `violet` | `#7C3AED` | `124, 58, 237` | Violet accents: tags and diagram strokes. |
| `teal` | `#0EA5A4` | `14, 165, 164` | Teal accents: diagram strokes, dots and icons only; never text (2.83:1 on bg). |

## Dark theme

The guide's dark mockup. The roles are the light theme's; violet and teal are lighter so they read on night.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#0B0F1D` | `11, 15, 29` | Night: the ground of most zones. |
| `surface` | `#141B30` | `20, 27, 48` | Panels: cards and panels. |
| `mist` | `#0D1326` | `13, 19, 38` | Night mist: quiet panels, chips and icon wells. |
| `ink` | `#F2F5FD` | `242, 245, 253` | Frost: headings and text. |
| `mute` | `#C3CBE0` | `195, 203, 224` | Slate text on night: body copy, leads and labels. |
| `blue` | `#5B7BFF` | `91, 123, 255` | Blue: links, buttons, focus and selection. |
| `blue-ink` | `#9FB6FF` | `159, 182, 255` | Blue text on night: eyebrows and links. |
| `violet` | `#B89CFF` | `184, 156, 255` | Violet on night: tags and diagram strokes. |
| `teal` | `#5FE0D6` | `95, 224, 214` | Teal on night: diagram strokes, dots and icons. |

## Inverted on light

The band on a light page: the guide's ink zones (Principles, the Firm, contact accents), which stay dark in both themes. A section band set to Inverted takes these colours under the same names as the page's (`color.inverted.light` in `tokens.json`); `bg` is its background and `ink` its text. In CSS, `--color-inverted-*`, and the package's `.tone-inverted` (or `data-tone="inverted"`) helper sets them on the band.

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#121826` | `18, 24, 38` | Ink: the band's ground. |
| `surface` | `#1A2236` | `26, 34, 54` | Raised ink: cards on the band. |
| `ink` | `#F2F5FD` | `242, 245, 253` | Frost: text on the band. |
| `mute` | `#C9D0DE` | `201, 208, 222` | Slate on ink: body copy on the band. |
| `blue-ink` | `#9FB3FF` | `159, 179, 255` | Blue text on ink. |
| `violet` | `#B89CFF` | `184, 156, 255` | Violet on ink. |
| `teal` | `#5FE0D6` | `95, 224, 214` | Teal on ink. |

## Inverted on dark

The band on a dark page: a deeper night than the page, so the ink zone still reads as its own band (`color.inverted.dark` in `tokens.json`).

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `bg` | `#070A14` | `7, 10, 20` | Deep night: the band's ground on a night page. |
| `surface` | `#10182E` | `16, 24, 46` | Raised deep night: cards on the band. |
| `ink` | `#F2F5FD` | `242, 245, 253` | Frost: text on the band. |
| `mute` | `#C3CBE0` | `195, 203, 224` | Slate on night: body copy on the band. |
| `blue-ink` | `#A9BEFF` | `169, 190, 255` | Blue text on deep night. |
| `violet` | `#B89CFF` | `184, 156, 255` | Violet on deep night. |
| `teal` | `#5FE0D6` | `95, 224, 214` | Teal on deep night. |

## Gradient

| Token | Value | Usage |
| --- | --- | --- |
| `gradient.accent` | blue `#3B5BDB` 0%, violet `#7C3AED` 55%, teal `#0EA5A4` 100%, at 90deg | Accents only: rules, the typing cursor, icon strokes, progress and the method track. Never behind text, never as a fill for a whole panel. |

In CSS: `--gradient-accent` (the `linear-gradient(90deg, ...)`) and `--gradient-accent-stops` (the stops alone, for another angle: `linear-gradient(135deg, var(--gradient-accent-stops))`). The Tailwind v3 preset names it `bg-gradient-accent`.

## Contrast pairs

Text colour on background, WCAG 2 contrast. AA needs 4.5:1 for body text, 3:1 for large text. Light teal (`#0EA5A4`) is not a text colour: 2.83:1 on bg and 3.03:1 on surface, so use it only for strokes, dots and icons beside a label in another colour. In the dark theme, a label on a blue button is night (`bg`), not frost (frost on `#5B7BFF` is 3.37:1).

| Text | Background | Theme | Ratio | Passes |
| --- | --- | --- | --- | --- |
| ink | bg | Light theme | 16.55:1 | AAA |
| mute | bg | Light theme | 8.22:1 | AAA |
| blue-ink | bg | Light theme | 5.29:1 | AA |
| violet | bg | Light theme | 5.32:1 | AA |
| ink | surface | Light theme | 17.73:1 | AAA |
| mute | surface | Light theme | 8.80:1 | AAA |
| blue-ink | surface | Light theme | 5.67:1 | AA |
| violet | surface | Light theme | 5.70:1 | AA |
| ink | mist | Light theme | 15.54:1 | AAA |
| mute | mist | Light theme | 7.71:1 | AAA |
| blue-ink | mist | Light theme | 4.97:1 | AA |
| violet | mist | Light theme | 4.99:1 | AA |
| surface | blue | Light theme | 5.67:1 | AA |
| bg | blue | Dark theme | 5.20:1 | AA |
| ink | bg | Dark theme | 17.50:1 | AAA |
| mute | bg | Dark theme | 11.76:1 | AAA |
| blue-ink | bg | Dark theme | 9.64:1 | AAA |
| violet | bg | Dark theme | 8.40:1 | AAA |
| teal | bg | Dark theme | 11.92:1 | AAA |
| ink | surface | Dark theme | 15.66:1 | AAA |
| mute | surface | Dark theme | 10.53:1 | AAA |
| blue-ink | surface | Dark theme | 8.63:1 | AAA |
| violet | surface | Dark theme | 7.52:1 | AAA |
| teal | surface | Dark theme | 10.67:1 | AAA |
| ink | mist | Dark theme | 16.92:1 | AAA |
| mute | mist | Dark theme | 11.37:1 | AAA |
| blue-ink | mist | Dark theme | 9.32:1 | AAA |
| violet | mist | Dark theme | 8.12:1 | AAA |
| teal | mist | Dark theme | 11.53:1 | AAA |
| ink | bg | Inverted on light | 16.26:1 | AAA |
| mute | bg | Inverted on light | 11.45:1 | AAA |
| blue-ink | bg | Inverted on light | 8.75:1 | AAA |
| violet | bg | Inverted on light | 7.80:1 | AAA |
| teal | bg | Inverted on light | 11.08:1 | AAA |
| ink | surface | Inverted on light | 14.52:1 | AAA |
| mute | surface | Inverted on light | 10.23:1 | AAA |
| blue-ink | surface | Inverted on light | 7.82:1 | AAA |
| violet | surface | Inverted on light | 6.97:1 | AA |
| teal | surface | Inverted on light | 9.89:1 | AAA |
| ink | bg | Inverted on dark | 18.12:1 | AAA |
| mute | bg | Inverted on dark | 12.18:1 | AAA |
| blue-ink | bg | Inverted on dark | 10.82:1 | AAA |
| violet | bg | Inverted on dark | 8.69:1 | AAA |
| teal | bg | Inverted on dark | 12.35:1 | AAA |
| ink | surface | Inverted on dark | 16.15:1 | AAA |
| mute | surface | Inverted on dark | 10.85:1 | AAA |
| blue-ink | surface | Inverted on dark | 9.64:1 | AAA |
| violet | surface | Inverted on dark | 7.75:1 | AAA |
| teal | surface | Inverted on dark | 11.01:1 | AAA |
