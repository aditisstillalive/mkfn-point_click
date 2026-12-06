// The six rooms of Gullhaven as data: hotspots (rect, where Wren stands to use it, default verb),
// exits, the walkable floor band and the depth scale. Painters and scripts both read these positions.

export const SCENE_W = 1280;
export const SCENE_H = 640;

// verb: look | take | talk | use | exit. `when(state)` hides a hotspot until it exists in the story.
export const ROOMS = {
  harbour: {
    name: 'Gullhaven Harbour',
    mapPos: [0.25, 0.55],
    floor: { x0: 70, x1: 1230, y0: 520, y1: 626, far: 0.94, near: 1.16 },
    spawn: { start: [560, 590], chandlery: [1110, 560], cliff: [960, 528], tidepools: [120, 600] },
    spots: [
      { id: 'tamsin', name: 'Tamsin', verb: 'talk', rect: [284, 380, 110, 196], stand: [440, 594], face: -1 },
      { id: 'boat', name: 'The Dabchick (ferry boat)', verb: 'look', rect: [40, 300, 250, 170], stand: [300, 600], face: -1 },
      { id: 'bell', name: 'Harbour bell', verb: 'use', rect: [508, 360, 64, 150], stand: [540, 590], face: -1, mark: [560, 326] },
      { id: 'basket', name: 'Herring basket', verb: 'take', rect: [600, 500, 104, 64], stand: [660, 596], face: 1, when: (s) => !s.flags.basketEmpty },
      { id: 'notice', name: 'Notice board', verb: 'look', rect: [732, 372, 128, 112], stand: [796, 556], face: 1 },
      { id: 'lighthouse', name: 'The dark lighthouse', verb: 'look', rect: [868, 96, 70, 150], stand: [880, 540], face: 1 },
      { id: 'lamppost', name: 'Quay lamp', verb: 'look', rect: [1004, 300, 40, 220], stand: [990, 560], face: 1 },
      { id: 'toChandlery', name: "Pell's Chandlery", verb: 'exit', to: 'chandlery', rect: [1112, 372, 96, 150], stand: [1150, 548], face: 1 },
      { id: 'toCliff', name: 'Cliff path', verb: 'exit', to: 'cliff', rect: [924, 410, 110, 70], stand: [960, 526], face: 1 },
      { id: 'toPools', name: 'Steps to the tide pools', verb: 'exit', to: 'tidepools', rect: [0, 540, 76, 100], stand: [90, 604], face: -1 },
    ],
  },
  chandlery: {
    name: "Pell's Chandlery",
    mapPos: [0.75, 0.78],
    floor: { x0: 150, x1: 1180, y0: 528, y1: 628, far: 1.0, near: 1.16 },
    spawn: { harbour: [200, 590] },
    spots: [
      { id: 'pell', name: 'Pell the chandler', verb: 'talk', rect: [590, 170, 110, 210], stand: [560, 560], face: 1 },
      { id: 'hookrack', name: 'Boathook on the wall', verb: 'take', rect: [236, 110, 70, 300], stand: [300, 560], face: -1, when: (s) => !s.flags.hasHook },
      { id: 'stove', name: 'Pot-bellied stove', verb: 'use', rect: [950, 250, 170, 270], stand: [930, 580], face: 1 },
      { id: 'jars', name: 'Shelf of jars', verb: 'look', rect: [360, 110, 210, 170], stand: [460, 548], face: -1 },
      { id: 'window', name: 'Window', verb: 'look', rect: [770, 110, 140, 160], stand: [820, 548], face: 1 },
      { id: 'ledger', name: "Pell's ledger", verb: 'look', rect: [420, 380, 120, 40], stand: [470, 560], face: 1 },
      { id: 'bosun', name: 'Bosun (a cat)', verb: 'use', rect: [28, 446, 96, 50], stand: [190, 590], face: -1 },
      { id: 'toHarbour', name: 'Back to the harbour', verb: 'exit', to: 'harbour', rect: [40, 250, 112, 190], stand: [170, 580], face: -1 },
    ],
  },
  tidepools: {
    name: 'The Tide Pools',
    mapPos: [0.0, 0.98],
    floor: { x0: 150, x1: 1200, y0: 520, y1: 630, far: 0.96, near: 1.16 },
    spawn: { harbour: [210, 560] },
    spots: [
      { id: 'pool', name: 'The deep pool', verb: 'look', rect: [520, 520, 230, 64], stand: [490, 600], face: 1 },
      { id: 'pebbles', name: 'Green glint in the pebbles', verb: 'take', rect: [930, 548, 90, 50], stand: [900, 610], face: 1, when: (s) => !s.flags.gotGlass },
      { id: 'crab', name: 'Crab', verb: 'look', rect: [300, 590, 70, 40], stand: [250, 600], face: 1 },
      { id: 'wreck', name: 'The wreck of the Bittern', verb: 'look', rect: [960, 250, 260, 190], stand: [1040, 556], face: 1 },
      { id: 'toHarbour', name: 'Steps up to the harbour', verb: 'exit', to: 'harbour', rect: [40, 300, 130, 230], stand: [180, 560], face: -1 },
    ],
  },
  cliff: {
    name: 'Cliff Path',
    mapPos: [0.5, 0.2],
    floor: { x0: 90, x1: 1060, y0: 500, y1: 626, far: 0.92, near: 1.14 },
    spawn: { harbour: [140, 596], lighthouse: [1020, 520] },
    spots: [
      { id: 'stone', name: 'Memorial stone', verb: 'look', rect: [372, 378, 104, 130], stand: [460, 560], face: -1 },
      { id: 'admiral', name: 'The Admiral (a gull)', verb: 'talk', rect: [700, 120, 120, 120], stand: [740, 540], face: 1 },
      { id: 'nest', name: 'Gull nest', verb: 'look', rect: [680, 220, 190, 80], stand: [760, 540], face: 1 },
      { id: 'sign', name: 'Signpost', verb: 'look', rect: [200, 380, 80, 150], stand: [260, 560], face: -1 },
      { id: 'door', name: 'Lighthouse door', verb: 'use', rect: [1080, 320, 96, 190], stand: [1030, 530], face: 1 },
      { id: 'toHarbour', name: 'Down to the harbour', verb: 'exit', to: 'harbour', rect: [0, 470, 80, 170], stand: [110, 600], face: -1 },
    ],
  },
  lighthouse: {
    name: 'Lighthouse, Ground Floor',
    mapPos: [1.0, 0.36],
    floor: { x0: 160, x1: 1000, y0: 530, y1: 628, far: 1.02, near: 1.18 },
    spawn: { cliff: [220, 590], lamproom: [940, 560] },
    spots: [
      { id: 'drum', name: 'Oil drum', verb: 'look', rect: [190, 380, 110, 160], stand: [330, 580], face: -1 },
      { id: 'log', name: "Keeper's log", verb: 'look', rect: [420, 390, 170, 70], stand: [500, 570], face: 1 },
      { id: 'matchbox', name: 'Matchbox on the shelf', verb: 'take', rect: [640, 290, 74, 46], stand: [670, 560], face: 1, when: (s) => !s.flags.gotMatches },
      { id: 'coat', name: "Hobb's oilskin", verb: 'look', rect: [760, 190, 90, 220], stand: [800, 560], face: 1 },
      { id: 'toLamp', name: 'Up the spiral stair', verb: 'exit', to: 'lamproom', rect: [960, 90, 260, 340], stand: [960, 548], face: 1 },
      { id: 'toCliff', name: 'Out to the cliff', verb: 'exit', to: 'cliff', rect: [40, 290, 110, 250], stand: [190, 590], face: -1 },
    ],
  },
  lamproom: {
    name: 'The Lamp Room',
    mapPos: [1.0, 0.0],
    floor: { x0: 220, x1: 1120, y0: 520, y1: 626, far: 1.0, near: 1.14 },
    spawn: { lighthouse: [240, 590] },
    spots: [
      { id: 'lens', name: 'Great lens and burner', verb: 'use', rect: [520, 110, 240, 360], stand: [640, 560], face: 1 },
      { id: 'rack', name: 'Pane rack', verb: 'take', rect: [170, 320, 150, 160], stand: [330, 560], face: -1, when: (s) => !s.flags.gotRed },
      { id: 'telescope', name: 'Brass telescope', verb: 'look', rect: [900, 300, 150, 190], stand: [900, 570], face: 1 },
      { id: 'sea', name: 'The fog at sea', verb: 'look', rect: [1060, 160, 200, 200], stand: [1080, 560], face: 1 },
      { id: 'toBase', name: 'Down the stair', verb: 'exit', to: 'lighthouse', rect: [40, 520, 170, 120], stand: [230, 600], face: -1 },
    ],
  },
};

