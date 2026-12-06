// Wren's journal, open with J: the left page is her hand-drawn chart of Gullhaven with a painted
// thumbnail of every room she has walked, the right page is the night's puzzle chain, ticked off.

import { card, font, wrap } from './text.js';
import { ROOMS, ROOM_ORDER, countHotspots } from '../world/rooms.js';
import { PUZZLE_CHAIN } from '../world/puzzles.js';
import { memoryCount } from './hud.js';

const BOOK = { x: 48, y: 58, w: 1184, h: 570 };
const LINKS = [['harbour', 'chandlery'], ['harbour', 'tidepools'], ['harbour', 'cliff'], ['cliff', 'lighthouse'], ['lighthouse', 'lamproom']];

export function drawJournal(ctx, G, thumbs) {
  const s = G.s;
  ctx.save();
  ctx.fillStyle = 'rgba(8,6,16,0.6)';
  ctx.fillRect(0, 0, 1280, 640);
  // Leather cover and two pages.
  ctx.fillStyle = '#4a2a1e';
  ctx.beginPath();
  ctx.roundRect(BOOK.x - 14, BOOK.y - 10, BOOK.w + 28, BOOK.h + 20, 16);
  ctx.fill();
  const half = BOOK.w / 2;
  card(ctx, BOOK.x, BOOK.y, half - 6, BOOK.h, { radius: 6, shadow: false });
  card(ctx, BOOK.x + half + 6, BOOK.y, half - 6, BOOK.h, { radius: 6, shadow: false });
  ctx.fillStyle = 'rgba(60,30,20,0.35)';
  ctx.fillRect(BOOK.x + half - 8, BOOK.y, 16, BOOK.h);
  drawChartPage(ctx, s, thumbs, BOOK.x + 18, BOOK.y + 14, half - 42, BOOK.h - 28);
  drawChainPage(ctx, s, BOOK.x + half + 26, BOOK.y + 14, half - 50, BOOK.h - 28);
  ctx.restore();
}

function drawChartPage(ctx, s, thumbs, x, y, w, h) {
  ctx.font = font(26, 'bold');
  ctx.fillStyle = '#2a1a14';
  ctx.fillText('Chart of Gullhaven', x + 6, y + 30);
  ctx.font = font(14, 'italic');
  ctx.fillStyle = '#6a4a34';
  ctx.fillText(`${s.visited.length} of ${ROOM_ORDER.length} places walked  ·  ${countHotspots()} things to look at`, x + 8, y + 52);
  const area = { x: x + 4, y: y + 66, w: w - 8, h: h - 76 };
  // Inked coastline.
  ctx.save();
  ctx.strokeStyle = 'rgba(60,90,120,0.55)';
  ctx.lineWidth = 2;
  ctx.setLineDash([3, 5]);
  ctx.beginPath();
  ctx.moveTo(area.x, area.y + area.h * 0.75);
  ctx.bezierCurveTo(area.x + area.w * 0.3, area.y + area.h * 0.55, area.x + area.w * 0.5, area.y + area.h * 0.95, area.x + area.w, area.y + area.h * 0.5);
  ctx.stroke();
  ctx.restore();
  const tw = 156;
  const th = 78;
  const pos = (id) => [area.x + ROOMS[id].mapPos[0] * (area.w - tw), area.y + ROOMS[id].mapPos[1] * (area.h - th - 22)];
  ctx.save();
  ctx.strokeStyle = '#8a5a3a';
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 6]);
  for (const [a, b] of LINKS) {
    const [ax, ay] = pos(a);
    const [bx, by] = pos(b);
    ctx.beginPath();
    ctx.moveTo(ax + tw / 2, ay + th / 2);
    ctx.lineTo(bx + tw / 2, by + th / 2);
    ctx.stroke();
  }
  ctx.restore();
  for (const id of ROOM_ORDER) {
    const [rx, ry] = pos(id);
    const seen = s.visited.includes(id);
    ctx.save();
    ctx.fillStyle = '#2a1a14';
    ctx.fillRect(rx - 3, ry - 3, tw + 6, th + 6);
    if (seen && thumbs[id]) ctx.drawImage(thumbs[id], rx, ry, tw, th);
    else {
      ctx.fillStyle = '#c9b48a';
      ctx.fillRect(rx, ry, tw, th);
      ctx.font = font(34, 'bold');
      ctx.fillStyle = '#8a6a4a';
      ctx.textAlign = 'center';
      ctx.fillText('?', rx + tw / 2, ry + th / 2 + 12);
    }
    if (s.room === id) {
      ctx.strokeStyle = '#c9452f';
      ctx.lineWidth = 4;
      ctx.strokeRect(rx - 3, ry - 3, tw + 6, th + 6);
    }
    ctx.font = font(13, 'bold');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#2a1a14';
    const solvedHere = PUZZLE_CHAIN.filter((p) => p.room === id);
    const done = solvedHere.filter((p) => s.solved.includes(p.id)).length;
    ctx.fillText(`${ROOMS[id].name}  ${done}/${solvedHere.length}`, rx + tw / 2, ry + th + 17);
    ctx.restore();
  }
}

