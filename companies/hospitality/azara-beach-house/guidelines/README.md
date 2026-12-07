# Azara Beach House — Brand guidelines

How the brand looks and speaks on its website, taken from [machanigroup/azara-website](https://github.com/machanigroup/azara-website). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

## Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `body-copy` | `1rem` | 1.7 | 0 | 400 | Jost body (`text-body-copy`; `text-body` is the body colour). |
| `label` | `0.75rem` | 1.6 | 0.3em | 400 | Uppercase labels and navigation (tracking-wider). |

## Headings

These rules are checked by the website's UI suite (`tests/ui/checks/wrap.ts` in [machanigroup/azara-website](https://github.com/machanigroup/azara-website)) and apply to anything set in the brand's type:

- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- **No single word on the last line.** An `h1` or `h2` must not end on one word on its own line. The exceptions:
  - **Four-word rule:** a heading of four words or fewer may end on one word.
  - **60% rule:** a last word at least 60% as wide as the heading's widest line is allowed (a long word such as "Tutankhamun" cannot be kept company).
  - A word longer than its line, which has to break, is allowed.
  - A heading that would still need more than six lines may end on one word (browsers balance at most six lines); give long titles a smaller size instead.
  - `data-allow-orphan` opts one heading out; say why in the markup.
- A word or address longer than its line breaks (`overflow-wrap`) instead of pushing the page sideways.
- Long titles get a smaller size on phones (`data-long-title`), so they read as a heading in a few lines, not a column of single words.

## Spacing

| Token | Value | Use |
| --- | --- | --- |
| breakpoint-lg | `75rem` | Desktop starts at 1200px; every iPad gets the tablet layout. |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| hairline | `2px` | Small controls. |
| card | `0.5rem` | Cards and sheets. |
| full | `9999px` | Pills, chips and the WhatsApp button. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out-expo | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals, clip reveals and drawn rules. |
| duration-reveal | `1100ms` | Fade and rise 40px. |
| duration-clip | `1000ms` | Headings rising from a mask; hero entrance. |
| duration-draw | `900ms` | Gold hairlines drawing from the left. |
| duration-ken-burns | `22s` | Hero drift to scale 1.07, alternate. |
| duration-ui | `300ms` | Hovers and control changes. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Voice and tone

- Warm luxury hospitality: a beach house with a team guests name ("Chef Vikram is a star").
- Short, sensory titles: "On the Water", "Dine & Unwind". Title case for section names.
- English is the source language; Hindi translations follow the English. Brand names are never translated.

## Imagery

- Cinematic photography of the house, the water and the food; hero video and Ken Burns drift.
- Text over photos sits in data-dark sections that keep the dark palette in both themes.

## Other rules

- Dark is the default theme; the light theme flips the same tokens.
- Tracking scale: luxury 0.15em, wide 0.2em, wider 0.3em, widest 0.4em.

## Sources

- `src/styles/theme.css`
- `src/styles/base.css`
- `src/styles/motion.css`
- `src/assets/azara-beach-house.svg`

Shared rules for every group website are in [`group/guidelines/web-rules.md`](../../../../group/guidelines/web-rules.md).
