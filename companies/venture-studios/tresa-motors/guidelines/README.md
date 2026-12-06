# Tresa Motors — Brand guidelines

How the brand looks and speaks on its website, taken from [machanigroup/tresa-motors-website](https://github.com/machanigroup/tresa-motors-website). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

## Type scale

Fluid sizes use `clamp()` and reach their largest size on wide screens.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(36px, 6.6vw, 95px)` | 1.05 | 2px | 500 | Page title (h1), Excon, uppercase. 36px minimum so ENGINEERING fits a 320px phone. |
| `h2` | `clamp(28px, 2.8vw, 40px)` | 1.3 | 2px | 500 | Section title, Excon, uppercase. |
| `h3` | `clamp(18px, 1.53vw, 22px)` | 1.3 | 2px | 500 | Card and block title, Excon, uppercase. |
| `lead` | `clamp(17px, 1.39vw, 20px)` | 1.6 | 0 | 400 | Statements and intros, Poppins. |
| `body` | `15px` | 1.7 | 0 | 400 | Paragraphs and lists, Poppins. |
| `small` | `13px` | 1.6 | 0 | 400 | Dates, meta, captions. |
| `eyebrow` | `13px` | 1.6 | 3px | 500 | Kickers, labels and buttons, uppercase. |

## Headings

These rules are checked by the website's UI suite (`tests/ui/checks/wrap.ts` in [machanigroup/tresa-motors-website](https://github.com/machanigroup/tresa-motors-website)) and apply to anything set in the brand's type:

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
| container | `1250px` | Content column (95px gutters at 1440, 20px on phones). |
| grid-gap | `clamp(12px, 4vw, 30px)` | 12-column grid gap. |
| section-y | `80px` | Section vertical padding on phones. |
| section-y-lg | `120px` | Section vertical padding from 1024px. |
| card-pad | `24px` | Card padding on phones. |
| card-pad-lg | `40px` | Card padding from 1024px. |
| stack-title | `24px` | Title to body. |
| stack-para | `16px` | Between paragraphs. |
| stack-section | `60px` | Section head to its content. |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Cards, panels and photos. |
| icon | `12px` | App icon tile. |
| full | `9999px` | Buttons and round controls. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| ease | `power3.out (cubic-bezier(0.215, 0.61, 0.355, 1))` | Reveals (GSAP). |
| ease-in-out | `expo.inOut` | Sliders. |
| duration | `700ms` | Reveals; 0 with reduced motion. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Voice and tone

- Engineering-led and confident: heavy electric trucks and axial flux motors made in India.
- Headlines are short claims, set in capitals by the type style (write them in sentence case; the CSS uppercases): "Dreams can be measured in tons!", "Big visions are realized through small steps".
- Use numbers and units precisely (kW, kWh, tons, rupees with lakh).

## Imagery

- Trucks, motors and the workshop on a dark ground; product renders on the ink background.
- Faint grid lines show through transparent sections; only cards get a fill.

## Other rules

- Text may only start on a 12-column grid column start, or a column start plus the card padding.
- One Button component: primary, secondary, link, icon; sizes 52px and 44px.
- Headings: the site joins a title's last two words with a no-break space (keepLastWords) when the title has more than four words and its last word is 12 characters or fewer.

## Sources

- `src/styles/global.css`
- `src/layouts/Layout.astro`
- `src/lib/text.ts`

Shared rules for every group website are in [`group/guidelines/web-rules.md`](../../../../group/guidelines/web-rules.md).
