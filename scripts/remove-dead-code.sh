#!/usr/bin/env bash
# Deletes legacy files ONLY when nothing in resources/js still imports them.
# Usage: scripts/remove-dead-code.sh [--write]   (dry run by default)
set -uo pipefail
write=false; [ "${1:-}" = "--write" ] && write=true
candidates=(
  resources/js/shared/ui/navigation.jsx
  resources/js/shared/ui/forms.jsx
  resources/js/shared/ui/compositions.jsx
  resources/js/shared/ui/controls.jsx
  resources/js/features/artworks/pages/ArtworkGallery.jsx
  resources/js/app/ArtworkGallery.jsx
  resources/js/app/layouts/layoutNavigation.jsx
)
for file in "${candidates[@]}"; do
  [ -f "$file" ] || continue
  base=$(basename "$file" | sed 's/\.[jt]sx\?$//')
  dir=$(basename "$(dirname "$file")")
  users=$(grep -rlE "from ['\"][^'\"]*(/|\.)${base}['\"]|\\b${base}\\b.*from" resources/js --include=*.js --include=*.jsx | grep -v "^${file}$" || true)
  [ "$base" = "ArtworkGallery" ] && users=$(grep -rn "ArtworkGallery" resources/js | grep -v "^${file}:" | grep -v "export { default as ArtworkGallery }" || true)
  if [ -z "$users" ]; then echo "unused: $file"; $write && git rm -q "$file"
  else echo "STILL USED: $file"; echo "$users" | sed 's/^/    /'; fi
done
echo "Also remove the ArtworkGallery export line in resources/js/features/artworks/index.js once its file is deleted."
