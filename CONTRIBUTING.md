# Contributing to brands-assets

## Adding a new brand
1. Create `companies/<vertical>/<company-slug>/`.
2. Run `bash scaffold.sh` (idempotent) or add the standard subfolders manually:
   `logo/ colors/ typography/ imagery/ guidelines/`.
3. Fill in `colors/palette.md`, drop logos in `logo/`, add a row to the index in `README.md`.

## Conventions
- Folders and files: lowercase, hyphenated, no spaces.
- Logos: `<company>-logo-full.svg`, `<company>-mark.svg`, plus `-light` / `-dark`.
- SVG is the source of truth; commit PNG exports alongside.
