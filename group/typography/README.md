# Machani Group — Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Display and body | Figtree | Its soft, open shapes sit closest to the rounded wordmark. Display: weight 600, letter-spacing -0.035em, line-height 0.95. Fallback: "Figtree Fallback" (Arial or Roboto with size-adjust 101.53%, ascent 93.57%, descent 24.62%) so text does not reflow. |
| Code (rich text only) | System monospace | Never used for display or labels. |

## Families

| Typeface | Weights | Styles | Source | Licence | Files here |
| --- | --- | --- | --- | --- | --- |
| Figtree | 300-800 (variable) | normal, italic | [Google Fonts](https://fonts.google.com/specimen/Figtree) | SIL Open Font License 1.1 | [`fonts/figtree/`](fonts/figtree/) |
| System monospace | 400 | normal | System (ui-monospace, SFMono-Regular, Menlo) | n/a | Not redistributable: get it from the source |

## Font stacks

As the website declares them (CSS `font-family`):

| Name | Stack |
| --- | --- |
| `sans` | `"Figtree", "Figtree Fallback", system-ui, sans-serif` |
| `mono` | `ui-monospace, SFMono-Regular, Menlo, monospace` |

## Files

Each folder in [`fonts/`](fonts/) holds the family's files from [Google Fonts](https://github.com/google/fonts) and its licence (`license-ofl.txt`). Variable fonts carry their axes in the name (`-wght`, `-opsz-wght`). Keep the licence file next to the fonts whenever you copy them.

Type scale, heading rules and usage are in [`../guidelines/README.md`](../guidelines/README.md).
