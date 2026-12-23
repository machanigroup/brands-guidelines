# Xarpie Labs

Brand assets for Xarpie Labs, from the CXO suite's Website content and build guide v7 (December 2026).

## Quick reference
- Colours: ink `#121826`, deep blue `#3B5BDB`, violet `#7C3AED`, teal `#0EA5A4`, slate text `#414B5C`, mist `#EEF0F4`, on light mist `#F6F7FA`; a dark theme from the guide's dark mockup (night `#0B0F1D`). Gradient for accents only: blue to violet to teal. [`colors/palette.md`](colors/palette.md)
- Fonts: Sora Bold (headings), IBM Plex Sans (body), IBM Plex Mono in capitals (labels). [`typography/`](typography/)
- Layout: 1200px grid, three, two and one columns; cards 16px radius, buttons and chips pills; zone padding 104px (76px on phones). [`guidelines/README.md`](guidelines/README.md)
- Tokens: [`tokens.json`](tokens.json)
- Website: [machanigroup/xarpie-labs-website](https://github.com/machanigroup/xarpie-labs-website) (www.xarpie.com)

## Logos

SVG is the source of truth; each has a PNG export (1024px wide) beside it. `-light` files are for light backgrounds, `-dark` files for dark backgrounds.

| File | Use |
| --- | --- |
| [`xarpie-labs-mark.svg`](logo/xarpie-labs-mark.svg) | The full mark: seven concentric rings, blue `#3B5BDB` and graphite in ink `#121826`. Above the hero headline. |
| [`xarpie-labs-mark-light.svg`](logo/xarpie-labs-mark-light.svg) | The full mark on light backgrounds (graphite `#121826`). |
| [`xarpie-labs-mark-dark.svg`](logo/xarpie-labs-mark-dark.svg) | The full mark on dark backgrounds (graphite `#E8EDF8`, as in the dark mockup). |
| [`xarpie-labs-mark-small.svg`](logo/xarpie-labs-mark-small.svg) | The small mark: three rings (outer blue, middle graphite, inner blue), for the header and footer. Graphite `#121826`. |
| [`xarpie-labs-mark-small-light.svg`](logo/xarpie-labs-mark-small-light.svg) | The small mark on light backgrounds (graphite `#121826`). |
| [`xarpie-labs-mark-small-dark.svg`](logo/xarpie-labs-mark-small-dark.svg) | The small mark on dark backgrounds (graphite `#E8EDF8`). |

- The mark is the CXO suite's: the stretched, tilted infinity with concentric rings, blue and graphite (slide 4). The paths are copied from the guide's mockup (`xarpie_mockup_7_dark_3.html`, `<svg class="mark hero-mark">` for the full mark and the header's `<svg class="mark">` for the small one), never redrawn; only the graphite stroke changes between `-light` and `-dark`. The blue rings stay `#3B5BDB` in both.
- Ring weights and opacities are the mockup's: the outer ring 2.2 units at 35%, the inner rings 1.1 units from 46% to 100%.
- Clear space: the height of one ring on all sides. Never rotate further, recolour, outline or add effects.

## Asset checklist
- [ ] Logo — full (SVG + PNG)
- [x] Logo — mark / icon
- [x] Logo — light & dark variants
- [x] Color palette filled in
- [x] Typography
- [ ] Imagery
- [x] Brand guidelines

## Missing

- Full logo (mark with the Xarpie Labs name) as SVG: the guide and the mockup set the name in type next to the mark; no lockup artwork exists.
- Imagery: the hero's domain clips (data network, factory line, port, lab, boardroom, analytics wall, road paving) live with the website, not here.
