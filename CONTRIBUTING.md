# Contributing to brands-assets

Every change goes through a pull request, reviewed by the IT & Admin team (`.github/CODEOWNERS`). Run `bun test` before you push; CI runs it too.

## The structure

Keep it exactly as it is:

```text
group/                                  Machani Group's own brand
shared/{fonts,icons,templates}/         assets reused everywhere
companies/<vertical>/<company>/         one folder per company
  README.md                             quick reference, logo table, asset checklist, what is missing
  logo/                                 SVG (source of truth) + PNG exports
  colors/palette.md                     HEX + RGB + usage, and the checked contrast pairs
  typography/README.md                  families, weights, sources, licences, stacks
  typography/fonts/<family>/            font files with their licence (only when the licence allows)
  imagery/                              photos, renders, hero images
  guidelines/README.md                  type scale, heading rules, spacing, radius, motion, voice, imagery
  tokens.json                           the same values, machine-readable
skills/<brand>/SKILL.md                 the brand's rules for Claude
skills/machani-brand/SKILL.md           the rules every brand shares
```

- Folders and files: lowercase, hyphenated, no spaces.
- Logos: `<company>-logo-full.svg`, `<company>-mark.svg`, plus `-light` (for light backgrounds) and `-dark` (for dark backgrounds). SVG is the source of truth; commit a PNG export beside each (`rsvg-convert -w 1024 -o x.png x.svg`).
- An empty folder keeps a `.gitkeep`.

## Adding a new brand

