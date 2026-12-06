// Screenshot staging: ?shot=<json> from tools/shots.json sets a moment of play and freezes time.

import { newState } from './core/state.js';
import { placeWalker } from './actors/walker.js';
import { ENDINGS } from './world/endings.js';

export function stageShot(G, json, input) {
  const { state = {}, wren = [560, 590, 1], mouse = [-50, -50], t = 3.2, speech, choices, ending, ...view } = JSON.parse(json);
  const s = Object.assign(newState(), state);
  s.endingsSeen = state.endingsSeen ?? [];
  s.kindness = Object.values(s.memory).flat().reduce((n, m) => n + m.kindness, 0);
  Object.assign(G, view, { s, screen: 'play', t });
  placeWalker(G.wren, wren[0], wren[1], wren[2]);
  if (speech) G.speech = { ...speech, start: -1e9, resolve() {} };
  if (choices) G.choices = { options: choices, hover: 0, resolve() {} };
  if (ending) Object.assign(G, { ending: ENDINGS.find((e) => e.id === ending), endingStart: t - 6, overlay: 'ending' });
  const hold = () => Object.assign(input, { x: mouse[0], y: mouse[1], inside: mouse[0] >= 0 });
  hold();
  window.addEventListener('pointermove', () => setTimeout(hold));
}
