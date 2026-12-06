// The ending: the harbour seen from the sea at night, the lighthouse beam sweeping in the pane's
// colour, the ferry coming in (or turning away), the story's last lines, and the gallery of all three
// endings with the night's tally.

import { card, font, wrap, caption } from './text.js';
import { ENDINGS } from '../world/endings.js';
import { PUZZLE_CHAIN } from '../world/puzzles.js';
import { ROOM_ORDER } from '../world/rooms.js';
import { memoryCount } from './hud.js';
import { glow, rgba } from '../paint/brush.js';

export function drawEnding(ctx, G, harbourBg) {
  const s = G.s;
  const end = G.ending;
  const age = G.t - G.endingStart;
  ctx.save();
  ctx.drawImage(harbourBg, 0, 0);
  ctx.fillStyle = 'rgba(6,8,26,0.55)';
  ctx.fillRect(0, 0, 1280, 640);
  // The beam, sweeping from the lighthouse lantern.
  const lx = 903;
  const ly = 118;
  const a = Math.PI * 0.9 + Math.sin(age * 0.7) * 0.55;
  ctx.globalCompositeOperation = 'lighter';
  const len = 1400;
  const g = ctx.createLinearGradient(lx, ly, lx + Math.cos(a) * len, ly + Math.sin(a) * len);
  g.addColorStop(0, rgba(end.beam, 0.75));
  g.addColorStop(1, rgba(end.beam, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(lx, ly);
  ctx.lineTo(lx + Math.cos(a - 0.09) * len, ly + Math.sin(a - 0.09) * len);
  ctx.lineTo(lx + Math.cos(a + 0.09) * len, ly + Math.sin(a + 0.09) * len);
  ctx.closePath();
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  glow(ctx, lx, ly, 110, end.beam, 0.9);
  // The ferry: two lamps and a dark hull on the water.
  const home = end.id !== 'longway';
  const fx = home ? 520 - Math.min(age, 8) * 22 : 520 + Math.min(age, 8) * 40;
  ctx.fillStyle = '#0e0c1c';
  ctx.beginPath();
  ctx.moveTo(fx - 70, 380);
  ctx.lineTo(fx + 70, 380);
  ctx.lineTo(fx + 54, 400);
  ctx.lineTo(fx - 58, 400);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(fx - 20, 350, 46, 30);
  ctx.fillRect(fx + 4, 330, 8, 22);
  glow(ctx, fx - 40, 372, 40, '#ffd27a', 0.9);
  glow(ctx, fx + 40, 372, 40, home ? '#7dffb0' : '#ff6a5a', 0.8);
  ctx.restore();

  // Story card.
  card(ctx, 60, 70, 600, 380);
  ctx.save();
  ctx.font = font(15, 'bold');
  ctx.fillStyle = '#8a5a3a';
  const index = ENDINGS.findIndex((e) => e.id === end.id) + 1;
  ctx.fillText(`ENDING ${index} OF ${ENDINGS.length}`, 88, 108);
  ctx.font = font(38, 'bold');
  ctx.fillStyle = '#2a1a14';
  ctx.fillText(end.title, 88, 152);
  ctx.font = font(19);
  let y = 192;
  for (const para of end.text) {
    for (const line of wrap(ctx, para, 540)) {
      ctx.fillText(line, 88, y);
      y += 26;
    }
    y += 10;
  }
  ctx.restore();

  // Night's tally.
  const tally = [
    ['Puzzles', `${s.solved.length}/${PUZZLE_CHAIN.length}`],
    ['Rooms', `${s.visited.length}/${ROOM_ORDER.length}`],
    ['Memories', String(memoryCount(s))],
    ['Kindness', `${s.kindness >= 0 ? '+' : ''}${s.kindness}`],
    ['Lines heard', String(s.linesHeard)],
  ];
  tally.forEach(([k, v], i) => {
    const tx = 700 + (i % 3) * 186;
    const ty = 82 + Math.floor(i / 3) * 84;
    card(ctx, tx, ty, 172, 70, { radius: 8 });
    ctx.save();
    ctx.font = font(30, 'bold');
    ctx.fillStyle = '#2a1a14';
    ctx.fillText(v, tx + 14, ty + 38);
    ctx.font = font(13, 'bold');
    ctx.fillStyle = '#8a5a3a';
    ctx.fillText(k.toUpperCase(), tx + 14, ty + 58);
    ctx.restore();
  });

  // Gallery of all three endings.
  caption(ctx, `Endings found: ${s.endingsSeen.length} of ${ENDINGS.length}`, 700, 284, { size: 20, weight: 'bold' });
  ENDINGS.forEach((e, i) => {
    const cx = 700 + i * 186;
    const cy = 300;
    const seen = s.endingsSeen.includes(e.id);
    ctx.save();
    ctx.fillStyle = seen ? '#121028' : '#2a2438';
    ctx.strokeStyle = e.id === end.id ? '#ffe2a8' : seen ? rgba(e.beam, 0.9) : '#5a5068';
    ctx.lineWidth = e.id === end.id ? 4 : 2;
    ctx.beginPath();
    ctx.roundRect(cx, cy, 172, 150, 10);
    ctx.fill();
    ctx.stroke();
    if (seen) {
      glow(ctx, cx + 86, cy + 52, 60, e.beam, 0.7);
      ctx.fillStyle = '#ffe9b8';
      ctx.fillRect(cx + 82, cy + 50, 8, 40);
    } else {
      ctx.font = font(44, 'bold');
      ctx.fillStyle = '#5a5068';
      ctx.textAlign = 'center';
      ctx.fillText('?', cx + 86, cy + 82);
    }
    ctx.textAlign = 'center';
    ctx.font = font(15, 'bold');
    ctx.fillStyle = seen ? '#fff0cc' : '#8a809a';
    ctx.fillText(seen ? e.title : 'Not yet found', cx + 86, cy + 122);
    ctx.font = font(12);
    ctx.fillText(e.id === 'homecoming' ? 'green + kind' : e.id === 'quietquay' ? 'green, but unkind' : 'the red pane', cx + 86, cy + 140);
    ctx.restore();
  });
  if (age > 2) caption(ctx, 'Click or press R to play the night again', 640, 612, { size: 20, align: 'center' });
}
