// The Tide Pools under the harbour wall: wet black rock, mirror pools holding the dusk sky, and the
// bleached ribs of Orrin's wreck. Focal point: the deep pool and its glint.

import { wash, glow, stars, clouds, ridge, water, paintShape, polyPath, finish, strokes, rgba } from '../brush.js';

export const tidepoolsLight = '#ffc890';

export function paintTidepools(ctx, rng) {
  wash(ctx, 0, 0, 1280, 300, [[0, '#1a1c40'], [0.55, '#5a4a7a'], [0.85, '#d88a6a'], [1, '#f0b07a']]);
  stars(ctx, rng, { y0: 0, y1: 140, count: 80 });
  clouds(ctx, rng, { y: 190, count: 8, color: '#a06a7a', light: '#ffc09a' });
  water(ctx, rng, { y: 296, h: 120, top: '#e09a72', bottom: '#2a3058', glints: ['#ffd8a0', '#a0a8d0', '#6a7ab0'] });
  // Cliff on the left with carved steps.
  ridge(ctx, rng, { x0: -40, x1: 260, baseY: 160, amp: 80, step: 50, color: '#2a2438', bottom: 640, texture: ['#3a3250', '#1e1a2a', '#4a3e5a'], smooth: false });
  for (let i = 0; i < 9; i++) {
    const y = 520 - i * 26;
    const x = 40 + i * 10;
    paintShape(ctx, rng, polyPath([[x, y], [x + 120 - i * 6, y], [x + 116 - i * 6, y + 12], [x + 4, y + 12]]), '#5a5070', { edge: '#120e1a', edgeWidth: 1.5 });
  }
  // The wreck: ribs of the Bittern against the sky.
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const x = 980 + i * 34;
    const top = 268 + Math.abs(i - 3) * 16;
    ctx.strokeStyle = '#2a1e1c';
    ctx.lineWidth = 12 - Math.abs(i - 3);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, 430);
    ctx.quadraticCurveTo(x - 30 + i * 6, 360, x - 16 + i * 4, top);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(240,180,140,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.strokeStyle = '#2a1e1c';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(950, 432);
  ctx.lineTo(1230, 420);
  ctx.stroke();
  ctx.restore();
  // Rock shelf.
  ridge(ctx, rng, { x0: 0, x1: 1280, baseY: 430, amp: 40, step: 70, color: '#2e2a3e', bottom: 640, texture: ['#3e3852', '#22202e', '#4a425e', '#1a1824'], smooth: true });
  strokes(ctx, rng, [0, 420, 1280, 220], { count: 700, colors: ['#4a4460', '#1a1826', '#5a4e6a', '#2a5a4a'], len: [8, 26], width: [2, 5], angle: 0.1, spread: 0.6, alpha: [0.2, 0.5] });
  // Pools: mirrors of the sky.
  const pools = [[635, 552, 118, 30], [260, 500, 70, 16], [820, 480, 90, 18], [1100, 590, 110, 22], [420, 620, 60, 12]];
  for (const [px, py, rx, ry] of pools) {
    paintShape(ctx, rng, (c) => c.ellipse(px, py, rx + 6, ry + 5, 0, 0, Math.PI * 2), '#1a1626', {});
    paintShape(ctx, rng, (c) => c.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2), '#c88a7a', {
      texture: ['#f0b07a', '#7a6a9a', '#4a4a7a', '#ffd8a0'], box: [px - rx, py - ry, rx * 2, ry * 2], count: Math.round(rx * 1.6), spread: 0.05, len: [10, 30], edge: '#120e1a',
    });
  }
  // Seaweed, barnacles and anemones.
  for (let i = 0; i < 90; i++) {
    const x = rng() * 1280;
    const y = 440 + rng() * 200;
    ctx.fillStyle = rng.pick(['#3a6a4a', '#5a8a4a', '#c45a6a', '#d8d0c0']);
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.arc(x, y, rng.range(1.5, 4), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Pebble bed where the green glass lies.
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = rng.pick(['#8a8298', '#6a6278', '#a89ab0', '#5a5268']);
    ctx.beginPath();
    ctx.ellipse(930 + rng() * 100, 560 + rng() * 40, rng.range(4, 9), rng.range(3, 6), rng() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  finish(ctx, rng);
}

export function liveTidepools(ctx, s, t) {
  if (!s.flags.gotSpecs) {
    const a = 0.5 + Math.sin(t * 4) * 0.4;
    glow(ctx, 640, 556, 34, '#fff4c0', a);
    ctx.save();
    ctx.strokeStyle = rgba('#e8d080', 0.8);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(630, 556, 6, 0, Math.PI * 2);
    ctx.arc(648, 556, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  if (!s.flags.gotGlass) {
    ctx.save();
    ctx.fillStyle = 'rgba(90,230,150,0.85)';
    ctx.strokeStyle = '#123a22';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(958, 566, 34, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    glow(ctx, 975, 577, 40, '#7dffb0', 0.35 + Math.sin(t * 3) * 0.15);
  }
  // Crab, scuttling on the spot.
  ctx.save();
  ctx.translate(335 + Math.sin(t * 1.3) * 10, 608);
  ctx.fillStyle = '#c4523a';
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 2;
  for (const side of [-1, 1]) {
    for (let l = 0; l < 3; l++) {
      ctx.beginPath();
      ctx.moveTo(side * 10, 0);
      ctx.lineTo(side * (20 + l * 3), 6 + l * 2 + Math.sin(t * 12 + l) * 2);
      ctx.stroke();
    }
  }
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-18, -12, 7, 0, Math.PI * 2);
  ctx.arc(18, -12, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Waves at the shelf edge.
  ctx.save();
  ctx.strokeStyle = 'rgba(230,220,255,0.35)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const x = ((t * 30 + i * 230) % 1400) - 60;
    ctx.beginPath();
    ctx.moveTo(x, 420 + Math.sin(t + i) * 3);
    ctx.quadraticCurveTo(x + 40, 412, x + 90, 420 + Math.sin(t + i) * 3);
    ctx.stroke();
  }
  ctx.restore();
}