function drawChainPage(ctx, s, x, y, w, h) {
  ctx.font = font(26, 'bold');
  ctx.fillStyle = '#2a1a14';
  ctx.fillText("Tonight's Work", x, y + 30);
  ctx.font = font(14, 'italic');
  ctx.fillStyle = '#6a4a34';
  ctx.fillText(`${s.solved.length} of ${PUZZLE_CHAIN.length} done  ·  ${memoryCount(s)} memories made  ·  kindness ${s.kindness >= 0 ? '+' : ''}${s.kindness}`, x + 2, y + 52);
  const rowH = (h - 70) / PUZZLE_CHAIN.length;
  PUZZLE_CHAIN.forEach((step, i) => {
    const ry = y + 70 + i * rowH;
    const done = s.solved.includes(step.id);
    const ready = step.needs.every((n) => s.solved.includes(n));
    ctx.save();
    // Chain link from the step above.
    if (i > 0) {
      ctx.strokeStyle = '#8a6a4a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 14, ry - rowH + 28);
      ctx.lineTo(x + 14, ry + 2);
      ctx.stroke();
    }
    ctx.fillStyle = done ? '#3f8a52' : ready ? '#e8c070' : '#cbb898';
    ctx.strokeStyle = '#2a1a14';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + 14, ry + 14, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = done ? '#ffffff' : '#2a1a14';
    ctx.font = font(13, 'bold');
    ctx.textAlign = 'center';
    ctx.fillText(done ? '✔' : String(i + 1), x + 14, ry + 19);
    ctx.textAlign = 'left';
    ctx.font = font(18, done ? '' : 'bold');
    ctx.fillStyle = done ? '#5a7a5a' : ready ? '#2a1a14' : '#8a7a6a';
    ctx.fillText(step.title, x + 36, ry + 15);
    if (done) {
      ctx.strokeStyle = 'rgba(60,100,60,0.7)';
      ctx.beginPath();
      ctx.moveTo(x + 36, ry + 10);
      ctx.lineTo(x + 36 + ctx.measureText(step.title).width, ry + 10);
      ctx.stroke();
    }
    ctx.font = font(13, 'italic');
    ctx.fillStyle = '#6a4a34';
    const hint = ready || done ? step.hint : 'Not yet: something else comes first.';
    ctx.fillText(wrap(ctx, hint, w - 160)[0], x + 36, ry + 33);
    ctx.font = font(12, 'bold');
    ctx.fillStyle = '#8a5a3a';
    ctx.textAlign = 'right';
    ctx.fillText(ROOMS[step.room].name.replace('Lighthouse, ', ''), x + w, ry + 15);
    ctx.restore();
  });
}
