# Starter — Brand guidelines

The neutral brand of [machanigroup/astro-site-starter](https://github.com/machanigroup/astro-site-starter). It gives a new site a plain, accessible page until the site names its company's brand (`brand` in `site.config.ts`). Colours are in [`../colors/palette.md`](../colors/palette.md) and typefaces in [`../typography/README.md`](../typography/README.md).

> [!IMPORTANT]
> Starter is no company's look. A company website switches to its company's brand before it goes live; a company without a brand gets one added here first. Don't design on top of Starter.

## Type scale

| Style | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | `clamp(2.2rem, 6vw, 3.8rem)` | 1.15 | -0.01em | 700 | The page's h1. |
| `title` | `clamp(1.5rem, 3.5vw, 2.2rem)` | 1.15 | -0.01em | 700 | Section headings (h2). |
| `heading` | `1.25rem` | 1.3 | 0 | 600 | Sub-headings (h3) and card titles. |
| `body` | `1rem` | 1.6 | 0 | 400 | Running text. |
| `small` | `0.875rem` | 1.5 | 0 | 400 | Captions, metadata, the footer. |
| `code` | `0.9375rem` | 1.5 | 0 | 400 | Code. |

## Headings

- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- **No single word on the last line.** An `h1` or `h2` must not end on one word on its own line. The exceptions:
  - **Four-word rule:** a heading of four words or fewer may end on one word.
  - **60% rule:** a last word at least 60% as wide as the heading's widest line is allowed.
  - A word longer than its line, which has to break, is allowed.
  - `data-allow-orphan` opts one heading out; say why in the markup.
- One `h1` per page. Sentence case for every heading.
- A word or address longer than its line breaks (`overflow-wrap`) instead of pushing the page sideways.
- `tokens.json` carries these thresholds for the UI suite: `$extensions["com.machanigroup"]` sets `headings.shortWords` 4, `headings.lastWordRatio` 0.6 and `tapTarget` 40 (px).

## Spacing

| Token | Value | Use |
| --- | --- | --- |
| gap | `clamp(1rem, 3vw, 2rem)` | Page side margin and the gap between blocks. |
| section | `clamp(2rem, 6vw, 4rem)` | Space above and below a section. |
| measure | `42rem` | Reading measure for running text (about 70 characters). |
| wide | `72rem` | The widest a page's content gets. |
| tap | `2.75rem` | Links and buttons that stand alone (the UI suite requires 40px on phones). |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| none | `0` | Images and full-width bands. |
| control | `0.375rem` | Buttons, fields and cards. |
| full | `9999px` | Pills and round controls only. |

## Motion

| Token | Value | Use |
| --- | --- | --- |
| ease-out | `cubic-bezier(0.2, 0, 0, 1)` | Everything that moves. |
| duration-fast | `150ms` | Hover and focus changes. |
| duration-base | `250ms` | Menus opening, content appearing. |

Every animation respects `prefers-reduced-motion: reduce`: transitions finish at once and content is visible without JavaScript.

## Voice and tone

- Plain and neutral: placeholder copy says what belongs there ("Your company's name", "A sentence about what you do").
- Short sentences, sentence case, no hype words.

## Imagery

- None. Placeholder images are plain `surface` blocks with alt text that says what belongs there.

## Other rules

- Focus: 2px solid accent, 3px offset.
- Theme: the device's setting by default; `data-theme` on `<html>` overrides.

Shared rules for every group website are in [`group/guidelines/web-rules.md`](../../../../group/guidelines/web-rules.md).
