// Title screen over the painted harbour: the name, the premise in one line, New night / Continue.

import { caption, font } from './text.js';
import { drawWren } from '../paint/characters.js';

export function titleButtons(hasSave) {
  const list = [{ id: 'new', label: hasSave ? 'Start a new night' : 'Begin', y: 470 }];
  if (hasSave) list.unshift({ id: 'continue', label: 'Continue', y: 410 });
  return list;
}

export function drawTitle(ctx, G, bg, mouse, hasSave) {
  ctx.drawImage(bg, 0, 0);
  ctx.fillStyle = 'rgba(8,6,20,0.45)';
  ctx.fillRect(0, 0, 1280, 800);
  drawWren(ctx, { x: 360, y: 610, scale: 1.3, face: 1, t: G.t });
  caption(ctx, 'Lamplight at Gullhaven', 640, 120, { size: 64, align: 'center', weight: 'bold', color: '#ffe2a8', outline: 8 });
  caption(ctx, 'The lighthouse is dark, and the fog-ferry is bringing your mother home tonight.', 640, 168, { size: 22, align: 'center' });
  for (const b of titleButtons(hasSave)) {
    const hover = mouse.inside && Math.abs(mouse.x - 640) < 160 && mouse.y > b.y - 30 && mouse.y < b.y + 18;
    ctx.save();
    ctx.fillStyle = hover ? 'rgba(255,200,110,0.4)' : 'rgba(14,10,28,0.8)';
    ctx.strokeStyle = '#ffd27a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(480, b.y - 32, 320, 50, 25);
    ctx.fill();
    ctx.stroke();
    ctx.font = font(24, 'bold');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff0cc';
    ctx.fillText(b.label, 640, b.y);
    ctx.restore();
  }
  caption(ctx, 'Left-click: walk, talk, take, use   ·   Right-click: look   ·   Tab: hotspots   ·   J: journal', 640, 760, { size: 17, align: 'center', color: '#d8c8e8' });
}
