#!/bin/sh
# Run from the repository root with Marp CLI.
set -eu
cohort=${1:?Specify cohort}
deck=${2:?Specify deck}
src="cohorts/$cohort"
dest="site/slides/$cohort/$deck"
mkdir -p "$dest"
marp "$src/$deck.md" -o "$dest/index.html"
marp "$src/$deck.md" --pdf --allow-local-files -o "$dest/$deck.pdf"
for asset in "$src/$deck"-*.png; do
  if [ -f "$asset" ]; then cp "$asset" "$dest/"; fi
done
sed 's|../../site/assets/|../../../assets/|g' "$dest/index.html" > "$dest/index.tmp"
mv "$dest/index.tmp" "$dest/index.html"
