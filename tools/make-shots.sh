#!/usr/bin/env bash
# Render the four judge screenshots: each moment in tools/shots.json is passed to the game as
# ?shot=<json>, staged by game/src/shots.js and drawn by the game's own renderer in Chromium via the
# judge-check; the whole frames are then re-encoded as JPEGs under screenshots/ (never edited).
set -euo pipefail
cd "$(dirname "$0")/.."
mapfile -t urls < <(node -e "for (const s of require('./tools/shots.json')) console.log('/?shot=' + encodeURIComponent(JSON.stringify(s.spec)))")
mapfile -t names < <(node -e "for (const s of require('./tools/shots.json')) console.log(s.name)")
node ~/.makefun/judge-check.mjs game "${urls[@]}" --shots .shots --wait 2500
rm -f screenshots/*
for i in "${!names[@]}"; do
  python3 -I -c "from PIL import Image; import sys; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2], quality=88, optimize=True)" \
    ".shots/0$((i + 1)).png" "screenshots/${names[$i]}.jpg"
done
ls -l screenshots