export const ROOM_ORDER = ['harbour', 'chandlery', 'tidepools', 'cliff', 'lighthouse', 'lamproom'];

/** Depth scale for a point on a room's floor: further up the floor band is further away. */
export function depthScale(room, y) {
  const f = room.floor;
  const t = Math.max(0, Math.min(1, (y - f.y0) / (f.y1 - f.y0)));
  return f.far + (f.near - f.far) * t;
}

export function clampToFloor(room, x, y) {
  const f = room.floor;
  return [Math.max(f.x0, Math.min(f.x1, x)), Math.max(f.y0, Math.min(f.y1, y))];
}

export function visibleSpots(room, state) {
  return room.spots.filter((s) => !s.when || s.when(state));
}

export function spotAt(room, state, x, y) {
  const list = visibleSpots(room, state);
  // Smallest rect wins so a basket in front of a boat is still clickable.
  let best = null;
  for (const s of list) {
    const [rx, ry, rw, rh] = s.rect;
    if (x >= rx && x <= rx + rw && y >= ry && y <= ry + rh && (!best || rw * rh < best.rect[2] * best.rect[3])) best = s;
  }
  return best;
}

export function countHotspots() {
  return ROOM_ORDER.reduce((n, id) => n + ROOMS[id].spots.length, 0);
}
