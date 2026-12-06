# Group web rules

Rules every Machani Group company website follows, whatever its design. Each brand's own colours, type and voice are in its folder; these are the parts they share. They come from the UI suites the websites run (`tests/**/ui`).

## Headings and text

- `h1` and `h2` use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- An `h1` or `h2` must not end on a single word. Allowed: headings of four words or fewer (the four-word rule); a last word at least 60% as wide as the widest line (the 60% rule); a word longer than its line; `data-allow-orphan` with the reason in the markup.
- Long titles get a smaller size on phones (`data-long-title`).
- Long words and addresses break (`overflow-wrap`) instead of pushing the page sideways.

## Layout

- Nothing scrolls sideways at any width (320px and up).
- Phones: links and buttons that stand alone are at least 44 by 44px (40px where a site says so).
- Bars fixed to the bottom on phones leave room so the last line ends above them.

## Colour and contrast

- Body text passes WCAG AA (4.5:1) on its background in both themes; each brand's `palette.md` lists its checked pairs.
- Themes: light, dark and system, set on `<html>` before first paint so pages never flash.

## Motion

- With `prefers-reduced-motion: reduce`, transitions and animations finish at once.
- Without JavaScript, every revealed element is visible.

## Focus

- Every interactive element shows a visible keyboard focus ring (`:focus-visible`), 2px with a 3px offset unless the brand says otherwise.
