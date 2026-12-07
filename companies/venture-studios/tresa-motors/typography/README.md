# Tresa Motors — Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Display: page, section and card titles | Excon | Not bundled here: get it from Fontshare. Always uppercase with 2px tracking. |
| Body, leads, labels and buttons | Poppins | Eyebrows and buttons: 13px, 500, 3px tracking, uppercase. |

## Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Excon | 400, 500, 700 (titles at 500) | normal | Fontshare by Indian Type Foundry (https://www.fontshare.com/fonts/excon), loaded from api.fontshare.com | ITF Free Font License (free for commercial use; redistribution of the font files is not allowed) | Not redistributable: get it from the source |
| Poppins | 300, 400, 500, 600 | normal | [Google Fonts](https://fonts.google.com/specimen/Poppins) | SIL Open Font License 1.1 | [`fonts/poppins/`](fonts/poppins/) |

## Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `display` | `"Excon", "Poppins", sans-serif` |
| `body` | `"Poppins", sans-serif` |

## Files

Each folder in [`fonts/`](fonts/) holds the family's files from [Google Fonts](https://github.com/google/fonts) and its licence (`license-ofl.txt`). Variable fonts carry their axes in the name (`-wght`, `-opsz-wght`). Keep the licence file next to the fonts whenever you copy them. Beside each font file are two smaller ones that `bash scripts/fonts.sh` writes from it: `<file>.woff2` (the whole font) and `<file>-latin.woff2` (the Latin subset; none for a font without Latin letters). The package's `fonts.css` loads the Latin file for Latin text and the whole font only for other characters.

> [!IMPORTANT]
> Excon is licensed under the ITF Free Font License (free for commercial use; redistribution of the font files is not allowed). Its files are not kept in this repository: Fontshare by Indian Type Foundry (https://www.fontshare.com/fonts/excon), loaded from api.fontshare.com.

Type scale, heading rules and usage are in [`../guidelines/README.md`](../guidelines/README.md).
