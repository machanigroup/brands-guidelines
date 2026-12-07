# Svasa Life — Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Display, headlines, pull quotes | EB Garamond | The family name on the site is "EB Garamond Variable". |
| Body and interface | Roboto | Body is Roboto Light (300) at 15px. Only Latin and Latin Extended are loaded on the site. |

## Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| EB Garamond | 400-800 (variable) | normal, italic | [Google Fonts (self-hosted on the site through Fontsource)](https://fonts.google.com/specimen/EB+Garamond) | SIL Open Font License 1.1 | [`fonts/eb-garamond/`](fonts/eb-garamond/) |
| Roboto | 300, 400 | normal, italic (300) | [Google Fonts (self-hosted through Fontsource)](https://fonts.google.com/specimen/Roboto) | SIL Open Font License 1.1 | [`fonts/roboto/`](fonts/roboto/) |

## Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `sans` | `"Roboto", ui-sans-serif, system-ui, sans-serif` |
| `serif` | `"EB Garamond Variable", "EB Garamond", ui-serif, Georgia, serif` |

## Files

Each folder in [`fonts/`](fonts/) holds the family's files from [Google Fonts](https://github.com/google/fonts) and its licence (`license-ofl.txt`). Variable fonts carry their axes in the name (`-wght`, `-opsz-wght`). Keep the licence file next to the fonts whenever you copy them. Beside each font file are two smaller ones that `bash scripts/fonts.sh` writes from it: `<file>.woff2` (the whole font) and `<file>-latin.woff2` (the Latin subset; none for a font without Latin letters). The package's `fonts.css` loads the Latin file for Latin text and the whole font only for other characters.

Type scale, heading rules and usage are in [`../guidelines/README.md`](../guidelines/README.md).
