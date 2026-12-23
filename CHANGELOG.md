# Changelog

All notable changes to `@machanigroup/brand-guidelines`. Versions follow semver (CONTRIBUTING.md, "Releasing").

## 0.5.0

### Changed

- Xarpie Labs: the CXO suite's brand, from its Website content and build guide v7 (December 2026, slides 4 and 5) and its dark mockup. In `tokens.json`, `palette.md`, the typography and guidelines, the logo files and the skill:
  - Colours: ink `#121826`, deep blue `#3b5bdb`, slate text `#414b5c` (`mute`), mist `#eef0f4`, light mist `#f6f7fa` (`bg`) and white surfaces in light; night `#0b0f1d`, panels `#141b30`, frost `#f2f5fd`, blue `#5b7bff` and blue text `#9fb6ff` in dark. `color.brand.blue` is `#3b5bdb` (was `#1f55ff`).
  - Inverted bands are the guide's ink zones and stay dark in both themes: ink `#121826` on a light page, deep night `#070a14` on a dark one (they were the other theme's colours).
  - Type: Sora (headings, in `font.serif`, the heading slot the sites use), IBM Plex Sans (body) and IBM Plex Mono (labels, capitals), bundled with their licences, replacing Newsreader, Familjen Grotesk and JetBrains Mono. The type scale is the guide's: `display` `clamp(40px, 6vw, 80px)` 700, `title` `clamp(28px, 3.4vw, 46px)` 700, `lead` `clamp(16px, 1.3vw, 18px)`, `body` 16px, `mono` 11.5px at 0.16em.
  - Radius: rounded now. `radius.card` 16px and `radius.pill` 999px replace `radius.none` (`--radius-none` is gone; Tailwind's own `rounded-none` still works).
  - Logo: the stretched, tilted infinity mark with concentric rings, blue and graphite, copied from the guide's mockup: `xarpie-labs-mark*.svg` (seven rings) and the new `xarpie-labs-mark-small*.svg` (three rings, for the header), with PNG exports.
  - Spacing `gutter` is `clamp(20px, 4vw, 40px)`.

### Added

- Gradient tokens: `$type: "gradient"` (the format's list of `{ color, position }` stops; colours may be references). The build writes `--gradient-<name>` (a 90deg `linear-gradient`) and `--gradient-<name>-stops`, and `bg-gradient-<name>` in the Tailwind v3 preset. Xarpie Labs has `gradient.accent`: blue, violet at 55%, teal.
- Xarpie Labs: `color.brand.violet` (`#7c3aed`) and `color.brand.teal` (`#0ea5a4`); theme colours `mist`, `violet` and `teal` (`--color-mist`, `--color-violet`, `--color-teal`; lighter violet `#b89cff` and teal `#5fe0d6` on night) and their Inverted band values; type style `card-title` (H3, `clamp(19px, 1.7vw, 24px)`), spacing `page-max` (1200px), `zone` (104px) and `zone-mobile` (76px), and durations `duration-hero-clip` (6s), `duration-type` (34ms a character) and `duration-band` (1.8s).
- An Inverted band may set its own colours per theme instead of the other theme's (a reference still names the same role); the test says so.

### Deprecated

- `--color-base`, `--color-inverted-base` (Machani Group) and `--text-body` with its parts (Azara Beach House), which 0.4.0 said would go in 0.5.0, stay for one more release and are removed in 0.6.0, so this release changes only Xarpie Labs for the sites.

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
