# Svasa Homes — Brand guidelines

How the brand looks and speaks on its website, taken from [machanigroup/svasa-homes-website](https://github.com/machanigroup/svasa-homes-website) (svasahomes.com). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

## Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(2.5rem, max(min(13vw, 3.5rem), 11vw), 11rem)` | 0.92 | -0.025em | 340 | Hero words ("Basavanagudi." fits one line at 320px). |
| `headline` | `clamp(2.5rem, 6vw, 5.5rem)` | 1 | -0.02em | 340 | Section headlines. |
| `title` | `clamp(1.75rem, 3.2vw, 2.75rem)` | 1.1 | -0.01em | 340 | Card and block titles. |
| `lede` | `clamp(1.25rem, 2.1vw, 1.75rem)` | 1.35 | -0.01em | 400 | Introductions (a 1.25 ratio for text). |
| `button` | `0.75rem` | 1 | 0.12em | 500 | Buttons and chips: Inter capitals, like HOMES and LIFE in the logos. |

## Headings

These rules are checked by the website's UI suite (`tests/ui/checks.ts` in [machanigroup/svasa-homes-website](https://github.com/machanigroup/svasa-homes-website)) and apply to anything set in the brand's type:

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
| shell | `90rem` | Maximum content width. |
| shell-pad | `1rem` | Side padding on phones. |
| shell-pad-sm | `2rem` | Side padding from 640px. |
| shell-pad-lg | `3rem` | Side padding from 1024px. |
| button-height | `3rem` | Minimum button height. |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| button | `10px` | Buttons and chips: friendlier than square, still architectural, never a pill. |
| focus | `6px` | Focus ring corners. |
| card-sm | `1.25rem` | Small cards. |
| card | `1.5rem` | Cards. |
| card-lg | `2rem` | Large panels and films. |
| full | `999px` | Round icon buttons only. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out-expo | `cubic-bezier(0.16, 1, 0.3, 1)` | Every hover, wipe and reveal (GSAP expo.out). |
| duration-hover | `500ms` | Button colour change. |
| duration-wipe | `600ms` | The second colour wiping up a button from its bottom edge. |
| duration-reveal | `700ms` | Section reveals. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Voice and tone

- The residential brand of Machani Group in Bengaluru (Basavanagudi).
- Calm and architectural: describe light, greenery, materials and how a day feels in the home, not specifications alone.
- Colours and words are drawn from the building: night sky, granite, brass, pool water.
- The journal is helpful and practical ("Natural Light", "Proximity to Greenery"); cite studies by name.

## Imagery

- Architecture and daily life in the building: dusk to night, the pool, amenities, residences.
- Films and photos run edge to edge in rounded panels (1.25rem to 2rem).
- Never place text on a photo without the ghost button style or a veil.

## Other rules

- Focus: 2px solid brass, 3px offset, 6px corners.
- Selection: light brass on ink.

## Sources

- `src/styles/global.css`
- `public/logo/svasahomes.svg`

Shared rules for every group website are in [`group/guidelines/web-rules.md`](../../../../group/guidelines/web-rules.md).
