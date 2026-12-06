# Xarpie Labs — Brand guidelines

How the brand looks and speaks on its website, taken from [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website) (www.xarpie.com). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

## Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(52px, 7.6vw, 112px)` | 0.98 | -0.025em | 300 | Page titles (t-display). |
| `display-long` | `clamp(36px, 4.6vw, 68px)` | 1.04 | -0.025em | 300 | CMS titles over 48 characters (data-long-title). |
| `title` | `clamp(36px, 4.6vw, 64px)` | 1.02 | -0.02em | 300 | Section titles (t-title). |
| `lead` | `clamp(18px, 1.5vw, 21px)` | 1.5 | 0 | 400 | Leads, mute colour. |
| `body` | `17px` | 1.6 | 0 | 400 | Running text. |
| `mono` | `11.5px` | 1.4 | 0.12em | 400 | Labels, uppercase. |

## Headings

These rules are checked by the website's UI suite (`tests/e2e/ui/checks/wrap.ts` in [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website)) and apply to anything set in the brand's type:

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
| gutter | `clamp(20px, 4.5vw, 64px)` | Page gutter; every section sits inside it. |
| tap | `2.5rem` | Minimum tap target for links below 1024px. |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Everything. No rounded corners, no boxes for their own sake: structure comes from hairlines and type. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out-expo | `cubic-bezier(0.16, 1, 0.3, 1)` | Every reveal and the link underline. |
| duration-link | `600ms` | Link underline growing from the left. |
| duration-theme | `500ms` | Theme colour change. |
| duration-reveal | `700ms` | Reveals (GSAP expo.out, 700 to 1100ms). |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Voice and tone

- Declarative and evidence-led: "Build or buy is a question of evidence, not preference." "The foundation decides whether the intelligence works."
- Short sentences, no hype words. Claims are backed by a case or a number.
- Sentence case for every title; mono labels are the only capitals (set by CSS).

## Imagery

- Diagrams, lines and type before photographs; hairlines (ink at 10-11%) structure the page.
- Glass panels (80% bg with 16px blur) only for bars over content.

## Other rules

- Selection: blue with white text. Focus: 2px solid blue, 3px offset.
- Theme: system by default; data-theme on <html> overrides.

## Sources

- `src/styles/global.css`
- `src/layouts/Layout.astro`
- `src/lib/mark.ts`

Shared rules for every group website are in [`group/guidelines/web-rules.md`](../../../../group/guidelines/web-rules.md).
