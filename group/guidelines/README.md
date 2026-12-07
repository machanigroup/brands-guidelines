# Machani Group — Brand guidelines

How the brand looks and speaks on its website, taken from [machanigroup/machanigroup-website](https://github.com/machanigroup/machanigroup-website) (machanigroup.com). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

## Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `title-phone` | `clamp(2.25rem, min(12vw, 7svh), 3.5rem)` | 0.95 | -0.035em | 600 | Every page title on phones, the menu's sections and the history's years. |
| `title-phone-long` | `clamp(1.75rem, min(8.5vw, 5svh), 2.5rem)` | 0.95 | -0.035em | 600 | Long titles (data-long-title) on phones. |
| `rich-h1` | `2rem` | 1.05 | -0.035em | 600 | Headings inside CMS rich text. |
| `story-body` | `1.125rem` | 1.7 | 0 | 400 | Story text on phones, 40rem measure, 80% of fg. |
| `story-body-md` | `1.25rem` | 1.7 | 0 | 400 | Story text from 768px. |
| `caption` | `0.875rem` | 1.5 | 0 | 400 | Captions and sources, 60% of fg. |

## Headings

These rules are checked by the website's UI suite (`tests/e2e/ui/checks.ts` in [machanigroup/machanigroup-website](https://github.com/machanigroup/machanigroup-website)) and apply to anything set in the brand's type:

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
| margin | `24px` | Page side margin on phones. |
| margin-md | `40px` | Page side margin from 768px. |
| gap | `clamp(8px, 1vw, 14px)` | Gallery and grid gap. |
| band | `4rem` | Section band padding on phones. |
| band-md | `6rem` | Section band padding from 768px. |
| measure | `40rem` | Reading measure (about 70 characters). |
| top-phone | `max(3.5rem, calc(env(safe-area-inset-top) + 1.25rem))` | Room above a page title on phones. |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Everything: tiles, photos, bands, fields. |
| full | `9999px` | Dots and round controls only. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out | `ease-out` | The arrival veil fade. |
| ease-expo-out | `cubic-bezier(0.16, 1, 0.3, 1)` | GSAP expo.out: reveals and the splash glide. |
| ease-power3-out | `cubic-bezier(0.215, 0.61, 0.355, 1)` | GSAP power3.out: lettering rising. |
| duration-veil | `600ms` | Page arrival fade. |
| duration-short | `500ms` | Menu and tile changes. |
| duration-long | `1100ms` | Splash and hero moves. |
| duration-reduced | `1ms` | prefers-reduced-motion: everything finishes at once. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Voice and tone

- Tagline: "A family enterprise since 1940". The group speaks as a family, in the first person plural, with dates and names.
- Titles are short, sentence case, plain nouns: "A cooperative for weavers", "A name like breath", "Back to Yemmiganur".
- History is narrated and sourced: every story ends with a small "Sources:" line. State facts the owner has confirmed; leave out what cannot be confirmed.
- Legal copy says every company, name, logo and photograph on the site is owned by Machani Group. Never write "belongs to its owners" or "used with permission".

## Imagery

- Monochrome site: the only colour is the logo and its blue. Photos carry the colour.
- Each company tile's first photo shows what the company does today; archive photographs carry their printed captions and dates.
- Photos are cropped to their tile (4:5 in galleries) with a focus point; never stretched.

## Other rules

- Themes: Dark (black) and Light (eggshell), plus System. Section bands may be "Inverted" (the other theme's colours) or "Subtle" (5% of fg mixed into the canvas).
- Keyboard focus: 2px solid fg ring, 3px offset. Text fields darken their underline instead.
- Phones: a stand-alone link or button is at least 44 by 44px.

## Sources

- `src/styles/global.css`
- `src/lib/fonts.ts`
- `src/assets/machani_group.svg`

Shared rules for every group website are in [`group/guidelines/web-rules.md`](../../group/guidelines/web-rules.md).
