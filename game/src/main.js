// Lamplight at Gullhaven: boot, the game object, room changes, the ending, and the frame loop.

import { createInput, fitView } from './core/input.js';
import { newState, loadGame, saveGame, clearSave, recordEnding } from './core/state.js';
import { ROOMS, ROOM_ORDER } from './world/rooms.js';
import { chooseEnding } from './world/endings.js';
import { createWalker, placeWalker, stepWalker } from './actors/walker.js';
import { createActions } from './systems/actions.js';
import { describeHover, handleClick, handleKey } from './systems/interaction.js';
import { speechAutoDone, advanceSpeech } from './ui/speech.js';
import { titleButtons } from './ui/title.js';
import { renderFrame } from './render/frame.js';
import { roomThumbnails } from './paint/rooms/index.js';
import { playSound, unlockAudio } from './audio/sound.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const view = {};
fitView(canvas, view);
window.addEventListener('resize', () => fitView(canvas, view));
const input = createInput(canvas, view);

const saved = loadGame();
const G = {
  screen: 'title',
  hasSave: !!saved,
  s: saved ?? newState(),
  wren: createWalker(560, 590),
  t: 0,
  speech: null,
  choices: null,
  lastLine: null,
  busy: false,
  overlay: null,
  reveal: false,
  pending: null,
  cursor: { verb: null, label: null },
  actionText: 'Walk',
  toasts: [],
  fx: { shake: 0, bellSwing: 0 },
  fading: false,
  fadeAlpha: 0,
  statusEl: document.getElementById('status'),
};
G.api = createActions(G);
// A read-only handle for the automated play-through in tools/playtest.mjs.
window.gullhaven = G;

let thumbCache = null;
const thumbs = () => (thumbCache ??= roomThumbnails(ROOM_ORDER));

function spawnIn(roomId, fromKey) {
  const room = ROOMS[roomId];
  const at = room.spawn[fromKey] ?? Object.values(room.spawn)[0];
  placeWalker(G.wren, at[0], at[1], at[0] > 640 ? -1 : 1);
}

G.changeRoom = (to, from) =>
  new Promise((resolve) => {
    if (G.fading) return resolve();
    G.fading = true;
    G.pending = null;
    playSound('door');
    const start = G.t;
    const tick = () => {
      const k = (G.t - start) / 0.16;
      if (k < 1) {
        G.fadeAlpha = k;
        return requestAnimationFrame(tick);
      }
      if (G.s.room !== to) {
        G.s.room = to;
        if (!G.s.visited.includes(to)) G.s.visited.push(to);
        spawnIn(to, from);
        saveGame(G.s);
      }
      const back = G.t;
      const tickIn = () => {
        const j = (G.t - back) / 0.2;
        G.fadeAlpha = Math.max(0, 1 - j);
        if (j < 1) return requestAnimationFrame(tickIn);
        G.fading = false;
        resolve();
      };
      tickIn();
    };
    tick();
  });

G.startEnding = () => {
  const end = chooseEnding(G.s);
  recordEnding(G.s, end.id);
  G.ending = end;
  G.endingStart = G.t;
  G.overlay = 'ending';
  playSound('horn');
  clearSave();
};

function startGame(fresh) {
  if (fresh) {
    clearSave();
    G.s = newState();
  }
  G.screen = 'play';
  spawnIn(G.s.room, 'start');
  if (fresh) {
    G.busy = true;
    G.api.say('wren', 'The lighthouse is dark. Mum is on the fog-ferry tonight... I have to light it.').then(() => (G.busy = false));
  }
}

function handleTitleClick(click) {
  unlockAudio();
  for (const b of titleButtons(G.hasSave)) {
    if (Math.abs(click.x - 640) < 160 && click.y > b.y - 32 && click.y < b.y + 18) return startGame(b.id === 'new');
  }
}

function handleEndingClick() {
  if (G.t - G.endingStart < 2) return;
  G.overlay = null;
  G.ending = null;
  G.hasSave = false;
  startGame(true);
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(G, shot, input);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) G.t += dt;
  for (const click of input.clicks.splice(0)) {
    if (shot) continue;
    if (G.screen === 'title') {
      handleTitleClick(click);
      // Clicks queued behind the one that started the game belong to the title, not the harbour.
      if (G.screen !== 'title') break;
    } else if (G.overlay === 'ending') handleEndingClick();
    else handleClick(G, click);
  }
  for (const key of input.keys.splice(0)) {
    if (shot) continue;
    if (G.overlay === 'ending' && (key === 'r' || key === 'R')) handleEndingClick();
    else if (G.screen === 'play') handleKey(G, key);
  }
  if (G.speech && !shot && speechAutoDone(G) && !G.choices) advanceSpeech(G);
  const stride = Math.floor(G.wren.phase / Math.PI);
  stepWalker(G.wren, dt);
  if (G.wren.moving && Math.floor(G.wren.phase / Math.PI) !== stride) playSound('step');
  G.fx.shake *= 0.9;
  G.fx.bellSwing *= 0.97;
  describeHover(G, input);
  if (shot) Object.assign(G, G.shotOverrides ?? {});

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0b0d14';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const k = view.dpr * view.scale;
  ctx.setTransform(k, 0, 0, k, view.offX * view.dpr, view.offY * view.dpr);
  renderFrame(ctx, G, input, thumbs);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
