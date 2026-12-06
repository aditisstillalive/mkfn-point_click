// The memory card: while Wren talks to someone, a note pinned beside the scene lists everything that
// character remembers about her tonight, kind or otherwise, and what it does to her standing.

import { card, font, wrap } from './text.js';
import { SPEAKERS } from '../world/cast.js';

export function drawMemoryCard(ctx, G, who, x = 948, y = 64) {
  const list = G.s.memory[who] ?? [];
  const w = 316;
  ctx.save();
  ctx.font = font(16);
  const rows = list.flatMap((m) => wrap(ctx, m.text, w - 56).map((line, i) => ({ line, first: i === 0, k: m.kindness })));
  const h = 96 + Math.max(1, rows.length) * 22 + 34;
  card(ctx, x, y, w, h);
  // Pin.
  ctx.fillStyle = '#c9452f';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 8, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = font(22, 'bold');
  ctx.fillStyle = '#2a1a14';
  ctx.fillText(`${SPEAKERS[who].name} remembers`, x + 18, y + 40);
  ctx.font = font(13, 'italic');
  ctx.fillStyle = '#6a4a34';
  ctx.fillText(`${list.length} thing${list.length === 1 ? '' : 's'} you did tonight`, x + 18, y + 60);
  ctx.strokeStyle = '#8a6a4a';
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 72);
  ctx.lineTo(x + w - 18, y + 72);
  ctx.stroke();
  ctx.font = font(16);
  if (!rows.length) {
    ctx.fillStyle = '#6a4a34';
    ctx.fillText('Nothing yet. First impressions...', x + 18, y + 98);
  }
  rows.forEach((r, i) => {
    const ry = y + 98 + i * 22;
    if (r.first) {
      ctx.fillStyle = r.k > 0 ? '#2f8a4a' : r.k < 0 ? '#b03a2a' : '#6a5a4a';
      ctx.font = font(16, 'bold');
      ctx.fillText(r.k > 0 ? '+' : r.k < 0 ? '−' : '•', x + 22, ry);
    }
    ctx.font = font(16);
    ctx.fillStyle = '#2a1a14';
    ctx.fillText(r.line, x + 42, ry);
  });
  // Kindness meter across the bottom.
  const my = y + h - 26;
  ctx.font = font(13, 'bold');
  ctx.fillStyle = '#4a3424';
  ctx.fillText('Kindness', x + 18, my + 9);
  for (let i = -2; i <= 4; i++) {
    const bx = x + 100 + (i + 2) * 28;
    ctx.fillStyle = i <= G.s.kindness && i > 0 ? '#3f9a5a' : i >= G.s.kindness && i < 0 ? '#b03a2a' : 'rgba(80,60,40,0.25)';
    if (i === 0) ctx.fillStyle = '#6a5a4a';
    ctx.beginPath();
    ctx.roundRect(bx, my, 22, 12, 4);
    ctx.fill();
  }
  ctx.restore();
}
