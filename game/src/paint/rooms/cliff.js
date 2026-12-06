// The Cliff Path: wind-combed grass, Orrin's memorial stone, the Admiral's crag, and the foot of the
// banded lighthouse filling the right of the frame. Focal point: the tower door, lit by the last sun.

import { wash, glow, stars, clouds, gulls, water, paintShape, rectPath, polyPath, finish, strokes } from '../brush.js';
import { drawFog } from './harbour.js';

export const cliffLight = '#ffb878';

export function paintCliff(ctx, rng) {
  wash(ctx, 0, 0, 1280, 360, [[0, '#121436'], [0.5, '#3e3a72'], [0.8, '#b0607a'], [1, '#f0a070']]);
  stars(ctx, rng, { y0: 0, y1: 180, count: 120 });
  clouds(ctx, rng, { y: 120, count: 10, color: '#5a4a7a', light: '#e0a0a0' });
  clouds(ctx, rng, { y: 280, count: 6, color: '#c07070', light: '#ffd0a0' });
  water(ctx, rng, { y: 356, h: 110, top: '#d89070', bottom: '#2a2a52', glints: ['#ffd0a0', '#8a90c0'] });
  // Cliff edge and grass slope.
  paintShape(ctx, rng, polyPath([[0, 420], [200, 402], [420, 430], [680, 420], [900, 440], [1280, 430], [1280, 640], [0, 640]]), '#3a4a3a', {
    texture: ['#4a5e40', '#2a3a2a', '#5a6a46', '#6a7a50'], box: [0, 400, 1280, 240], count: 1500, angle: -1.2, spread: 0.25, len: [8, 26], width: [1.5, 3],
  });
  wash(ctx, 0, 400, 1280, 240, [[0, 'rgba(240,150,110,0.15)'], [1, 'rgba(10,8,20,0.45)']]);
  // The path itself.
  paintShape(ctx, rng, polyPath([[0, 600], [300, 560], [700, 552], [1060, 520], [1100, 530], [760, 600], [300, 640], [0, 640]]), '#8a7a6a', {
    texture: ['#9a8a76', '#6a5a4c', '#b09a80'], box: [0, 510, 1100, 130], count: 260, spread: 0.3,
  });
  // The crag and nest.
  paintShape(ctx, rng, polyPath([[640, 430], [670, 300], [700, 240], [840, 230], [880, 300], [900, 430]]), '#3a3448', {
    texture: ['#4a4258', '#2a2436', '#5a5068'], box: [640, 230, 260, 200], count: 260, angle: 1.3, edge: '#120e1a',
  });
  paintShape(ctx, rng, (c) => c.ellipse(772, 246, 92, 26, 0, 0, Math.PI * 2), '#6a5034', {
    texture: ['#8a6a44', '#4a3420', '#a08050'], box: [680, 220, 190, 60], count: 200, spread: 1.4, len: [10, 30], edge: '#1b1426',
  });
  for (const [bx, by, c] of [[712, 236, '#c9452f'], [830, 240, '#e8e0d0'], [700, 250, '#5aa0c8']]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(bx, by, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Memorial stone.
  paintShape(ctx, rng, (c) => {
    c.moveTo(380, 506);
    c.lineTo(384, 404);
    c.quadraticCurveTo(424, 370, 466, 404);
    c.lineTo(470, 506);
    c.closePath();
  }, '#8a8698', { texture: ['#9a96a8', '#6a6678', '#a8a4b4', '#5a7a5a'], box: [376, 370, 100, 140], count: 150, edge: '#1b1426' });
  ctx.fillStyle = 'rgba(30,26,40,0.75)';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('ORRIN', 425, 430);
  ctx.fillText('VALE', 425, 446);
  ctx.font = '10px Georgia, serif';
  ctx.fillText('he knew', 425, 466);
  ctx.fillText('the way home', 425, 478);
  ctx.textAlign = 'left';
  // Signpost.
  paintShape(ctx, rng, rectPath(236, 390, 10, 150), '#4a3426', { edge: '#1b1426' });
  paintShape(ctx, rng, polyPath([[196, 400], [276, 400], [290, 414], [276, 428], [196, 428]]), '#8a6a44', { edge: '#1b1426' });
  paintShape(ctx, rng, polyPath([[286, 440], [206, 440], [192, 454], [206, 468], [286, 468]]), '#7a5a3a', { edge: '#1b1426' });
  ctx.fillStyle = '#f0e0c0';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('LIGHT →', 206, 419);
  ctx.fillText('← HARBOUR', 206, 459);
  // The lighthouse: white and rust-red bands, climbing out of the frame.
  paintShape(ctx, rng, polyPath([[1040, 520], [1070, -10], [1230, -10], [1262, 520]]), '#e8e0d4', {
    texture: ['#f4ece0', '#c8bcb0', '#d8ccc0'], box: [1040, -10, 222, 530], count: 500, angle: Math.PI / 2, spread: 0.05, edge: '#1b1426', edgeWidth: 3,
  });
  for (const [y0, y1] of [[40, 130], [240, 320]]) {
    paintShape(ctx, rng, polyPath([[1067 - y0 * 0.0, y0], [1236, y0], [1240, y1], [1062, y1]]), '#a8402e', { texture: ['#b84a36', '#8a3222'], box: [1060, y0, 182, y1 - y0], count: 90, angle: Math.PI / 2 });
  }
  wash(ctx, 1040, 0, 222, 520, [[0, 'rgba(20,16,40,0.4)'], [1, 'rgba(20,16,40,0)']]);
  ctx.save();
  const side = ctx.createLinearGradient(1040, 0, 1262, 0);
  side.addColorStop(0, 'rgba(255,170,110,0.25)');
  side.addColorStop(0.5, 'rgba(0,0,0,0)');
  side.addColorStop(1, 'rgba(20,10,40,0.45)');
  ctx.fillStyle = side;
  ctx.beginPath();
  ctx.moveTo(1040, 520);
  ctx.lineTo(1070, -10);
  ctx.lineTo(1230, -10);
  ctx.lineTo(1262, 520);
  ctx.fill();
  ctx.restore();
  // Steps up to the door.
  for (let i = 0; i < 3; i++) paintShape(ctx, rng, rectPath(1060 - i * 8, 500 + i * 10, 140 + i * 16, 12), '#7a7488', { edge: '#1b1426', edgeWidth: 1.5 });
  // Grass tufts in the foreground.
  strokes(ctx, rng, [0, 580, 1280, 60], { count: 260, colors: ['#5a6a40', '#3a4a2a', '#7a8a56'], len: [14, 34], width: [2, 3.5], angle: -1.5, spread: 0.35, alpha: [0.5, 0.9] });
  finish(ctx, rng);
}

export function liveCliff(ctx, s, t) {
  // Door: arched, dark wood, open once the key turns.
  ctx.save();
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1084, 506);
  ctx.lineTo(1084, 370);
  ctx.arc(1128, 370, 44, Math.PI, 0);
  ctx.lineTo(1172, 506);
  ctx.closePath();
  ctx.fillStyle = s.flags.doorOpen ? '#ffcf8a' : '#4a2e22';
  ctx.fill();
  ctx.stroke();
  if (!s.flags.doorOpen) {
    ctx.strokeStyle = '#2a1a14';
    for (let x = 1098; x < 1170; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 340);
      ctx.lineTo(x, 506);
      ctx.stroke();
    }
    ctx.fillStyle = '#d9a73a';
    ctx.beginPath();
    ctx.arc(1156, 440, 6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#4a2e22';
    ctx.beginPath();
    ctx.moveTo(1084, 506);
    ctx.lineTo(1084, 370);
    ctx.lineTo(1100, 360);
    ctx.lineTo(1100, 512);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
  if (s.flags.doorOpen) glow(ctx, 1128, 440, 160, '#ffb060', 0.4);
  if (!s.solved.includes('key')) {
    glow(ctx, 790, 238, 24, '#ffe080', 0.5 + Math.sin(t * 5) * 0.3);
    ctx.fillStyle = '#d9a73a';
    ctx.fillRect(782, 234, 18, 5);
  }
  // Wind in the grass.
  ctx.save();
  ctx.strokeStyle = 'rgba(200,210,160,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const x = ((t * 80 + i * 97) % 1400) - 60;
    const y = 450 + (i * 37) % 170;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 30, y - 6, x + 60, y);
    ctx.stroke();
  }
  ctx.restore();
  gulls(ctx, t, [
    { x: 200, y: 120, speed: 22, flap: 5, size: 1.0 },
    { x: 260, y: 150, speed: 20, flap: 6, size: 0.8 },
    { x: 600, y: 90, speed: 14, flap: 4, size: 0.6 },
  ]);
  drawFog(ctx, t, 340, 0.16);
}
