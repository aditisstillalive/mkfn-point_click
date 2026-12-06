// A cursor that says what answers back: eye, hand, bubble, cog, exit arrow or held item.

import { drawIcon } from '../paint/icons.js';
import { pill, font } from './text.js';

function eye(ctx) {
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.quadraticCurveTo(0, -12, 14, 0);
  ctx.quadraticCurveTo(0, 12, -14, 0);
  ctx.fillStyle = '#fff4dc';
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#2f4f7a';
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();
}

function hand(ctx) {
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.roundRect(-9, -4, 18, 18, 5);
  ctx.fill();
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.roundRect(-9 + i * 4.6, -16 + Math.abs(i - 1.5) * 2, 4.4, 14, 2);
    ctx.fill();
    ctx.stroke();
  }
}

function bubble(ctx) {
  ctx.fillStyle = '#fff4dc';
  ctx.beginPath();
  ctx.ellipse(0, -3, 15, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-6, 6);
  ctx.lineTo(-10, 15);
  ctx.lineTo(1, 7);
  ctx.fill();
  ctx.fillStyle = '#1b1426';
  for (const dx of [-6, 0, 6]) {
    ctx.beginPath();
    ctx.arc(dx, -3, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function cog(ctx) {
  ctx.fillStyle = '#e8c070';
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 ? 9 : 14;
    const a = (i / 16) * Math.PI * 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1b1426';
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();
}

function arrow(ctx, dir = 1) {
  ctx.scale(dir, 1);
  ctx.fillStyle = '#9ff0c0';
  ctx.beginPath();
  ctx.moveTo(-12, -6);
  ctx.lineTo(2, -6);
  ctx.lineTo(2, -14);
  ctx.lineTo(16, 0);
  ctx.lineTo(2, 14);
  ctx.lineTo(2, 6);
  ctx.lineTo(-12, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function pointer(ctx) {
  ctx.fillStyle = '#fff4dc';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 22);
  ctx.lineTo(6, 16);
  ctx.lineTo(11, 26);
  ctx.lineTo(15, 24);
  ctx.lineTo(10, 14);
  ctx.lineTo(18, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

const GLYPHS = { look: eye, take: hand, talk: bubble, use: cog, exit: arrow };

export function drawCursor(ctx, G, mouse) {
  if (!mouse.inside) return;
  const { verb, label, exitDir } = G.cursor;
  ctx.save();
  ctx.translate(mouse.x, mouse.y);
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  if (G.s.held) {
    drawIcon(ctx, G.s.held, 0, 0, 0.75);
  } else if (verb && GLYPHS[verb]) {
    ctx.save();
    const pulse = 1 + Math.sin(G.t * 8) * 0.06;
    ctx.scale(pulse, pulse);
    if (verb === 'exit') arrow(ctx, exitDir);
    else GLYPHS[verb](ctx);
    ctx.restore();
  } else pointer(ctx);
  ctx.restore();
  const box = cursorLabelBox(ctx, G, mouse);
  if (box) pill(ctx, box[0], box[1], label, { size: 16 });
}

export function cursorLabelBox(ctx, G, mouse) {
  const label = G.cursor?.label;
  if (!label || !mouse.inside) return null;
  ctx.save();
  ctx.font = font(16, 'bold');
  const w = ctx.measureText(label).width + 18;
  ctx.restore();
  const x = Math.max(6, Math.min(mouse.x + 22, 1274 - w));
  const y = mouse.y + 18 > 610 ? mouse.y - 50 : mouse.y + 20;
  return [x, y, w, 28];
}
