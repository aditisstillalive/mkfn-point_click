// Turning the mouse into intent: what the cursor is over and what it will do, then on click, walk
// there and do it. A new click always overrides the last, so Wren answers at once.

import { ROOMS, spotAt } from '../world/rooms.js';
import { ITEMS, COMBOS, comboKey } from '../world/items.js';
import { scriptFor } from '../world/scripts.js';
import { castMember } from '../world/cast.js';
import { walkTo } from '../actors/walker.js';
import { panelHit } from '../ui/panel.js';
import { advanceSpeech } from '../ui/speech.js';
import { playSound, unlockAudio } from '../audio/sound.js';
import { saveGame } from '../core/state.js';

const VERB_WORD = { look: 'Look at', take: 'Take', talk: 'Talk to', use: 'Use', exit: 'Go to' };

export function describeHover(G, mouse) {
  const s = G.s;
  G.cursor = { verb: null, label: null, exitDir: 1 };
  G.hoverSpot = null;
  G.panelHover = null;
  if (!mouse.inside || G.overlay || G.fading) {
    G.actionText = G.s.held ? `Use ${ITEMS[G.s.held].name} on...` : 'Walk';
    return;
  }
  if (G.choices) {
    const hit = panelHit(G, mouse.x, mouse.y);
    G.choices.hover = hit?.type === 'choice' ? hit.index : -1;
    return;
  }
  if (mouse.y >= 640) {
    const hit = panelHit(G, mouse.x, mouse.y);
    G.panelHover = hit;
    if (hit?.type === 'slot' && hit.item) {
      const name = ITEMS[hit.item].name;
      G.cursor.label = s.held && s.held !== hit.item ? `Use ${ITEMS[s.held].name} with ${name}` : name;
      G.cursor.verb = 'take';
    }
    G.actionText = G.cursor.label ?? (s.held ? `Use ${ITEMS[s.held].name} on...` : 'Walk');
    return;
  }
  const spot = spotAt(ROOMS[s.room], s, mouse.x, mouse.y);
  G.hoverSpot = spot;
  if (spot) {
    if (s.held) {
      G.cursor.verb = 'use';
      G.cursor.label = `Use ${ITEMS[s.held].name} on ${spot.name}`;
    } else {
      G.cursor.verb = spot.verb;
      G.cursor.label = spot.verb === 'exit' ? spot.name : `${VERB_WORD[spot.verb]} ${spot.name}`;
      G.cursor.exitDir = spot.stand[0] < 640 ? -1 : 1;
    }
  }
  G.actionText = G.cursor.label ?? (s.held ? `Use ${ITEMS[s.held].name} on...` : 'Walk');
}

/** Run a script with the game locked to its lines and choices until it finishes. */
export async function runScript(G, fn, talkingTo = null) {
  G.busy = true;
  G.talkingTo = talkingTo;
  try {
    await fn(G.api);
  } finally {
    G.busy = false;
    G.talkingTo = null;
    G.lastLine = null;
    saveGame(G.s);
  }
}

function performAtSpot(G, spot, button) {
  const s = G.s;
  const script = scriptFor(s.room, spot.id);
  const npc = castMember(spot.id) ? spot.id : spot.id === 'nest' ? 'admiral' : null;
  if (button === 2) return runScript(G, script.look ?? (async (api) => api.say('wren', `${spot.name}.`)));
  if (s.held) {
    const item = s.held;
    s.held = null;
    if (script.use) return runScript(G, (api) => script.use(api, item), npc);
    return runScript(G, async (api) => api.say('wren', `I can't use the ${ITEMS[item].name.toLowerCase()} on that.`));
  }
  if (spot.verb === 'exit') return G.changeRoom(spot.to, s.room);
  if (script.act) return runScript(G, script.act, spot.verb === 'talk' ? npc : null);
  if (script.look) return runScript(G, script.look);
}

function walkAndPerform(G, spot, button) {
  const room = ROOMS[G.s.room];
  const pendingSame = G.pending && G.pending.spot === spot && spot.verb === 'exit' && !G.s.held;
  G.pending = { spot };
  if (pendingSame) {
    // Double click on an exit: go now.
    G.pending = null;
    return G.changeRoom(spot.to, G.s.room);
  }
  walkTo(G.wren, room, spot.stand[0], spot.stand[1], () => {
    if (G.pending?.spot !== spot) return;
    G.pending = null;
    G.wren.face = spot.face ?? G.wren.face;
    performAtSpot(G, spot, button);
  });
}

function clickInventory(G, hit, button) {
  const s = G.s;
  if (!hit.item) {
    s.held = null;
    return;
  }
  if (button === 2) {
    return runScript(G, (api) => api.say('wren', ITEMS[hit.item].look));
  }
  if (s.held && s.held !== hit.item) {
    const combo = COMBOS[comboKey(s.held, hit.item)];
    s.held = null;
    return runScript(G, (api) => api.say('wren', combo ? combo.say : "Those two don't go together."));
  }
  s.held = s.held === hit.item ? null : hit.item;
  playSound('click');
}

export function handleClick(G, click) {
  unlockAudio();
  if (G.fading) return;
  if (G.speech) return advanceSpeech(G);
  if (G.choices) {
    const hit = panelHit(G, click.x, click.y);
    if (hit?.type === 'choice') pickChoice(G, hit.index);
    return;
  }
  if (G.overlay === 'journal') {
    G.overlay = null;
    return;
  }
  if (G.busy) return;
  if (click.y >= 640) {
    const hit = panelHit(G, click.x, click.y);
    if (!hit) return;
    if (hit.type === 'slot') return clickInventory(G, hit, click.button);
    if (hit.type === 'journal') G.overlay = 'journal';
    if (hit.type === 'reveal') G.reveal = !G.reveal;
    return;
  }
  const room = ROOMS[G.s.room];
  const spot = spotAt(room, G.s, click.x, click.y);
  if (spot && click.button === 2 && !G.s.held) {
    // Looking needs no walk: Wren just turns to it.
    G.pending = null;
    G.wren.face = spot.rect[0] + spot.rect[2] / 2 > G.wren.x ? 1 : -1;
    return performAtSpot(G, spot, 2);
  }
  if (click.button === 2) {
    G.s.held = null;
    return;
  }
  if (spot) return walkAndPerform(G, spot, click.button);
  G.pending = null;
  walkTo(G.wren, room, click.x, click.y);
}

export function pickChoice(G, index) {
  const ch = G.choices;
  if (!ch || index < 0 || index >= ch.options.length) return;
  G.choices = null;
  playSound('click');
  ch.resolve(index);
}

export function handleKey(G, key) {
  if (key === 'Tab') G.reveal = !G.reveal;
  else if (key === 'j' || key === 'J') G.overlay = G.overlay === 'journal' ? null : G.busy ? G.overlay : 'journal';
  else if (key === 'Escape') {
    if (G.overlay === 'journal') G.overlay = null;
    G.s.held = null;
  } else if ((key === ' ' || key === 'Enter') && G.speech) advanceSpeech(G);
  else if (G.choices && /^[1-9]$/.test(key)) pickChoice(G, Number(key) - 1);
}
