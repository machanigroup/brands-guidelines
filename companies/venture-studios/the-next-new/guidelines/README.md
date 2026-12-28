# The Next New — Brand guidelines

How the brand looks and speaks on its website, taken from [machanigroup/the-next-new-website](https://github.com/machanigroup/the-next-new-website). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

## Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(3rem, 7.4vw, 7.25rem)` | 0.95 | -0.045em | 500 | The page's h1. |
| `equation` | `clamp(2.5rem, 6.2vw, 6rem)` | 1.02 | -0.045em | 500 | The how-it-works equation (Founders + The Next New + Machani Group = a company). |
| `title` | `clamp(2rem, 3.4vw, 3rem)` | 1.05 | -0.035em | 500 | Section titles (h2). |
| `lede` | `clamp(1.5rem, 2.5vw, 2.25rem)` | 1.22 | -0.025em | 400 | Large statements under a title. |
| `figure` | `clamp(2.25rem, 4vw, 3.75rem)` | 1 | -0.045em | 400 | Figures (8, 7,000+, 104,032). |
| `body` | `1rem` | 1.5 | 0 | 400 | Running text. |
| `label` | `0.8125rem` | 1.4 | 0.01em | 400 | Labels and metadata, in muted. |

## Headings

These rules are checked by the website's UI suite (`@machanigroup/astro-site-kit/testing`) and apply to anything set in the brand's type:

- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- **No single word on the last line.** An `h1` or `h2` must not end on one word on its own line. The exceptions:
  - **Four-word rule:** a heading of four words or fewer may end on one word.
  - **60% rule:** a last word at least 60% as wide as the heading's widest line is allowed.
  - A word longer than its line, which has to break, is allowed.
  - `data-allow-orphan` opts one heading out; say why in the markup.
- A word or address longer than its line breaks (`overflow-wrap`) instead of pushing the page sideways.

## Grid and spacing

- A 12-column grid, max 1440px wide: 20px side margins and 20px gaps on phones, 40px margins and 24px gaps from 768px. Every block starts on a column line: four-up rows on columns 1, 4, 7 and 10; three-up on 1, 5 and 9; halves on 1 and 7.
- Section titles start on the left margin; a link beside a title ends on the right margin, on the title's baseline.
- Every gap between sections is the same (`spacing.section`); full-width bands sit flush and carry the same space inside.

| Token | Value | Use |
| --- | --- | --- |
| gutter | `1.25rem` | Page side margin on phones. |
| gutter-wide | `2.5rem` | Page side margin from 768px. |
| gap | `1.5rem` | Gap between the 12 grid columns from 768px (1.25rem on phones). |
| section | `clamp(5.5rem, 10vw, 9rem)` | Space between sections: 144px on desktop, 88px on phones. |
| sub | `clamp(4.5rem, 7vw, 6.5rem)` | Space between parts inside a section. |
| inset | `clamp(1.5rem, 3vw, 2.5rem)` | Text inset inside cards and over media: 24px, 40px from 768px. |
| wide | `90rem` | The widest the page gets (1440px). |
| tap | `2.75rem` | Buttons and pills (the UI suite requires 40px on phones). |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Photos, films, cards and bands. |
| tile | `1.25rem` | Tiles in the phone menu. |
| full | `9999px` | Pills, the phone bar and round buttons. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals, zooms, the menu and the logo letters. |
| ease-in-out | `cubic-bezier(0.65, 0, 0.35, 1)` | The splash mark flying to the header. |
| duration-fast | `200ms` | Hover and colour changes. |
| duration-menu | `350ms` | The phone menu opening. |
| duration-reveal | `900ms` | Blocks rising in as they arrive. |
| duration-step | `7000ms` | Each how-it-works step before the next. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once, the splash does not play, the steps do not advance and content is visible without JavaScript.

## Imagery

- Real people and real work: the studio's own film and photographs of its teams, programmes and products. Stock footage only where the studio has none, and never presented as the studio's own.
- Photos and films run edge to edge in their grid columns, square-cornered, no frames or shadows.
- Leadership portraits in greyscale.

## Voice and tone

- Plain and factual, written for investors and partners first: what the studio builds, with whom, and the numbers behind it ("8 ventures", "7,000+ AI engineers trained").
- Short declarative sentences. No hype words, no claims, dates or figures the studio has not published.
- Sentence case for every title and button.
