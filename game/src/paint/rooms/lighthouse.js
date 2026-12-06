// The lighthouse ground floor: a round stone room, a shaft of moonlight through the one window,
// the spiral stair climbing away to the right. Focal point: the moonlit keeper's desk and log.

import { wash, glow, paintShape, rectPath, polyPath, finish, strokes } from '../brush.js';

export const lighthouseLight = '#a8c0ff';

export function paintLighthouse(ctx, rng) {
  wash(ctx, 0, 0, 1280, 540, [[0, '#14162a'], [0.6, '#2a2c44'], [1, '#3a3850']]);
  // Curved stone courses.
  ctx.save();
  for (let row = 0; row < 15; row++) {
    const y = 20 + row * 36;
    const bend = (x) => y + Math.pow((x - 640) / 640, 2) * 30;
    let x = -40 + (row % 2) * 40;
    while (x < 1300) {
      const w = 70 + rng() * 40;
      const c = rng.pick(['#3a3c56', '#44465e', '#33354c', '#4a4a62']);
      ctx.fillStyle = c;
      ctx.strokeStyle = '#16182a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, bend(x));
      ctx.lineTo(x + w, bend(x + w));
      ctx.lineTo(x + w, bend(x + w) + 32);
      ctx.lineTo(x, bend(x) + 32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      x += w + 2;
    }
  }
  ctx.restore();
  strokes(ctx, rng, [0, 0, 1280, 540], { count: 900, colors: ['#5a5a76', '#22243a', '#4a5a5a'], len: [6, 18], width: [1.5, 3.5], spread: 1.5, alpha: [0.15, 0.35] });
  // Window with moonlight.
  paintShape(ctx, rng, (c) => c.roundRect(540, 90, 90, 130, 40), '#1a2450', { edge: '#0a0a16', edgeWidth: 6 });
  ctx.fillStyle = '#e8ecff';
  ctx.beginPath();
  ctx.arc(600, 130, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const shaft = ctx.createLinearGradient(585, 150, 520, 520);
  shaft.addColorStop(0, 'rgba(150,170,255,0.35)');
  shaft.addColorStop(1, 'rgba(150,170,255,0)');
  ctx.fillStyle = shaft;
  ctx.beginPath();
  ctx.moveTo(545, 200);
  ctx.lineTo(630, 200);
  ctx.lineTo(640, 540);
  ctx.lineTo(380, 540);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Open door to the cliff, night outside.
  paintShape(ctx, rng, (c) => {
    c.moveTo(40, 540);
    c.lineTo(40, 340);
    c.arc(95, 340, 55, Math.PI, 0);
    c.lineTo(150, 540);
    c.closePath();
  }, '#26305a', { texture: ['#3a4478', '#1a2040', '#8a5a6a'], box: [40, 285, 110, 255], count: 60, edge: '#0a0a16', edgeWidth: 5 });
  // Spiral stair: wedge steps rising to the right and out of frame.
  for (let i = 0; i < 12; i++) {
    const x = 980 + Math.sin(i * 0.5) * 60 + i * 10;
    const y = 520 - i * 38;
    paintShape(ctx, rng, polyPath([[x - 70, y], [x + 90, y - 8], [x + 96, y + 8], [x - 66, y + 18]]), '#5a5670', { texture: ['#6a6680', '#46425a'], box: [x - 70, y - 8, 170, 26], count: 20, edge: '#0e0e1a' });
  }
  paintShape(ctx, rng, rectPath(1120, 0, 22, 540), '#2a2a3c', { edge: '#0e0e1a' });
  ctx.strokeStyle = '#8a7048';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(920, 480);
  ctx.bezierCurveTo(1000, 380, 1100, 300, 1160, 60);
  ctx.stroke();
  // Oil drum.
  paintShape(ctx, rng, (c) => c.roundRect(194, 392, 104, 150, 10), '#3a5a4a', { texture: ['#4a6a5a', '#2a4a3a', '#8a5a3a'], box: [194, 392, 104, 150], count: 90, angle: Math.PI / 2, edge: '#0e0e1a' });
  ctx.fillStyle = '#22382e';
  ctx.fillRect(194, 420, 104, 8);
  ctx.fillRect(194, 500, 104, 8);
  ctx.fillStyle = '#e8d8a8';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('LAMP OIL', 212, 466);
  // Desk and log.
  paintShape(ctx, rng, rectPath(410, 440, 200, 16), '#6a4430', { edge: '#0e0e1a' });
  for (const lx of [420, 590]) paintShape(ctx, rng, rectPath(lx, 456, 12, 84), '#4a2e20', { edge: '#0e0e1a' });
  paintShape(ctx, rng, polyPath([[440, 438], [500, 420], [560, 438], [500, 446]]), '#efe2bd', { edge: '#2a1a14' });
  ctx.strokeStyle = 'rgba(40,30,40,0.6)';
  ctx.lineWidth = 1;
  for (let k = 0; k < 4; k++) {
    ctx.beginPath();
    ctx.moveTo(452 + k * 4, 434 - k * 3);
    ctx.lineTo(492, 426 - k * 1);
    ctx.stroke();
  }
  ctx.fillStyle = '#2a1a14';
  ctx.fillRect(576, 420, 4, 20);
  // Shelf for the matchbox.
  paintShape(ctx, rng, rectPath(620, 336, 130, 10), '#5a3a28', { edge: '#0e0e1a' });
  for (const [bx, w, c] of [[628, 10, '#8a3a2a'], [700, 14, '#3a5a8a'], [718, 10, '#6a7a3a']]) paintShape(ctx, rng, rectPath(bx, 300, w, 36), c, { edge: '#0e0e1a', edgeWidth: 1.5 });
  // Coat hook and Hobb's oilskin.
  ctx.fillStyle = '#c9a040';
  ctx.fillRect(796, 196, 14, 8);
  paintShape(ctx, rng, polyPath([[800, 200], [770, 230], [760, 400], [850, 404], [840, 230]]), '#d4a12e', { texture: ['#e2b23a', '#a87a1a'], box: [760, 200, 90, 210], count: 80, angle: Math.PI / 2, edge: '#1b1426' });
  // Flagstone floor.
  wash(ctx, 0, 540, 1280, 100, [[0, '#3a3a4e'], [1, '#22222e']]);
  for (let row = 0; row < 4; row++) {
    const y = 540 + row * 26;
    for (let x = -20 + (row % 2) * 50; x < 1300; x += 100) {
      ctx.strokeStyle = 'rgba(10,10,20,0.6)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, 100, 26);
    }
  }
  strokes(ctx, rng, [0, 540, 1280, 100], { count: 300, colors: ['#4a4a5e', '#1a1a26'], len: [10, 30], width: [2, 4], alpha: [0.2, 0.4] });
  finish(ctx, rng, 1280, 640, 0.65);
}

export function liveLighthouse(ctx, s, t) {
  if (!s.flags.gotMatches) {
    ctx.save();
    ctx.fillStyle = '#6f7c86';
    ctx.strokeStyle = '#0e0e1a';
    ctx.lineWidth = 2;
    ctx.fillRect(650, 316, 44, 20);
    ctx.strokeRect(650, 316, 44, 20);
    ctx.fillStyle = '#c9452f';
    ctx.fillRect(656, 320, 12, 12);
    ctx.restore();
  }
  glow(ctx, 500, 430, 120, '#8aa0ff', 0.2 + Math.sin(t * 0.8) * 0.05);
  // Dust motes in the moon shaft.
  ctx.save();
  ctx.fillStyle = 'rgba(220,230,255,0.5)';
  for (let i = 0; i < 24; i++) {
    const x = 520 + ((i * 53 + t * 8) % 120);
    const y = 220 + ((i * 97 + t * 14) % 300);
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();
}
