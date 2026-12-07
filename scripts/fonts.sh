#!/usr/bin/env bash
# Writes the smaller font files beside each bundled font (typography/fonts/<family>/<file>.ttf or .otf):
#   <file>.woff2         the whole font, WOFF2-compressed (lossless)
#   <file>-latin.woff2   the Latin subset (scripts/lib/latin.ts's range), WOFF2, when the font has Latin letters
# The build's fonts.css loads the Latin file first and the whole font only for characters outside that range.
# Needs fontTools with Brotli: python3 -m pip install fonttools brotli
# Usage: bash scripts/fonts.sh            (every brand; rewrites the .woff2 files)
#        bash scripts/fonts.sh --check    (exits 1 when a .ttf/.otf has no .woff2 beside it)
set -euo pipefail
cd "$(dirname "$0")/.."

# Keep in step with LATIN in scripts/lib/latin.ts (the @font-face unicode-range).
LATIN='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
PY="${PYTHON:-python3}"

check=0
[[ "${1:-}" == "--check" ]] && check=1

missing=0
while IFS= read -r src; do
  stem="${src%.*}"
  if (( check )); then
    [[ -f "$stem.woff2" ]] || { echo "missing $stem.woff2"; missing=1; }
    continue
  fi
  "$PY" -m fontTools.ttLib.woff2 compress -o "$stem.woff2" "$src"
  # A font with no Basic Latin letters (a script-only font) gets no Latin file.
  if "$PY" - "$src" <<'PY'
import sys
from fontTools.ttLib import TTFont
cmap = TTFont(sys.argv[1]).getBestCmap()
sys.exit(0 if all(c in cmap for c in range(0x41, 0x5B)) and all(c in cmap for c in range(0x61, 0x7B)) else 1)
PY
  then
    "$PY" -m fontTools.subset "$src" --unicodes="$LATIN" --layout-features='*' --flavor=woff2 --output-file="$stem-latin.woff2"
  else
    rm -f "$stem-latin.woff2"
    echo "no Latin letters, no Latin file: $src"
  fi
  echo "$src: $(wc -c < "$src") -> $(wc -c < "$stem.woff2") (woff2)$( [[ -f "$stem-latin.woff2" ]] && echo ", $(wc -c < "$stem-latin.woff2") (latin)")"
done < <(find group companies shared -path '*/typography/fonts/*' \( -name '*.ttf' -o -name '*.otf' \) | sort)
exit $missing
