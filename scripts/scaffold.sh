#!/usr/bin/env bash
#
# scaffold.sh — build the brands-assets repo structure with palettes,
# per-brand READMEs, typography stubs, and docs.
# Run from the repo root:  bash scaffold.sh
#
set -euo pipefail

SUBDIRS=("logo" "colors" "typography/fonts" "imagery" "guidelines")

VERTICAL_NAMES=("manufacturing-defence" "real-estate" "venture-studios" "hospitality")
manufacturing_defence="sss-springs sss-defence"
real_estate="svasa-homes regalium svasa-life"
venture_studios="the-next-new indivillage-tech indivillage-foundation inkers machani-robotics tresa-motors next-defence xarpie-labs super-huge-studios"
hospitality="tamarind-tree azara-beach-house"

display_name() {
  case "$1" in
    group)                  echo "Machani Group" ;;
    sss-springs)            echo "SSS Springs" ;;
    sss-defence)            echo "SSS Defence" ;;
    svasa-homes)            echo "Svasa Homes" ;;
    regalium)               echo "Regalium by Svasa" ;;
    svasa-life)             echo "Svasa Life" ;;
    indivillage-tech)       echo "Indivillage Tech Solutions" ;;
    indivillage-foundation) echo "Indivillage Foundation" ;;
    inkers)                 echo "Inkers.ai" ;;
    machani-robotics)       echo "Machani Robotics" ;;
    tresa-motors)           echo "Tresa Motors" ;;
    next-defence)           echo "Next Defence" ;;
    the-next-new)           echo "The Next New" ;;
    xarpie-labs)            echo "Xarpie Labs" ;;
    super-huge-studios)     echo "Super Huge Studios" ;;
    tamarind-tree)          echo "Tamarind Tree" ;;
    azara-beach-house)      echo "Azara Beach House" ;;
    *)                      echo "$1" ;;
  esac
}

# Empty folders get a .gitkeep; folders that already hold files are left alone.
keep() { mkdir -p "$1"; [ -n "$(ls -A "$1" 2>/dev/null)" ] || touch "$1/.gitkeep"; }

# Writes stdin to a file only when the file does not exist yet, so a re-run never
# overwrites a palette, README or typography note that has been filled in.
write_new() { if [ -e "$1" ]; then cat > /dev/null; else cat > "$1"; fi; }

write_palette() {
  local base="$1" name="$2"
  sed "s/__NAME__/$name/g" | write_new "$base/colors/palette.md" <<'PAL'
# __NAME__ — Color palette

> Brand colors are placeholders — replace `primary`, `secondary`, and `accent`
> with __NAME__'s official values. Neutral and semantic colors are sensible
> defaults; keep or adjust as needed. Hex/RGB are in code blocks for quick copy.

## Brand

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `primary` | `#000000` | `0, 0, 0` | Main brand color |
| `primary-dark` | `#000000` | `0, 0, 0` | Hover / pressed states |
| `primary-light` | `#000000` | `0, 0, 0` | Tints, backgrounds |
| `secondary` | `#000000` | `0, 0, 0` | Supporting brand color |
| `accent` | `#000000` | `0, 0, 0` | Highlights, CTAs |

## Neutrals

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `white` | `#FFFFFF` | `255, 255, 255` | Backgrounds |
| `gray-50` | `#F9FAFB` | `249, 250, 251` | Subtle backgrounds |
| `gray-100` | `#F3F4F6` | `243, 244, 246` | Dividers, fills |
| `gray-300` | `#D1D5DB` | `209, 213, 219` | Borders |
| `gray-500` | `#6B7280` | `107, 114, 128` | Muted text |
| `gray-700` | `#374151` | `55, 65, 81` | Body text |
| `gray-900` | `#111827` | `17, 24, 39` | Headings |
| `black` | `#000000` | `0, 0, 0` | Max contrast |

## Semantic

| Token | HEX | RGB | Usage |
| --- | --- | --- | --- |
| `success` | `#16A34A` | `22, 163, 74` | Success states |
| `warning` | `#F59E0B` | `245, 158, 11` | Warnings |
| `error` | `#DC2626` | `220, 38, 38` | Errors |
| `info` | `#2563EB` | `37, 99, 235` | Informational |
PAL
}

write_brand_readme() {
  local base="$1" name="$2"
  sed "s/__NAME__/$name/g" | write_new "$base/README.md" <<'BR'
# __NAME__

Brand assets for __NAME__.

## Quick reference
- Colors: [`colors/palette.md`](colors/palette.md)
- Fonts: [`typography/`](typography/)

## Asset checklist
- [ ] Logo — full (SVG + PNG)
- [ ] Logo — mark / icon
- [ ] Logo — light & dark variants
- [ ] Color palette filled in
- [ ] Typography
- [ ] Imagery
- [ ] Brand guidelines
BR
}

write_typography() {
  local base="$1" name="$2"
  sed "s/__NAME__/$name/g" | write_new "$base/typography/README.md" <<'TY'
# __NAME__ — Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Display / headings | TBD | |
| Body | TBD | |
| Mono (optional) | TBD | |

Place font files in [`fonts/`](fonts/).
TY
}

make_brand() {
  local base="$1" slug="$2" name
  name="$(display_name "$slug")"
  for sub in "${SUBDIRS[@]}"; do keep "$base/$sub"; done
  write_palette "$base" "$name"
  write_brand_readme "$base" "$name"
  write_typography "$base" "$name"
}

# --- Group brand ---
make_brand "group" "group"

# --- Shared, cross-group assets ---
for s in icons fonts templates; do keep "shared/$s"; done

# --- Companies grouped by vertical ---
for vertical in "${VERTICAL_NAMES[@]}"; do
  var="${vertical//-/_}"
  companies="${!var}"
  for company in $companies; do
    make_brand "companies/$vertical/$company" "$company"
  done
done

echo "brands-assets structure created (palettes, READMEs, typography stubs)."
