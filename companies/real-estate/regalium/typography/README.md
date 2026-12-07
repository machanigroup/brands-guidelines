# Regalium by Svasa — Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Serif headings | Bona Nova |  |
| Body and interface | Work Sans |  |
| Labels, years and figures | Chivo Mono | The bundled file is the variable font; set font-weight 300 or 400. |

## Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Bona Nova | 400 | normal | [Google Fonts (the site self-hosts the original TTF as "BonaNova")](https://fonts.google.com/specimen/Bona+Nova) | SIL Open Font License 1.1 | [`fonts/bona-nova/`](fonts/bona-nova/) |
| Work Sans | 100-900 (variable) | normal | [Google Fonts (the site self-hosts the variable TTF as "WorkSans")](https://fonts.google.com/specimen/Work+Sans) | SIL Open Font License 1.1 | [`fonts/work-sans/`](fonts/work-sans/) |
| Chivo Mono | 300 (family "ChivoMono"), 400 (family "ChivoMono-Regular") | normal | [Google Fonts (the site self-hosts the Light and Regular TTFs)](https://fonts.google.com/specimen/Chivo+Mono) | SIL Open Font License 1.1 | [`fonts/chivo-mono/`](fonts/chivo-mono/) |

## Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `serif` | `"BonaNova", "Bona Nova", Georgia, serif` |
| `sans` | `"WorkSans", "Work Sans", sans-serif` |
| `mono` | `"ChivoMono-Regular", "Chivo Mono", monospace` |
| `mono-light` | `"ChivoMono", "Chivo Mono", monospace` |

## Files

Each folder in [`fonts/`](fonts/) holds the family's files from [Google Fonts](https://github.com/google/fonts) and its licence (`license-ofl.txt`). Variable fonts carry their axes in the name (`-wght`, `-opsz-wght`). Keep the licence file next to the fonts whenever you copy them. Beside each font file are two smaller ones that `bash scripts/fonts.sh` writes from it: `<file>.woff2` (the whole font) and `<file>-latin.woff2` (the Latin subset; none for a font without Latin letters). The package's `fonts.css` loads the Latin file for Latin text and the whole font only for other characters.

Type scale, heading rules and usage are in [`../guidelines/README.md`](../guidelines/README.md).
