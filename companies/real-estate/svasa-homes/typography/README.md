# Svasa Homes — Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Headlines (display, headline, title) | Newsreader | A soft, optically sized serif that stays smooth from captions to hero sizes. font-optical-sizing: auto. |
| Body, interface, labels and figures | Inter | font-feature-settings "kern", "cv11"; letter-spacing -0.006em on body. Labels and figures (the "mono" role) are Inter with tabular numbers, never a monospace font. |
| Kannada text | Noto Serif Kannada | Only for words in Kannada script. |

## Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Newsreader | 200-800 (variable, optical size 6-72); headings at 340 | normal, italic | [Google Fonts (self-hosted through @fontsource-variable/newsreader)](https://fonts.google.com/specimen/Newsreader) | SIL Open Font License 1.1 | [`fonts/newsreader/`](fonts/newsreader/) |
| Inter | 100-900 (variable, optical size) | normal | [Google Fonts (self-hosted through @fontsource-variable/inter)](https://fonts.google.com/specimen/Inter) | SIL Open Font License 1.1 | [`fonts/inter/`](fonts/inter/) |
| Noto Serif Kannada | 100-900 (variable) | normal | [Google Fonts (self-hosted through @fontsource-variable/noto-serif-kannada)](https://fonts.google.com/specimen/Noto+Serif+Kannada) | SIL Open Font License 1.1 | [`fonts/noto-serif-kannada/`](fonts/noto-serif-kannada/) |

## Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `sans` | `"Inter Variable", "Inter", ui-sans-serif, system-ui, sans-serif` |
| `display` | `"Newsreader Variable", "Newsreader", ui-serif, Georgia, serif` |
| `kannada` | `"Noto Serif Kannada Variable", "Noto Serif Kannada", serif` |

## Files

Each folder in [`fonts/`](fonts/) holds the family's files from [Google Fonts](https://github.com/google/fonts) and its licence (`license-ofl.txt`). Variable fonts carry their axes in the name (`-wght`, `-opsz-wght`). Keep the licence file next to the fonts whenever you copy them. Beside each font file are two smaller ones that `bash scripts/fonts.sh` writes from it: `<file>.woff2` (the whole font) and `<file>-latin.woff2` (the Latin subset; none for a font without Latin letters). The package's `fonts.css` loads the Latin file for Latin text and the whole font only for other characters.

Type scale, heading rules and usage are in [`../guidelines/README.md`](../guidelines/README.md).
