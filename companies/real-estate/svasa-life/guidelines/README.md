# Svasa Life — Brand guidelines

How the brand looks and speaks on its website, taken from [machanigroup/svasa-life-website](https://github.com/machanigroup/svasa-life-website). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

## Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens. Headlines and article titles are EB Garamond, sized per section in the website's designs; there is no shared display size yet.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `body` | `15px` | 1.6 | 0 | 300 | Running text, Roboto Light. |

## Headings

These rules are checked by the website's UI suite (`tests/e2e/ui/checks.ts` in [machanigroup/svasa-life-website](https://github.com/machanigroup/svasa-life-website)) and apply to anything set in the brand's type:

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
| breakpoint-m | `750px` | Phone to tablet (the original theme's breakpoints). |
| breakpoint-t | `900px` | Tablet. |
| breakpoint-d | `1100px` | Small desktop. |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Photos, cards and panels. |
| sm | `4px` | Small inputs. |
| chip | `10px` | Chips and buttons. |
| full | `999px` | Pills and round controls. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| ease | `cubic-bezier(0.22, 1, 0.36, 1)` | --ease-svasa: every reveal and hover. |
| duration-fast | `300ms` | Hovers. |
| duration-theme | `350ms` | Theme crossfade, only while the reader switches themes. |
| duration-base | `600ms` | Reveals. |
| duration-slow | `1200ms` | Hero and image reveals. |
| duration-reduced | `0.01ms` | prefers-reduced-motion. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Voice and tone

- Tagline: "Inspiring people, places, and ideas". Svasa Life is the lifestyle magazine of the Svasa brand.
- Editorial and curious: art, design, architecture, craft and culture, written as features and interviews.
- Credits are part of the voice: "Words by <name>." and "Image courtesy <source>." close a story.
- Titles may be long and descriptive, in title case as written by the author; keep the author's wording.

## Imagery

- Photography leads: full-bleed features, artworks shown whole, credited every time.
- Images fade in as they load; never animate a photo's colour.
- Overlays on photos use a 45% (light) or 55% (dark) veil so text reads.

## Other rules

- Dark mode is a class on <html> (`dark`), set before first paint.
- Focus: 1px solid currentColor, 3px offset.

## Sources

- `src/styles/tokens.css`
- `src/styles/fonts.css`
- `src/styles/motion.css`
- svasa-homes-website: public/logo/svasalife.svg

Shared rules for every group website are in [`group/guidelines/web-rules.md`](../../../../group/guidelines/web-rules.md).
