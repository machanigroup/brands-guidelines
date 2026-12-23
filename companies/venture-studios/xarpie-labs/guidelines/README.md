# Xarpie Labs — Brand guidelines

How the brand looks and speaks, from the CXO suite's **Website content and build guide v7** (December 2026): slide 4 (logo, colour, type, rules) and slide 5 (layout and writing rules for every zone), with the dark theme from the guide's dark mockup. The website is [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website) (www.xarpie.com). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

> [!IMPORTANT]
> Slide 4: "Use exactly these values. Do not add new colours or fonts."

## Type scale

Fluid sizes use `clamp()` and reach the guide's largest size on wide screens. Headings are Sora Bold, body IBM Plex Sans, labels IBM Plex Mono in capitals.

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(40px, 6vw, 80px)` | 1.04 | -0.035em | 700 | Headline H1 (64-80px on desktop). |
| `display-long` | `clamp(34px, 4.4vw, 60px)` | 1.08 | -0.03em | 700 | CMS titles over 48 characters (data-long-title). |
| `title` | `clamp(28px, 3.4vw, 46px)` | 1.12 | -0.02em | 700 | Section H2 (36-46px on desktop). |
| `card-title` | `clamp(19px, 1.7vw, 24px)` | 1.25 | -0.01em | 700 | Card title H3 (19-24px). |
| `lead` | `clamp(16px, 1.3vw, 18px)` | 1.6 | 0 | 400 | The zone's optional lead line, slate text. |
| `body` | `16px` | 1.6 | 0 | 400 | Running text (15-18px). |
| `mono` | `11.5px` | 1.4 | 0.16em | 400 | Labels, eyebrows and tags, uppercase (11-12px). |

The hero punchline is Sora Bold 24-30px in ink on a near-white card.

## Headings

These rules are checked by the website's UI suite (`tests/e2e/ui/checks/wrap.ts` in [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website)) and apply to anything set in the brand's type:

- One `h1` per page. Each zone has an eyebrow (number and name, in mono capitals), one `h2` and an optional lead line.
- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- **No single word on the last line.** An `h1` or `h2` must not end on one word on its own line. The exceptions:
  - **Four-word rule:** a heading of four words or fewer may end on one word.
  - **60% rule:** a last word at least 60% as wide as the heading's widest line is allowed (a long word such as "Tutankhamun" cannot be kept company).
  - A word longer than its line, which has to break, is allowed.
  - A heading that would still need more than six lines may end on one word (browsers balance at most six lines); give long titles a smaller size instead.
  - `data-allow-orphan` opts one heading out; say why in the markup.
- A word or address longer than its line breaks (`overflow-wrap`) instead of pushing the page sideways.
- Long titles get a smaller size on phones (`data-long-title`), so they read as a heading in a few lines, not a column of single words.

## Layout

From slide 5:

- **Grid:** at most 1200px wide (`page-max`). Three columns on desktop, two on tablet, one on phones.
- **Cards** sit in normal flow only: no absolute positioning, no rotated or stacked cards. Each card shows in full without hover.
- **Zones:** an eyebrow (number and name), one H2 and an optional lead line. The menu scrolls to a zone; no menu item opens another page.
- **Zone padding:** 104px top and bottom (`zone`), 76px on phones (`zone-mobile`).
- **Check:** no two cards overlap at 1440px or 390px wide.
- **Grounds:** light mist (`bg`) for most zones; ink (the Inverted band) for Principles, the Firm and contact accents only.

## Spacing

| Token | Value | Use |
| --- | --- | --- |
| gutter | `clamp(20px, 4vw, 40px)` | Page gutter; every zone sits inside it. |
| page-max | `1200px` | The grid's widest. |
| zone | `104px` | Zone padding, top and bottom. |
| zone-mobile | `76px` | Zone padding on phones, top and bottom. |
| tap | `2.5rem` | Minimum tap target for links below 1024px. |

## Radius

The brand is rounded now (the previous brand had no radius).

| Token | Value | Use |
| --- | --- | --- |
| card | `16px` | Cards and panels. |
| pill | `999px` | Buttons and chips. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out-expo | `cubic-bezier(0.16, 1, 0.3, 1)` | Every reveal and the link underline. |
| duration-link | `600ms` | Link underline growing from the left. |
| duration-theme | `500ms` | Theme colour change. |
| duration-reveal | `700ms` | Reveals (GSAP expo.out, 700 to 1100ms). |
| duration-hero-clip | `6s` | Hero clips change every 6 seconds; the punchline matches the clip on screen. |
| duration-type | `34ms` | The hero punchline types out about 34ms per character, with a blinking cursor. |
| duration-band | `1.8s` | Domain bands advance every 1.8 seconds once they scroll into view; a click pauses, a second click resumes. |

Reduced motion stops all motion: with `prefers-reduced-motion: reduce` the hero clips, typing, bands and reveals stop, the full punchline and every tile show at once, and content is visible without JavaScript.

## Colour rules

- Body text is slate (`mute`) on white (`surface`) or mist (`bg`, `mist`); headings in ink.
- The gradient (blue to violet at 55% to teal) is for accents only: never behind text.
- Light teal is never text (2.83:1); it marks strokes, dots and icons.
- Never place text on a moving video without the veil.

## Voice and tone

- Plain, senior, specific. Say what we do and what it changes for the client.
- **Abstract, never name:** no client names, no client figures, no case studies. Describe the capability and the outcome type.
- **No invented numbers:** every figure comes from the source deck and is approved; otherwise remove it. Illustrative figures are labelled as design intent until confirmed.
- **Domain agnostic:** the same method across logistics, healthcare, manufacturing, construction and corporate functions.
- **Length:** headline 8 words or fewer, card body 25 words or fewer, bullet 9 words or fewer.
- **Avoid:** "best-in-class", "cutting-edge", "synergy", "transformational".
- Hero punchlines are questions to the visitor (are you, do you, what if), never a claim about us.
- Sentence case for every title; mono labels are the only capitals (set by CSS).

## Imagery

- Hero domain clips: data network, factory line, port and warehouse hub, life-sciences lab, boardroom, analytics wall, road paving. The punchline must match the clip on screen; never name the sector on screen.
- Always a veil under text over video or photographs, so text keeps its contrast pair.
- Diagrams (the system map, the loop, the method's four rings on a track) in the brand colours and the accent gradient.

## Logo

- The stretched, tilted infinity mark with concentric rings, blue and graphite: on its own above the hero headline (seven rings) and as a small mark in the header (three rings).
- Clear space: the height of one ring on all sides.
- Never rotate it further, recolour, outline or add effects.

## Other rules

- Selection: blue with white text. Focus: 2px solid blue, 3px offset.
- Theme: light by default; data-theme on `<html>` overrides, and the device's setting applies when none is chosen.

## Sources

- The CXO suite's Website content and build guide v7 (December 2026), slides 4-6.
- The guide's dark mockup, `xarpie_mockup_7_dark_3.html` (its `:root`, `#v7contrast-dark` styles and `<svg class="mark">`).

Shared rules for every group website are in [`group/guidelines/web-rules.md`](../../../../group/guidelines/web-rules.md).
