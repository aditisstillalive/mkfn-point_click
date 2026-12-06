// The Lamp Room at the top of the tower: glass on every side, fog and black sea beyond, and the
// great ringed lens at the centre. Focal point: the lens, which blazes in the pane's colour when lit.

import { wash, glow, stars, water, paintShape, rectPath, finish, rgba } from '../brush.js';
import { drawFog } from './harbour.js';

export const lamproomLight = '#c8d0ff';

export function paintLamproom(ctx, rng) {
  wash(ctx, 0, 0, 1280, 420, [[0, '#0c0e26'], [0.6, '#22285a'], [1, '#4a4a7a']]);
  stars(ctx, rng, { y0: 0, y1: 240, count: 160 });
  water(ctx, rng, { y: 360, h: 120, top: '#3a3e6a', bottom: '#0e1028', glints: ['#8a90c0', '#5a6090'] });
  // Window mullions: the room is a glass drum.
  for (let i = 0; i < 9; i++) {
    const x = 20 + i * 155;
    paintShape(ctx, rng, rectPath(x, 0, 14, 480), '#1a1a26', { edge: '#06060e' });
  }
  paintShape(ctx, rng, rectPath(0, 80, 1280, 10), '#1a1a26', { edge: '#06060e' });
  // Brass rail around the gallery.
  paintShape(ctx, rng, rectPath(0, 470, 1280, 12), '#b8903a', { edge: '#3a2a10' });
  for (let x = 30; x < 1280; x += 80) paintShape(ctx, rng, rectPath(x, 482, 6, 40), '#8a6a2a', { edge: '#3a2a10', edgeWidth: 1 });
  // Floor: iron grating.
  wash(ctx, 0, 500, 1280, 140, [[0, '#2a2a36'], [1, '#14141c']]);
  ctx.strokeStyle = 'rgba(80,80,110,0.5)';
  ctx.lineWidth = 2;
  for (let x = -200; x < 1480; x += 30) {
    ctx.beginPath();
    ctx.moveTo(x, 500);
    ctx.lineTo(x + (x - 640) * 0.4, 640);
    ctx.stroke();
  }
  for (let y = 510; y < 640; y += 18) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // Lens pedestal.
  paintShape(ctx, rng, rectPath(580, 430, 120, 90), '#3a3a4a', { texture: ['#4a4a5e', '#2a2a36'], box: [580, 430, 120, 90], count: 40, edge: '#06060e' });
  // Pane rack.
  paintShape(ctx, rng, rectPath(176, 330, 136, 14), '#8a6a2a', { edge: '#3a2a10' });
  paintShape(ctx, rng, rectPath(176, 466, 136, 14), '#8a6a2a', { edge: '#3a2a10' });
  for (const x of [180, 240, 300]) paintShape(ctx, rng, rectPath(x, 330, 8, 150), '#8a6a2a', { edge: '#3a2a10' });
  // Telescope on a tripod.
  ctx.save();
  ctx.strokeStyle = '#5a4a2a';
  ctx.lineWidth = 5;
  for (const dx of [-40, 0, 40]) {
    ctx.beginPath();
    ctx.moveTo(975, 390);
    ctx.lineTo(975 + dx, 488);
    ctx.stroke();
  }
  ctx.translate(975, 380);
  ctx.rotate(-0.25);
  paintShape(ctx, rng, (c) => c.roundRect(-70, -12, 150, 24, 10), '#c9a040', { edge: '#3a2a10' });
  paintShape(ctx, rng, (c) => c.roundRect(70, -16, 20, 32, 6), '#a8822a', { edge: '#3a2a10' });
  ctx.restore();
  finish(ctx, rng, 1280, 640, 0.5);
}

export function liveLamproom(ctx, s, t) {
  const f = s.flags;
  const lit = s.solved.includes('lamp');
  const paneColor = f.pane === 'green' ? '#7dffb0' : f.pane === 'red' ? '#ff6a5a' : null;
  // Ferry lights out in the fog.
  glow(ctx, 1150, 352, 20, '#ffd27a', 0.7 + Math.sin(t * 2) * 0.2);
  glow(ctx, 1176, 354, 16, '#ffd27a', 0.6 + Math.sin(t * 2 + 1) * 0.2);
  drawFog(ctx, t, 300, 0.2);
  // The great lens: stacked brass rings with prism glass between.
  ctx.save();
  const cx = 640;
  for (let i = 0; i < 9; i++) {
    const y = 120 + i * 36;
    const w = 220 - Math.abs(i - 4) * 14;
    ctx.fillStyle = paneColor ? rgba(paneColor, lit ? 0.75 : 0.28) : 'rgba(170,200,230,0.28)';
    ctx.fillRect(cx - w / 2, y, w, 30);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(cx - w / 2 + 10 + ((t * 30 + i * 20) % (w - 20)), y + 4, 8, 22);
    ctx.fillStyle = '#b8903a';
    ctx.fillRect(cx - w / 2 - 4, y + 28, w + 8, 6);
  }
  ctx.strokeStyle = '#3a2a10';
  ctx.lineWidth = 3;
  ctx.strokeRect(cx - 112, 116, 224, 330);
  // Burner at the core.
  ctx.fillStyle = f.oilFilled ? '#4a6a5a' : '#3a3a4a';
  ctx.fillRect(cx - 22, 280, 44, 60);
  ctx.strokeRect(cx - 22, 280, 44, 60);
  ctx.restore();
  if (lit && paneColor) {
    glow(ctx, cx, 290, 380, paneColor, 0.7);
    glow(ctx, cx, 290, 120, '#ffffff', 0.6);
  } else if (paneColor) glow(ctx, cx, 290, 90, paneColor, 0.25);
  // Red pane in the rack.
  if (!f.gotRed) {
    ctx.save();
    ctx.fillStyle = 'rgba(240,80,70,0.85)';
    ctx.strokeStyle = '#3a1010';
    ctx.lineWidth = 2;
    ctx.fillRect(200, 360, 70, 98);
    ctx.strokeRect(200, 360, 70, 98);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(210, 368, 8, 70);
    ctx.restore();
    glow(ctx, 235, 410, 60, '#ff6a5a', 0.2);
  }
}
