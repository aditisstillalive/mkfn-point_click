// Hotspot reveal (hold Tab or the Hotspots button): a pulsing marker and a name tag on everything in
// the room Wren can use, plus a soft outline on whatever the mouse is over.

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

export function drawHotspotReveal(ctx, G, room) {
  for (const spot of visibleSpots(room, G.s)) {
    const [x, y, w, h] = spot.rect;
    // `mark` places the marker where it hides nothing important (above a bell, say).
    const [cx, cy] = spot.mark ?? [x + w / 2, Math.max(70, Math.min(600, y + h / 2))];
    const color = VERB_COLORS[spot.verb];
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
    if (spot === G.hoverSpot) {
      drawHotspotOutline(ctx, G, spot);
      continue;
    }
    const label = `${VERB_MARK[spot.verb]} · ${spot.name}`;
    ctx.save();
    ctx.font = 'bold 14px Georgia, serif';
    const lw = ctx.measureText(label).width + 18;
    ctx.restore();
    const lx = Math.max(6, Math.min(1274 - lw, cx - lw / 2));
    pill(ctx, lx, cy + 14, label, { size: 14, border: color, color: '#fff6e2' });
  }
}
