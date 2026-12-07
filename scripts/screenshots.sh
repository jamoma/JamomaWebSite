#!/usr/bin/env bash
# Screenshots of the compiled site (output/) with headless Chrome, for before/after comparison.
# Usage: scripts/screenshots.sh OUT_DIR      (compile first: bundle exec nanoc compile)
#        scripts/screenshots.sh --compare BEFORE_DIR AFTER_DIR   (prints the share of differing pixels per image)
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

if [ "${1:-}" = "--compare" ]; then
  for f in "$2"/*.png; do
    n=$(basename "$f")
    [ -f "$3/$n" ] || { echo "no after image: $n"; continue; }
    diff=$(compare -metric AE -fuzz 8% "$f" "$3/$n" null: 2>&1 || true)
    total=$(identify -format '%[fx:w*h]' "$f")
    printf '%-60s %s of %s pixels differ (%s%%)\n' "$n" "$diff" "$total" "$(awk -v d="${diff%% *}" -v t="$total" 'BEGIN{printf "%.2f", 100*d/t}')"
  done
  exit 0
fi

out="${1:?usage: screenshots.sh OUT_DIR}"
mkdir -p "$out"
port=3334
ruby -run -e httpd output -p $port >/dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null' EXIT
sleep 2
while read -r path; do
  [ -z "$path" ] && continue
  for w in 1280 390; do
    name=$(echo "$path" | sed 's|^/||; s|/$||; s|/|_|g; s|\.html$||'); name="${name:-home}"
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=$w,2200 \
      --virtual-time-budget=6000 --screenshot="$out/${name}_${w}.png" "http://127.0.0.1:$port$path" >/dev/null 2>&1
  done
done < scripts/screenshot_pages.txt
ls "$out" | wc -l