1. Add the company to `scripts/scaffold.sh` (its vertical's list and `display_name`), then run `bash scripts/scaffold.sh`. It is idempotent: it creates the folders and placeholder files for new brands and never overwrites a file that exists.
2. Add a row to the brand index in `README.md`.
3. Fill the folder as the brand's material arrives. A brand stays a scaffold until it has real values; don't invent a look.
4. When the brand has a website, follow the next section.

## Filling a brand from its website

The website repository is the source: take values from its code, never from the live site.

1. **Logos**: copy the SVG from the repository (`src/assets/`, `public/logo/` or an inline component). Crop only as the site crops; derive `-light` and `-dark` by changing the lettering's fill, and say so in the brand README. If only a PNG exists, commit it and list the missing SVG under "Missing". If the logo lives only in the CMS media bucket, list it as missing; ask the owner for the file. Never redraw a logo.
2. **Colours**: from the CSS custom properties or the Tailwind `@theme`. Fixed colours go under Brand; theme colours under Light theme and Dark theme with the same token names. Add the text-on-background pairs the site uses to the contrast table.
3. **Type**: family, weights, styles, source and licence in `typography/README.md`, and the site's font stacks. Commit font files only when the licence allows redistribution (SIL OFL, Apache): take them from [google/fonts](https://github.com/google/fonts) into `typography/fonts/<family>/` with `license-ofl.txt`, then run `bash scripts/fonts.sh` (needs `python3 -m pip install fonttools brotli`) to write the `.woff2` and `-latin.woff2` files beside them; the tests fail on a font without its `.woff2`. For commercial fonts write where they come from instead.
4. **Guidelines**: type scale, the heading rules from the site's UI suite (balance, the four-word and 60% rules), spacing, radius, motion, voice and imagery, in `guidelines/README.md`.
5. **Tokens**: write `tokens.json` (next section).
6. **Skill**: add `skills/<company>/SKILL.md` (copy an existing one and change its content), and list it in `skills/README.md` and `skills/machani-brand/SKILL.md`.
7. `bun test`.

## Changing a brand

Change every place the fact appears, in one pull request:

| Change | Update |
| --- | --- |
| A colour | `tokens.json`, `colors/palette.md` (HEX, RGB and any contrast row), the skill, and the website |
| A typeface or weight | `typography/README.md`, `tokens.json` (`font`, `typography`), font files (and `bash scripts/fonts.sh`), the skill |
| A size, space, radius or motion value | `guidelines/README.md`, `tokens.json`, the skill |
| A logo | the SVG, its PNG, the brand README's logo table, the skill's logo section |

The tests fail when `palette.md` and `tokens.json` disagree, when a stated contrast ratio is wrong or below 4.5:1, or when a skill names a colour or typeface that `tokens.json` does not have.

## tokens.json

The [W3C design-tokens format](https://www.designtokens.org/tr/drafts/format/): groups of tokens, each with `$value`, `$type` (on the token or a group above it) and `$description`.

| Group | `$type` | Notes |
| --- | --- | --- |
| `color.brand`, `color.light`, `color.dark` | `color` | Lowercase `#rrggbb` (`#rrggbbaa` for a colour with transparency). Light and dark have the same names. Brand colours are the same in every theme. |
| `color.inverted` | `color` | Inverted section bands (below). |
| `font` | `fontFamily` | The site's stack, as a list. |
| `typography` | `typography` | `fontFamily` is a reference such as `{font.sans}`. |
| `spacing`, `radius` | `dimension` | A CSS length, or a CSS expression (`clamp()`, `min()`, `max()`, `calc()`) for fluid values: our one extension to the format. |
| `motion` | `cubicBezier` or `duration` | Name curves `ease-*` and durations `duration-*`. |
| `gradient` | `gradient` | A list of stops, `{ "color": "{color.brand.blue}", "position": 0 }`, positions 0 to 1 in order. The build writes `--gradient-<name>` (a `linear-gradient` at 90deg) and `--gradient-<name>-stops` (the stops alone, for another angle), and `bg-gradient-<name>` in the Tailwind v3 preset. |

`$extensions["com.machanigroup"]` holds the brand's rules for the sites, as [astro-site-kit](https://github.com/machanigroup/astro-site-kit)'s `brand` option reads them (`src/brand.ts`, `BrandRules`):

| Rule | Value | What reads it |
| --- | --- | --- |
| `defaultTheme` | `"light"` or `"dark"` | The theme a page starts in. Set `"dark"` when the website starts dark. |
| `headings.shortWords` | `4` | The UI suite: a heading of this many words or fewer may end on one word (the four-word rule). |
| `headings.lastWordRatio` | `0.6` | The UI suite: a last word this share of the widest line may stand alone (the 60% rule). |
| `tapTarget` | `40` | The UI suite: the smallest tap target on phones, a number of px (not `"40px"`). |

```json
"$extensions": { "com.machanigroup": { "defaultTheme": "dark", "headings": { "shortWords": 4, "lastWordRatio": 0.6 }, "tapTarget": 40 } }
```

Every brand sets the heading rules and the tap target; the tests check them, and reject a misspelt rule (the kit would ignore it silently).

### Names and Tailwind v4

`theme.css` puts every token in Tailwind v4's `@theme`, so a token's name becomes utilities: a colour `x` makes `text-x`, `bg-x`, `border-x` and more, a type style `x` makes `text-x` (a font size), a font `x` makes `font-x`. Never name a token so that one class means two things: a colour called `base` (Tailwind's `text-base` font size), `center` or `sm`; a colour and a type style with the same name; a font called `bold` or `light`; a spacing called `x`; a radius called `t`. Name colours by role (`canvas`, `fg`, `muted`), type styles by use (`body-copy`, `display`). The build and the tests fail on such a name (`scripts/lib/tailwind.ts`). Names that replace Tailwind's own value for the same property (`--text-base`, `--ease-out`, `--radius-full`) are allowed.

When a token is renamed, keep its old custom property for one release as a deprecated alias (`DEPRECATED` in `scripts/build.ts`, written outside `@theme`) and say so in the CHANGELOG.

### Fallback fonts

A stack that names a metric-matched fallback face (such as "Figtree Fallback") describes it on the font token, and the build writes the `@font-face` into `fonts.css`:

```json
"sans": {
  "$value": ["Figtree", "Figtree Fallback", "system-ui", "sans-serif"],
  "$extensions": { "com.machanigroup": { "fallback": { "family": "Figtree Fallback", "local": ["Arial", "Roboto"], "sizeAdjust": "101.53%", "ascentOverride": "93.57%", "descentOverride": "24.62%", "lineGapOverride": "0%" } } }
}
```

`family` must be in the stack; the metrics are percentages, measured from the fonts (fontTools), as `typography/README.md` records them.

### Inverted section bands

`color.inverted` holds the colours a section band set to Inverted takes, under the same role names as the page's colours. A role is either per theme (`color.inverted.light.<role>` is the band on a light page, `color.inverted.dark.<role>` on a dark one; usually a reference to the other theme, such as `{color.dark.canvas}`, or the band's own colour when it stays dark in both themes, as Xarpie Labs' ink zones do; a reference always names the same role) or one value for every theme (`color.inverted.<role>`). The group's `$extensions["com.machanigroup"]` names the roles that paint the band:

```json
"inverted": {
  "$type": "color",
  "$extensions": { "com.machanigroup": { "background": "canvas", "text": "fg" } },
  "light": { "canvas": { "$value": "{color.dark.canvas}" }, "fg": { "$value": "{color.dark.fg}" } },
  "dark": { "canvas": { "$value": "{color.light.canvas}" }, "fg": { "$value": "{color.light.fg}" } }
}
```

The build writes `--color-inverted-<role>` (in the theme blocks when per theme) and a `.tone-inverted, [data-tone="inverted"]` helper in `@layer components` that sets each `--color-<role>` to `var(--color-inverted-<role>)` and paints the band's background and text. List the band's colours in `palette.md` under "Inverted on light" and "Inverted on dark" (or "Inverted"), with resolved HEX values, and add their contrast pairs (Theme "Inverted"). Take the values from the site's own `.tone-inverted` rules.

## Template brands

`shared/templates/<name>/` holds neutral brands for templates, with a company folder's layout (no logo, and fonts only when they are bundled) and a skill. `starter` is astro-site-starter's placeholder: system fonts, neutral greys, one accent, AA contrast in both themes. Never give a template brand a company's look; a company gets its own brand.

## How tokens reach the websites

```mermaid
flowchart LR
  folder["Brand folder<br/>palette.md, typography, guidelines"] --> tokens["tokens.json"]
  tokens --> build["bun run build"]
  build --> dist["dist/&lt;brand&gt;/<br/>tokens.css, theme.css,<br/>tailwind-preset.js, fonts.css"]
  dist --> pkg["@machanigroup/brand-guidelines<br/>(tag vX.Y.Z)"]
  pkg --> kit["astro-site-kit"]
  pkg --> sites["Company websites"]
  tokens --> skills["skills/&lt;brand&gt;"]
```

- `bun run build` writes `dist/<brand>/` (not committed; each release attaches it, packed, to the GitHub release): `tokens.css` (custom properties, the default theme on `:root`, the other theme by `data-theme="light|dark"` or a `.light` / `.dark` class on `<html>`, or by the device's setting when neither is chosen, including `data-theme="system"` and `class="system"`), `theme.css` (the same as a Tailwind v4 `@theme`), `tailwind-preset.js` (Tailwind v3) and `fonts.css` with the bundled fonts (WOFF2 and a Latin subset, the source files as a fallback), their licences and any metric-matched fallback faces.
- A website or the kit vendors a release's tarball and imports those files. Property names: `--color-brand-*` (fixed), `--color-*` (theme), `--color-inverted-*` (Inverted section bands; the `.tone-inverted` helper), `--gradient-*` (and `--gradient-*-stops`), `--font-*`, `--text-*`, `--spacing-*`, `--radius-*`, `--ease-*`, `--duration-*`.
- The websites still carry their own copies of these values today. Moving a site onto the package is a change in that site's repository, checked by its own UI suite.

## Releasing

Releases don't need GitHub Actions. The built package is a tarball attached to the GitHub release, and sites vendor it.

1. Merge the brand changes to `main`.
2. Bump `version` in `package.json` in a pull request (semver: a new brand, token or rule is a minor release; a renamed or removed one is a major one) and merge it.
3. On an up-to-date `main`, with `gh` signed in:

   ```sh
   git switch main && git pull
   bun run release --dry-run   # optional: tests, builds and packs into release/, then stops
   bun run release
   ```

   It refuses to run off `main`, with local changes, behind `origin/main`, or when the version's tag or release exists at another commit. Then it runs the tests, builds `dist/`, packs `release/machanigroup-brand-guidelines-<version>.tgz`, tags `v<version>`, pushes the tag and creates the GitHub release with the tarball and notes (the commits since the last tag, the checksum, how to install). Run again after a failure: a tag it already pushed at the same commit is reused.
4. Sites move to the release: `bun run brand:vendor v0.5.0` in astro-site-starter and the sites made from it, or

   ```sh
   gh release download v0.5.0 -R machanigroup/brands-guidelines -p 'machanigroup-brand-guidelines-0.5.0.tgz' -D vendor
   bun add @machanigroup/brand-guidelines@file:./vendor/machanigroup-brand-guidelines-0.5.0.tgz
   ```

The Publish workflow (GitHub Packages) no longer runs on tags. Run it by hand on a tag if a site ever needs the registry.

Never publish to the public npm registry.
