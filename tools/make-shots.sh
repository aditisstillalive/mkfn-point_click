#!/usr/bin/env bash
# Render the four judge screenshots from the game's own ?shot= staging and save them as JPEGs
# (whole frames, re-encoded only, never edited) under screenshots/.
set -euo pipefail
cd "$(dirname "$0")/.."
node ~/.makefun/judge-check.mjs game '/?shot=cover' '/?shot=journal' '/?shot=talk' '/?shot=ending' --shots .shots --wait 2500
rm -f screenshots/*
names=(1-cover 2-journal-map-and-puzzle-chain 3-dialogue-and-memory 4-endings)
for i in 0 1 2 3; do
  python3 -I -c "from PIL import Image; import sys; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2], quality=88, optimize=True)" \
    ".shots/0$((i + 1)).png" "screenshots/${names[$i]}.jpg"
done
ls -l screenshots
