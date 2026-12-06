# Regalium by Svasa — Brand guidelines

How the brand looks and speaks on its website, taken from [machanigroup/regalium-website](https://github.com/machanigroup/regalium-website) (www.regalium.com). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

## Type scale

The website sets sizes per section; there is no shared scale in its CSS yet. Use the families and weights in the typography notes.

## Headings

These rules are checked by the website's UI suite (`tests/e2e/ui/checks/wrap.ts` in [machanigroup/regalium-website](https://github.com/machanigroup/regalium-website)) and apply to anything set in the brand's type:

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
| gallery-gap | `1rem` | Article galleries. |
| figure-gap | `2em` | Text beside a floated photo. |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Photos, panels. |
| full | `9999px` | Buttons, pills and round controls. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| duration-fast | `280ms` | Menu and panel changes. |
| duration-base | `400ms` | Header and menu reveals; none with reduced motion. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Voice and tone

- Preserve the original website's wording: change copy only through the CMS, never by rewriting it.
- A members' community of the Svasa and Machani family of businesses: workplaces, networking, accelerator programmes, ESG advisory.
- Titles are short noun phrases in title case ("Meaningful Networking", "Venture Radar"); some milestones are set in capitals as written.

## Imagery

- Workplaces, members and the family's legacy; timeline photographs with years.
- Inverted bands use navy (#010f1a) with white type.

## Other rules

- Focus: 2px solid gold, 3px offset.

## Sources

- `src/styles/global.css`
- `src/components/Fonts.astro`

Shared rules for every group website are in [`group/guidelines/web-rules.md`](../../../../group/guidelines/web-rules.md).
