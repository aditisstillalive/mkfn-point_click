// Screenshot staging: `?shot=cover|journal|talk|ending` sets up a real moment of play (state, Wren's
// spot, the line being spoken, the mouse) and freezes the clock, so the game's own renderer draws it.

import { newState } from './core/state.js';
import { placeWalker } from './actors/walker.js';
import { ROOM_ORDER } from './world/rooms.js';
import { ENDINGS } from './world/endings.js';

const MEM = {
  pellPolite: { text: 'Asked nicely for the boathook', kindness: 1 },
  pellJar: { text: 'Asked what rattles in the MYSTERY jar', kindness: 0 },
  pellSpecs: { text: 'Brought back his spectacles', kindness: 1 },
  tamsinAsked: { text: 'Asked before taking a herring', kindness: 1 },
  tamsinOrrin: { text: 'Said Orrin’s name aloud', kindness: 1 },
  admiralTrade: { text: 'Traded the key for a herring, fair and square', kindness: 0 },
};

function base(G, input, { room, visited, inventory, solved, memory, flags = {}, wren, face = 1, t = 3.2, mouse = null }) {
  const s = newState();
  Object.assign(s, { room, visited, inventory, solved, flags });
  for (const [who, keys] of Object.entries(memory)) s.memory[who] = keys.map((k) => MEM[k]);
  s.kindness = Object.values(s.memory).flat().reduce((n, m) => n + m.kindness, 0);
  s.endingsSeen = [];
  G.s = s;
  G.screen = 'play';
  G.t = t;
  placeWalker(G.wren, wren[0], wren[1], face);
  if (mouse) Object.assign(input, { x: mouse[0], y: mouse[1], inside: true });
  return s;
}

const SHOTS = {
  cover(G, input) {
    base(G, input, {
      room: 'harbour',
      visited: ['harbour', 'chandlery', 'tidepools'],
      inventory: ['chart', 'boathook', 'spectacles'],
      solved: ['brief', 'hook', 'specs'],
      memory: { pell: ['pellPolite'] },
      flags: { metTamsin: true, metPell: true, hasHook: true, gotSpecs: true },
      wren: [466, 614],
      face: -1,
      mouse: [664, 540],
    });
    G.reveal = true;
    G.speech = { who: 'tamsin', text: 'The Admiral trades, love. Fish for shine, shine for fish. Always has.', start: -1e9, resolve: () => {} };
  },
  journal(G, input) {
    base(G, input, {
      room: 'lighthouse',
      visited: [...ROOM_ORDER],
      inventory: ['chart', 'oil', 'greenpane', 'dampmatches'],
      solved: ['brief', 'hook', 'specs', 'oil', 'herring', 'key', 'door', 'glass'],
      memory: { tamsin: ['tamsinAsked', 'tamsinOrrin'], pell: ['pellPolite', 'pellSpecs'], admiral: ['admiralTrade'] },
      flags: { doorOpen: true, gotGlass: true, hasHook: true, gotSpecs: true },
      wren: [500, 590],
      mouse: [1150, 690],
    });
    G.overlay = 'journal';
  },
  talk(G, input) {
    base(G, input, {
      room: 'chandlery',
      visited: ['harbour', 'chandlery', 'tidepools', 'cliff'],
      inventory: ['chart', 'boathook', 'spectacles', 'herring'],
      solved: ['brief', 'hook', 'specs', 'herring'],
      memory: { pell: ['pellPolite', 'pellJar'], tamsin: ['tamsinAsked'] },
      flags: { metTamsin: true, metPell: true, hasHook: true, gotSpecs: true, basketEmpty: true },
      wren: [470, 600],
      mouse: [300, 668],
    });
    G.talkingTo = 'pell';
    G.lastLine = { who: 'pell', text: 'Hobb’s fever, the gale, the gull. Bad luck comes in threes on this island.' };
    G.choices = {
      options: ['I found your spectacles!', 'What rattles in the MYSTERY jar?', 'Do you know the Admiral?', 'Why is the lamp dark?', 'Bye, Mr Pell.'],
      resolve: () => {},
      hover: 0,
    };
  },
  ending(G, input) {
    base(G, input, {
      room: 'harbour',
      visited: [...ROOM_ORDER],
      inventory: ['chart'],
      solved: ['brief', 'hook', 'specs', 'oil', 'herring', 'key', 'door', 'glass', 'matches', 'lamp'],
      memory: { tamsin: ['tamsinAsked', 'tamsinOrrin'], pell: ['pellPolite', 'pellSpecs'], admiral: ['admiralTrade'] },
      flags: { pane: 'green' },
      wren: [560, 600],
      t: 9,
      mouse: [-50, -50],
    });
    G.s.linesHeard = 71;
    G.s.endingsSeen = ['homecoming', 'longway'];
    G.ending = ENDINGS[0];
    G.endingStart = 3;
    G.overlay = 'ending';
  },
};

export function stageShot(G, name, input) {
  const stage = SHOTS[name] ?? SHOTS.cover;
  stage(G, input);
  // Keep the staged mouse even though no real pointer is over the page.
  G.shotOverrides = {};
  const { x, y, inside } = input;
  const hold = () => Object.assign(input, { x, y, inside });
  hold();
  window.addEventListener('pointermove', () => setTimeout(hold));
}
