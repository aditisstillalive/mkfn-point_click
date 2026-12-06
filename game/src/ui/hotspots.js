// Hotspot reveal (Tab): non-overlapping markers and name tags; outline on hover.

import { visibleSpots } from '../world/rooms.js';
import { pill } from './text.js';

const VERB_COLORS = { look: '#a8d8ff', take: '#ffd27a', talk: '#ffe36a', use: '#ffb07a', exit: '#9ff0c0' };
const VERB_MARK = { look: 'LOOK', take: 'TAKE', talk: 'TALK', use: 'USE', exit: 'GO' };

export function drawHotspotOutline(ctx, G, spot) {
  if (!spot) return;
  const [x, y, w, h] = spot.rect;
  ctx.save();
  ctx.strokeStyle = `rgba(255,230,170,${0.45 + Math.sin(G.t * 6) * 0.2})`;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -G.t * 20;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - 4, y - 4, w + 8, h + 8, 12);
  ctx.stroke();
  ctx.restore();
}

const overlap = (a, b) => Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));

function placeLabels(ctx, items, obstacles) {
  const placed = [];
  const markers = items.map((it) => [it.cx - 18, it.cy - 18, 36, 36]);
  for (const [i, it] of items.entries()) {
    ctx.font = 'bold 14px Georgia, serif';
    const w = ctx.measureText(it.label).width + 18;
    const h = 26;
    const tries = [[it.cx - w / 2, it.cy + 14], [it.cx - w / 2, it.cy - 14 - h], [it.cx + 20, it.cy - h / 2], [it.cx - 20 - w, it.cy - h / 2], [it.cx - w / 2, it.cy + 44], [it.cx - w / 2, it.cy - 44 - h]];
    let best = null;
    for (const [tx, ty] of tries) {
      const r = [Math.max(6, Math.min(1274 - w, tx)), Math.max(44, Math.min(632 - h, ty)), w, h];
      const others = [...placed, ...obstacles, ...markers.filter((_, j) => j !== i)];
      const cost = others.reduce((n, o) => n + overlap(r, o), 0);
      if (!best || cost < best.cost) best = { r, cost };
      if (cost === 0) break;
    }
    placed.push(best.r);
    it.at = best.r;
  }
}

export function drawHotspotReveal(ctx, G, room, obstacles = []) {
  const labels = [];
  for (const spot of visibleSpots(room, G.s)) {
    const [x, y, w, h] = spot.rect;
    const [cx, cy] = spot.mark ?? [x + w / 2, Math.max(70, Math.min(600, y + h / 2))];
    const color = VERB_COLORS[spot.verb];
    if (spot === G.hoverSpot) {
      drawHotspotOutline(ctx, G, spot);
      continue;
    }
    labels.push({ cx, cy, color, label: `${VERB_MARK[spot.verb]} · ${spot.name}` });
    ctx.save();
    const r = 9 + Math.sin(G.t * 5 + x) * 2;
    ctx.fillStyle = color;
    ctx.strokeStyle = '#1b1426';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  placeLabels(ctx, labels, obstacles);
  ctx.restore();
  for (const l of labels) pill(ctx, l.at[0], l.at[1], l.label, { size: 14, border: l.color, color: '#fff6e2' });
}
