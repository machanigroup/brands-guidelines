# Changelog

All notable changes to `@machanigroup/brand-guidelines`. Versions follow semver (CONTRIBUTING.md, "Releasing").

## 0.3.0

### Added

- Inverted section colours for every brand: `color.inverted` in `tokens.json`, built as `--color-inverted-*` custom properties (per theme where the band is the other theme's colours) and a `.tone-inverted` / `[data-tone="inverted"]` helper in `tokens.css` and `theme.css` (`@layer components`) that remaps the band's `--color-*` roles and paints its background and text. The values are the ones the websites write by hand today:
  - Machani Group, Svasa Homes, Svasa Life, Azara Beach House, Xarpie Labs and Starter: the other theme's colours (references to `color.light` and `color.dark`).
  - Regalium: navy with white text, white at 85% for body copy and light gold (`#dbb477`) for gold small text, in both themes.
  - Tresa Motors: paper with black text at 70%, headings in black, secondary copy at 60% and rules at 10%.
- Regalium theme-stable colours: `color.brand.gold` (`#bb924d`), `color.brand.gold-light` (`#dbb477`) and `color.brand.white`, as `--color-brand-*`.
- Colours may be `#rrggbbaa`; palette.md lists them with the alpha in the RGB column, and contrast checks lay them over their background.
- The Tailwind v3 preset names inverted colours `inverted-*`.
- palette.md and the brand skills list each brand's inverted colours and their contrast pairs.

### Changed

- The build test allows 60 seconds to build every brand (fonts included) instead of bun's 5-second default.

## 0.2.0

- Heading rules and tap target in every brand's `tokens.json`, the neutral Starter brand, and releases without GitHub Actions (`bun run release`).

## 0.1.0

- First release: brand folders, `tokens.json` for every brand with a website, the token build and the Claude skills.
