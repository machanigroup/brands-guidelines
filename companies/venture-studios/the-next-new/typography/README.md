# The Next New — Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Everything: display, headings, body and interface | Hanken Grotesk | Display and titles at 500 with tight tracking (-0.045em to -0.035em); body 16px at 400. |
| Technical labels | Geist Mono | Rare; numbers in code. |

## Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Hanken Grotesk | 400, 500 used (variable 100-900) | normal | [Google Fonts](https://fonts.google.com/specimen/Hanken+Grotesk) | SIL Open Font License 1.1 | [`fonts/hanken-grotesk/`](fonts/hanken-grotesk/) |
| Geist Mono | 400-600 | normal | [Google Fonts](https://fonts.google.com/specimen/Geist+Mono) | SIL Open Font License 1.1 | [`fonts/geist-mono/`](fonts/geist-mono/) |

## Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `sans` | `"Hanken Grotesk", system-ui, sans-serif` |
| `mono` | `"Geist Mono", ui-monospace, monospace` |

## Files

Each folder in [`fonts/`](fonts/) holds the family's files from [Google Fonts](https://github.com/google/fonts) and its licence (`license-ofl.txt`). Variable fonts carry their axes in the name (`-wght`). Keep the licence file next to the fonts whenever you copy them. Beside each font file are two smaller ones that `bash scripts/fonts.sh` writes from it: `<file>.woff2` (the whole font) and `<file>-latin.woff2` (the Latin subset). The package's `fonts.css` loads the Latin file for Latin text and the whole font only for other characters.

The wordmark in the logo is Geist 500, outlined: it needs no font file.
