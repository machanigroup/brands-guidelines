# Azara Beach House — Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Headings and display | Cormorant Garamond | Light (300) in both themes; do not bump weights in the light theme. |
| Body, navigation and labels | Jost | Body 400 at line-height 1.7. Labels use wide tracking (0.15em to 0.4em), uppercase. |

## Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Cormorant Garamond | 300 (headings), 400, 500, 600 | normal, italic (400) | [Google Fonts (self-hosted through @fontsource/cormorant-garamond)](https://fonts.google.com/specimen/Cormorant+Garamond) | SIL Open Font License 1.1 | [`fonts/cormorant-garamond/`](fonts/cormorant-garamond/) |
| Jost | 300, 400 (body), 500 | normal | [Google Fonts (self-hosted through @fontsource/jost)](https://fonts.google.com/specimen/Jost) | SIL Open Font License 1.1 | [`fonts/jost/`](fonts/jost/) |

## Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `serif` | `"Cormorant Garamond", Georgia, serif` |
| `sans` | `"Jost", system-ui, sans-serif` |

## Files

Each folder in [`fonts/`](fonts/) holds the family's files from [Google Fonts](https://github.com/google/fonts) and its licence (`license-ofl.txt`). Variable fonts carry their axes in the name (`-wght`, `-opsz-wght`). Keep the licence file next to the fonts whenever you copy them. Beside each font file are two smaller ones that `bash scripts/fonts.sh` writes from it: `<file>.woff2` (the whole font) and `<file>-latin.woff2` (the Latin subset; none for a font without Latin letters). The package's `fonts.css` loads the Latin file for Latin text and the whole font only for other characters.

Type scale, heading rules and usage are in [`../guidelines/README.md`](../guidelines/README.md).
