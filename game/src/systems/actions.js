// The verbs scripts are written in: say, choose, give, take, solve, remember, go, end.
// Each returns at once or as a promise the player's click resolves, so scripts read top to bottom.

import { giveItem, takeItem, markSolved, remember as fileMemory, saveGame } from '../core/state.js';
import { ITEMS } from '../world/items.js';
import { SPEAKERS } from '../world/cast.js';
import { playSound } from '../audio/sound.js';

export function createActions(G) {
  const api = {
    get s() {
      return G.s;
    },
    say(who, text) {
      G.s.linesHeard++;
      announce(G, `${SPEAKERS[who].name}: ${text}`);
      G.lastLine = { who, text };
      return new Promise((resolve) => {
        G.speech = { who, text, start: G.t, resolve };
      });
    },
    choose(options) {
      return new Promise((resolve) => {
        G.choices = { options, resolve, hover: -1 };
      });
    },
    give(id) {
      giveItem(G.s, id);
      G.toasts.push({ text: `+ ${ITEMS[id].name}`, item: id, born: G.t });
      G.invFlash = { id, at: G.t };
      playSound('pickup');
      saveGame(G.s);
    },
    take(id) {
      takeItem(G.s, id);
      saveGame(G.s);
    },
    solve(stepId) {
      if (G.s.solved.includes(stepId)) return;
      markSolved(G.s, stepId);
      G.toasts.push({ text: `Puzzle solved: ${G.s.solved.length} of 10`, born: G.t, solved: true });
      playSound('solve');
      saveGame(G.s);
    },
    remember(who, text, kindness = 0) {
      if (fileMemory(G.s, who, text, kindness)) {
        G.toasts.push({ text: `${SPEAKERS[who].name} will remember that.`, born: G.t, memory: who });
        saveGame(G.s);
      }
    },
    go(roomId, spawnKey) {
      return G.changeRoom(roomId, spawnKey);
    },
    sound(name) {
      playSound(name);
    },
    shake(amount) {
      G.fx.shake = Math.max(G.fx.shake, amount);
      if (amount < 5) G.fx.bellSwing = 0.35;
    },
    end() {
      return G.startEnding();
    },
  };
  return api;
}

function announce(G, text) {
  if (G.statusEl) G.statusEl.textContent = text;
}
