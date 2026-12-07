# Xarpie Labs — Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Speaks: headings and display | Newsreader | Light serif, letter-spacing -0.02em, line-height 1.02. |
| Explains: body and interface | Familjen Grotesk | Body 17px, line-height 1.6. |
| Labels: kickers, metadata | JetBrains Mono | 11.5px, 0.12em tracking, uppercase, mute colour. |

## Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Newsreader | 200-500 used (headings 300), optical size 6-72 | normal | [Google Fonts](https://fonts.google.com/specimen/Newsreader) | SIL Open Font License 1.1 | [`fonts/newsreader/`](fonts/newsreader/) |
| Familjen Grotesk | 400-700 | normal | [Google Fonts](https://fonts.google.com/specimen/Familjen+Grotesk) | SIL Open Font License 1.1 | [`fonts/familjen-grotesk/`](fonts/familjen-grotesk/) |
| JetBrains Mono | 400, 500 | normal | [Google Fonts](https://fonts.google.com/specimen/JetBrains+Mono) | SIL Open Font License 1.1 | [`fonts/jetbrains-mono/`](fonts/jetbrains-mono/) |

## Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `serif` | `"Newsreader", Georgia, serif` |
| `sans` | `"Familjen Grotesk", system-ui, sans-serif` |
| `mono` | `"JetBrains Mono", ui-monospace, monospace` |

## Files

Each folder in [`fonts/`](fonts/) holds the family's files from [Google Fonts](https://github.com/google/fonts) and its licence (`license-ofl.txt`). Variable fonts carry their axes in the name (`-wght`, `-opsz-wght`). Keep the licence file next to the fonts whenever you copy them. Beside each font file are two smaller ones that `bash scripts/fonts.sh` writes from it: `<file>.woff2` (the whole font) and `<file>-latin.woff2` (the Latin subset; none for a font without Latin letters). The package's `fonts.css` loads the Latin file for Latin text and the whole font only for other characters.

Type scale, heading rules and usage are in [`../guidelines/README.md`](../guidelines/README.md).
