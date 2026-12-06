// The top telemetry strip (room, rooms explored, puzzle steps, memories, endings) and the toasts
// that pop when Wren gains an item, solves a step, or someone files a memory away.

import { font, pill } from './text.js';
import { ROOMS, ROOM_ORDER } from '../world/rooms.js';
import { PUZZLE_CHAIN } from '../world/puzzles.js';
import { ENDINGS } from '../world/endings.js';
import { drawIcon } from '../paint/icons.js';

export function memoryCount(s) {
  return s.memory.tamsin.length + s.memory.pell.length + s.memory.admiral.length;
}

export function drawHud(ctx, G) {
  const s = G.s;
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, 0, 52);
  g.addColorStop(0, 'rgba(10,8,22,0.82)');
  g.addColorStop(1, 'rgba(10,8,22,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 52);
  ctx.font = font(21, 'bold');
  ctx.fillStyle = '#ffe2a8';
  ctx.fillText(ROOMS[s.room].name, 18, 28);
  const chips = [
    `Rooms ${s.visited.length}/${ROOM_ORDER.length}`,
    `Puzzle ${s.solved.length}/${PUZZLE_CHAIN.length}`,
    `Memories ${memoryCount(s)}`,
    `Kindness ${s.kindness >= 0 ? '+' : ''}${s.kindness}`,
    `Endings ${s.endingsSeen.length}/${ENDINGS.length}`,
  ];
  ctx.font = font(15, 'bold');
  let x = 1268;
  for (let i = chips.length - 1; i >= 0; i--) {
    x -= ctx.measureText(chips[i]).width + 18 + 8;
    pill(ctx, x, 9, chips[i], { size: 15 });
  }
  ctx.restore();
}

export function drawToasts(ctx, G) {
  G.toasts = G.toasts.filter((t) => G.t - t.born < 3.2);
  G.toasts.forEach((t, i) => {
    const age = G.t - t.born;
    const a = Math.min(1, age * 5, (3.2 - age) * 2);
    ctx.save();
    ctx.globalAlpha = a;
    const y = 60 + i * 44 - Math.max(0, 0.2 - age) * 60;
    const bg = t.solved ? 'rgba(40,90,60,0.9)' : t.memory ? 'rgba(80,50,100,0.9)' : 'rgba(20,16,36,0.9)';
    const border = t.solved ? '#8ff0b0' : t.memory ? '#e0b0ff' : '#ffd27a';
    const w = pill(ctx, 1268 - 330, y, `   ${t.text}`, { size: 17, bg, border });
    if (t.item) drawIcon(ctx, t.item, 1268 - 330 + 16, y + 14, 0.42);
    else {
      ctx.fillStyle = border;
      ctx.font = font(16, 'bold');
      ctx.fillText(t.solved ? '✔' : '✦', 1268 - 330 + 9, y + 20);
    }
    void w;
    ctx.restore();
  });
}
