# Changelog

All notable changes to `@machanigroup/brand-guidelines`. Versions follow semver (CONTRIBUTING.md, "Releasing").

## Unreleased

### Added

- The Next New (`companies/venture-studios/the-next-new/`, `dist/the-next-new/`), Machani Group's AI venture studio, filled from its website (machanigroup/the-next-new-website): the jointed-N logo and mark with light and dark variants, the bone, ink and electric-green palette with its contrast pairs, Hanken Grotesk and Geist Mono (bundled, SIL OFL 1.1), the type scale, the 12-column grid and spacing, radius, motion, imagery and voice, `tokens.json`, and the `the-next-new` skill.

## 0.4.0

### Changed

- Machani Group: the colour role `base` is now `canvas` (as Svasa Homes names it), in `tokens.json` (`color.light.canvas`, `color.dark.canvas`, `color.inverted.*.canvas`), `tokens.css`, `theme.css`, the Tailwind v3 preset, `palette.md`, the guidelines and the skill. As a Tailwind v4 colour, `base` turned `text-base` (a font size) into a colour too, so text set in `text-base` took the background colour and disappeared (machanigroup/machanigroup-website#56). Use `bg-canvas` / `var(--color-canvas)`.
- Azara Beach House: the type style `body` is now `body-copy` (`--text-body-copy`, `text-body-copy`). It shared `text-body` with the colour `body`, which the site uses for text colour, so `text-body` set a font size and line height as well. The colour `body` is unchanged.
- Themes: the device's setting now applies whenever light or dark isn't chosen, including `data-theme="system"` and `class="system"` on `<html>`. Before, any `data-theme` value turned the device rule off, so a site that saved "system" stayed in the default theme on a device set to the other one.
- `fonts.css` loads WOFF2: each font's whole file as WOFF2 (the original `.ttf` as a fallback), and a Latin-subset WOFF2 declared after it with a `unicode-range`, so Latin text fetches only the subset. Font family names and the original files are unchanged.

### Added

- Machani Group's `fonts.css` declares "Figtree Fallback" (Arial or Roboto with size-adjust 101.53%, ascent 93.57%, descent 24.62%, line gap 0%), from `font.sans`'s `$extensions["com.machanigroup"].fallback` in `tokens.json`. Any brand can declare such a face; the tests check it.
- `*.woff2` and `*-latin.woff2` beside every bundled font, written by `bash scripts/fonts.sh` (fontTools). Fonts without Latin letters would get no Latin file; every bundled font today has them, Noto Serif Kannada included.
- A Tailwind v4 collision check (`scripts/lib/tailwind.ts`): the build and the tests fail when a token name makes a class that means two things (a colour named after a font size or another `text-*` / `bg-*` / `border-*` utility, a colour and a type style with the same name, a font named after a weight, an axis-like spacing, a side-like radius).
- Tests for the theme selectors (every way of choosing a theme, on both device settings, in `tokens.css` and `theme.css`).

### Deprecated

- `--color-base` and `--color-inverted-base` (Machani Group) stay as aliases of `--color-canvas` and `--color-inverted-canvas` for this release, on `:root` and on Inverted bands, outside Tailwind's `@theme` (so they make no utilities). The `bg-base` / `text-base` colour utilities and the preset's `base` colour are gone. Removed in 0.5.0.
- `--text-body` and its `--line-height`, `--letter-spacing`, `--font-weight` and `--font-family` parts (Azara Beach House) stay as aliases of `--text-body-copy` for this release. Removed in 0.5.0.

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
