# Xarpie Labs — Typography

> [!NOTE]
> From the CXO suite's Website content and build guide v7 (December 2026), slide 4: "Use exactly these values. Do not add new colours or fonts."

| Role | Typeface | Notes |
| --- | --- | --- |
| Headings: H1, H2, H3 | Sora | Bold (700). H1 64-80px, H2 36-46px, H3 19-24px on desktop. |
| Body and interface | IBM Plex Sans | 15-18px; body 16px, line-height 1.6. |
| Labels, tags, eyebrows | IBM Plex Mono | Capitals, 11-12px (11.5px), 0.16em tracking. |

## Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Sora | 100-800 (variable); headings 700 | normal | [Google Fonts](https://fonts.google.com/specimen/Sora) | SIL Open Font License 1.1 | [`fonts/sora/`](fonts/sora/) |
| IBM Plex Sans | 100-700 (variable, width 85-100); body 400, emphasis 500-600 | normal | [Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Sans) | SIL Open Font License 1.1 | [`fonts/ibm-plex-sans/`](fonts/ibm-plex-sans/) |
| IBM Plex Mono | 400, 500, 600 | normal | [Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Mono) | SIL Open Font License 1.1 | [`fonts/ibm-plex-mono/`](fonts/ibm-plex-mono/) |

## Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `serif` | `Sora, "IBM Plex Sans", system-ui, sans-serif` |
| `sans` | `"IBM Plex Sans", system-ui, sans-serif` |
| `mono` | `"IBM Plex Mono", ui-monospace, Menlo, monospace` |

> [!IMPORTANT]
> `serif` is the heading slot: the group's sites set headings in `font-serif` / `var(--font-serif)`. For Xarpie Labs it holds Sora, a geometric sans, not a serif. The name stays so every heading class and rule keeps working; there is no separate `display` font.

## Files

Each folder in [`fonts/`](fonts/) holds the family's files from [google/fonts](https://github.com/google/fonts) (`ofl/sora`, `ofl/ibmplexsans`, `ofl/ibmplexmono`) and its licence (`license-ofl.txt`, the folder's `OFL.txt`). Variable fonts carry their axes in the name (`-wght`, `-wdth-wght`); IBM Plex Mono is static, one file per weight. Keep the licence file next to the fonts whenever you copy them. Beside each font file are two smaller ones that `bash scripts/fonts.sh` writes from it: `<file>.woff2` (the whole font) and `<file>-latin.woff2` (the Latin subset). The package's `fonts.css` loads the Latin file for Latin text and the whole font only for other characters.

Type scale, heading rules and usage are in [`../guidelines/README.md`](../guidelines/README.md).
