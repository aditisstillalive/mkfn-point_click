# Lamplight at Gullhaven

[![bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/aditisstillalive/mkfn-point_click/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/aditisstillalive/mkfn-point_click/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original point-and-click adventure for the make.fun bounty *Make the best point and click game*.

The lighthouse on Gullhaven has gone dark on the one night the fog-ferry is bringing Wren's mother home.
Wren — apprentice mapmaker, red scarf, too-big satchel — has until the ferry's horn to relight the lamp.

- 6 painted rooms, all drawn at run time by the game's own canvas code (no image files)
- a 10-step puzzle chain where every step comes out of the story, not item-mashing
- 3 characters who remember what you did (Tamsin the ferrywoman, Pell the chandler, the Admiral, a gull)
- branching dialogue and 3 endings decided by your choices
- contextual cursor (look / take / talk / use / walk), instant walk-and-act, hotspot reveal, journal, map, save

## Play

```
node serve.ts        # then open http://localhost:8080
```

Mouse: left-click to walk / act, right-click to look. Keys: `Tab` show hotspots, `J` journal, `M` map,
`1`–`4` dialogue choices, `Esc` drop item / close panel, `Space` skip line.

## Hand-in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

License: MIT.
