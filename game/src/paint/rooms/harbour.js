// Gullhaven Harbour at dusk. Focal point: the dark lighthouse cut out against the last orange of the
// sky, answered by the warm lantern on Tamsin's boat. Everything else is cool blue so those two pull the eye.

import { wash, glow, stars, clouds, gulls, ridge, water, paintShape, rectPath, polyPath, planks, finish, strokes, rgba, mix } from '../brush.js';

export const harbourLight = '#ffb45a';

export function paintHarbour(ctx, rng) {
  wash(ctx, 0, 0, 1280, 345, [[0, '#141738'], [0.42, '#33316a'], [0.72, '#a2566a'], [0.9, '#e88a58'], [1, '#f6b469']]);
  stars(ctx, rng, { y0: 0, y1: 200, count: 140 });
  // A thin moon high left.
  glow(ctx, 210, 86, 80, '#f8e8c8', 0.35);
  ctx.fillStyle = '#f6ecd6';
  ctx.beginPath();
  ctx.arc(210, 86, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c2c60';
  ctx.beginPath();
  ctx.arc(220, 80, 19, 0, Math.PI * 2);
  ctx.fill();
  clouds(ctx, rng, { y: 150, count: 9, color: '#6a4a7a', light: '#f0a07a' });
  clouds(ctx, rng, { y: 250, count: 7, color: '#c46a6a', light: '#ffd09a' });
  // Far islands, low and violet.
  ridge(ctx, rng, { x0: 0, x1: 640, baseY: 338, amp: 26, step: 60, color: '#5a4470', bottom: 346, texture: ['#6c5282', '#4c3a62'] });
  // The headland and the lighthouse: darkest values against the brightest sky.
  ridge(ctx, rng, { x0: 690, x1: 1120, baseY: 300, amp: 50, step: 46, color: '#2a2440', bottom: 346, texture: ['#382f52', '#1e1a30'] });
  paintShape(ctx, rng, polyPath([[820, 346], [860, 238], [950, 232], [1000, 346]]), '#221d36', { texture: ['#30294a', '#18142a'], box: [820, 230, 180, 120], count: 90 });
  paintShape(ctx, rng, polyPath([[884, 240], [890, 128], [916, 128], [922, 240]]), '#2c2442', { texture: ['#3e3460', '#211b34'], box: [880, 120, 50, 130], count: 60, edge: '#120e1e' });
  ctx.fillStyle = '#3f2f4c';
  for (let y = 150; y < 236; y += 22) ctx.fillRect(887, y, 33, 6);
  paintShape(ctx, rng, rectPath(884, 106, 38, 24), '#1a1828', { edge: '#0e0b16' });
  paintShape(ctx, rng, polyPath([[880, 108], [903, 88], [926, 108]]), '#2a2238', { edge: '#0e0b16' });
  // Sea, with the boat lantern and quay lamp reflected.
  water(ctx, rng, {
    y: 345,
    h: 135,
    top: '#d88a62',
    bottom: '#1f2a4c',
    glints: ['#ffd8a0', '#f0a070', '#6a7ab0', '#9ab0d0'],
    lights: [{ x: 262, color: '#ffc070', reach: 1 }, { x: 1024, color: '#ffc070', reach: 0.8 }],
  });
  paintBoat(ctx, rng);
  paintChandleryFront(ctx, rng);
  paintCliffSteps(ctx, rng);
  // The quay: boards running across, a dark edge beam, pilings.
  planks(ctx, rng, { x: 0, y: 478, w: 1280, h: 162, n: 9, colors: ['#5a4036', '#4e372f', '#634639'] });
  wash(ctx, 0, 478, 1280, 162, [[0, 'rgba(20,14,30,0.35)'], [0.4, 'rgba(20,14,30,0)'], [1, 'rgba(10,8,20,0.35)']]);
  paintShape(ctx, rng, rectPath(0, 466, 1280, 16), '#2a1d1c', { texture: ['#3a2a26', '#1a1214'], box: [0, 466, 1280, 16], count: 120, edge: '#140e12' });
  for (const px of [420, 880]) paintShape(ctx, rng, rectPath(px, 430, 22, 50), '#3a2a26', { texture: ['#4a3630', '#241a1a'], box: [px, 430, 22, 50], count: 30, edge: '#140e12' });
  paintPoolSteps(ctx, rng);
  paintBellPost(ctx, rng);
  paintNoticeBoard(ctx, rng);
  paintLamppost(ctx, rng);
  paintClutter(ctx, rng);
  finish(ctx, rng);
}

function paintBoat(ctx, rng) {
  // Mast and furled sail.
  paintShape(ctx, rng, rectPath(166, 188, 8, 238), '#4a3426', { edge: '#1b1426' });
  paintShape(ctx, rng, polyPath([[174, 210], [250, 380], [176, 384]]), '#c9b28a', { texture: ['#e0cca4', '#a89070'], box: [170, 200, 90, 190], count: 70, angle: 1.2, edge: '#1b1426' });
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(170, 190);
  ctx.lineTo(60, 420);
  ctx.moveTo(174, 190);
  ctx.lineTo(262, 290);
  ctx.stroke();
  // Hull.
  paintShape(ctx, rng, (c) => {
    c.moveTo(40, 408);
    c.lineTo(296, 404);
    c.quadraticCurveTo(286, 452, 250, 470);
    c.lineTo(80, 472);
    c.quadraticCurveTo(50, 450, 40, 408);
    c.closePath();
  }, '#7a3a2e', { texture: ['#94493a', '#5e2a22', '#a65a44'], box: [40, 404, 260, 70], count: 160, edge: '#1b1426', angle: 0.02, spread: 0.08, len: [20, 60] });
  ctx.fillStyle = '#e8d6a8';
  ctx.fillRect(48, 414, 240, 5);
  ctx.fillStyle = '#1b1426';
  ctx.font = 'italic bold 15px Georgia, serif';
  ctx.fillText('Dabchick', 150, 448);
  // Lantern on its pole: second focal light.
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(262, 404);
  ctx.lineTo(262, 284);
  ctx.stroke();
  paintShape(ctx, rng, rectPath(252, 290, 20, 26), '#ffd27a', { edge: '#1b1426' });
  glow(ctx, 262, 302, 120, '#ffb45a', 0.55);
}

function paintChandleryFront(ctx, rng) {
  paintShape(ctx, rng, polyPath([[1052, 250], [1166, 172], [1290, 236], [1290, 480], [1052, 480]]), '#4a5a6e', {
    texture: ['#5a6c82', '#3a485a', '#6a7a8e'], box: [1052, 170, 240, 312], count: 380, angle: Math.PI / 2, spread: 0.05, len: [20, 60], edge: '#1b1426',
  });
  paintShape(ctx, rng, polyPath([[1040, 254], [1166, 164], [1292, 232], [1292, 246], [1166, 180], [1040, 268]]), '#2a2238', { edge: '#1b1426' });
  // Warm door and window.
  paintShape(ctx, rng, rectPath(1116, 374, 88, 106), '#ffbe6a', { texture: ['#ffd89a', '#e8964a'], box: [1116, 374, 88, 106], count: 60, edge: '#1b1426' });
  paintShape(ctx, rng, rectPath(1126, 384, 32, 96), '#6a3a26', { edge: '#1b1426' });
  glow(ctx, 1160, 430, 110, '#ffae5a', 0.45);
  paintShape(ctx, rng, rectPath(1066, 380, 36, 46), '#ffc97a', { edge: '#1b1426' });
  ctx.fillStyle = '#1b1426';
  ctx.fillRect(1083, 380, 2, 46);
  ctx.fillRect(1066, 402, 36, 2);
  // Hanging sign.
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1130, 300);
  ctx.lineTo(1130, 322);
  ctx.moveTo(1200, 300);
  ctx.lineTo(1200, 322);
  ctx.stroke();
  paintShape(ctx, rng, rectPath(1116, 320, 98, 36), '#2f4f3a', { edge: '#1b1426' });
  ctx.fillStyle = '#f0d890';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('PELL', 1165, 336);
  ctx.font = '10px Georgia, serif';
  ctx.fillText('CHANDLER', 1165, 350);
  ctx.textAlign = 'left';
}

function paintCliffSteps(ctx, rng) {
  // Path climbing from the quay up behind the chandlery toward the headland.
  paintShape(ctx, rng, polyPath([[930, 482], [990, 400], [1050, 340], [1060, 352], [1036, 482]]), '#46405a', { texture: ['#5a5270', '#36304a'], box: [930, 340, 130, 144], count: 80 });
  for (let i = 0; i < 6; i++) {
    const y = 470 - i * 14;
    const x = 944 + i * 12;
    paintShape(ctx, rng, rectPath(x, y, 70 - i * 4, 8), '#6a6280', { edge: '#1b1426', edgeWidth: 1.5 });
  }
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(934, 440);
  ctx.lineTo(1006, 360);
  ctx.stroke();
}

function paintPoolSteps(ctx, rng) {
  for (let i = 0; i < 4; i++) paintShape(ctx, rng, rectPath(0, 560 + i * 20, 70 - i * 8, 20), mix('#4a4460', '#1a1626', i / 4), { edge: '#1b1426', edgeWidth: 1.5 });
  paintShape(ctx, rng, polyPath([[14, 546], [56, 546], [56, 538], [70, 552], [56, 566], [56, 558], [14, 558]]), '#e8d6a8', { edge: '#1b1426' });
}

function paintBellPost(ctx, rng) {
  paintShape(ctx, rng, rectPath(534, 372, 12, 140), '#4a3426', { texture: ['#5a4030', '#3a2a20'], box: [534, 372, 12, 140], count: 20, edge: '#1b1426' });
  paintShape(ctx, rng, rectPath(510, 368, 60, 10), '#4a3426', { edge: '#1b1426' });
}

export function drawBell(ctx, t, swing) {
  ctx.save();
  ctx.translate(540, 378);
  ctx.rotate(Math.sin(t * 9) * swing);
  ctx.beginPath();
  ctx.moveTo(-18, 46);
  ctx.quadraticCurveTo(-18, 8, 0, 6);
  ctx.quadraticCurveTo(18, 8, 18, 46);
  ctx.closePath();
  ctx.fillStyle = '#d0a040';
  ctx.fill();
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,240,190,0.6)';
  ctx.fillRect(-10, 16, 4, 24);
  ctx.restore();
}

function paintNoticeBoard(ctx, rng) {
  for (const px of [744, 842]) paintShape(ctx, rng, rectPath(px, 400, 8, 100), '#3a2a20', { edge: '#1b1426' });
  paintShape(ctx, rng, rectPath(732, 376, 128, 86), '#6a4a34', { texture: ['#7a5a40', '#5a3a28'], box: [732, 376, 128, 86], count: 60, edge: '#1b1426' });
  const papers = [[742, 384, 44, 56, '#efe2bd'], [792, 388, 56, 34, '#e8d0a0'], [796, 426, 40, 30, '#f2e8d0']];
  for (const [x, y, w, h, c] of papers) {
    paintShape(ctx, rng, rectPath(x, y, w, h), c, { edge: '#1b1426', edgeWidth: 1 });
    ctx.fillStyle = 'rgba(30,20,40,0.6)';
    for (let ly = y + 8; ly < y + h - 4; ly += 7) ctx.fillRect(x + 5, ly, w - 10 - rng() * 12, 2);
  }
  ctx.fillStyle = '#2f8a5a';
  ctx.beginPath();
  ctx.arc(764, 396, 5, 0, Math.PI * 2);
  ctx.fill();
}

function paintLamppost(ctx, rng) {
  paintShape(ctx, rng, rectPath(1020, 318, 8, 196), '#1e1a28', { edge: '#0e0b16' });
  paintShape(ctx, rng, polyPath([[1008, 306], [1040, 306], [1036, 336], [1012, 336]]), '#ffd27a', { edge: '#1b1426' });
  paintShape(ctx, rng, polyPath([[1004, 306], [1024, 290], [1044, 306]]), '#1e1a28', { edge: '#0e0b16' });
}

function paintClutter(ctx, rng) {
  // Crates, a rope coil and a lobster pot so the quay feels worked, not empty.
  const crate = (x, y, w, h) => {
    paintShape(ctx, rng, rectPath(x, y, w, h), '#7a5636', { texture: ['#8a6644', '#5a3e26'], box: [x, y, w, h], count: 40, edge: '#1b1426' });
    ctx.strokeStyle = '#3a2618';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y + h);
    ctx.moveTo(x + w, y);
    ctx.lineTo(x, y + h);
    ctx.stroke();
  };
  crate(862, 470, 56, 44);
  crate(892, 438, 44, 34);
  crate(1220, 500, 60, 50);
  ctx.save();
  ctx.translate(470, 520);
  for (let r = 22; r > 4; r -= 4) {
    ctx.strokeStyle = r % 8 ? '#b89a6a' : '#8a7048';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.3, r * 0.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  // Lobster pot.
  ctx.strokeStyle = '#2a1d1c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(700, 476, 26, Math.PI, 0);
  ctx.moveTo(674, 476);
  ctx.lineTo(726, 476);
  for (let i = -18; i <= 18; i += 9) {
    ctx.moveTo(700 + i, 476);
    ctx.lineTo(700 + i * 0.6, 452);
  }
  ctx.stroke();
  strokes(ctx, rng, [0, 600, 1280, 40], { count: 60, colors: ['#2a1d1c'], len: [10, 30], width: [1, 2], alpha: [0.2, 0.4] });
}

/** Animated and state-dependent layer: bell, basket of herring, flickering lamps, drifting fog. */
export function liveHarbour(ctx, s, t, fx) {
  drawBell(ctx, t, fx.bellSwing);
  // Herring basket.
  ctx.save();
  ctx.fillStyle = '#9a7040';
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(604, 514);
  ctx.lineTo(700, 514);
  ctx.lineTo(690, 560);
  ctx.lineTo(614, 560);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#6a4a28';
  for (let y = 522; y < 560; y += 8) {
    ctx.beginPath();
    ctx.moveTo(608, y);
    ctx.lineTo(696, y);
    ctx.stroke();
  }
  if (!s.flags.basketEmpty) {
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i === 1 ? '#b8c8d8' : '#8fa2b6';
      ctx.beginPath();
      ctx.ellipse(630 + i * 22, 510 - (i === 1 ? 5 : 0), 18, 7, -0.2 + i * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1b1426';
      ctx.stroke();
    }
  }
  ctx.restore();
  const flick = 0.85 + Math.sin(t * 13) * 0.05 + Math.sin(t * 7.3) * 0.05;
  glow(ctx, 1024, 320, 150 * flick, '#ffb45a', 0.4);
  glow(ctx, 262, 302, 90 * flick, '#ffb45a', 0.25);
  if (s.flags.pane) glow(ctx, 903, 118, 180, s.flags.pane === 'green' ? '#7dffb0' : '#ff6a5a', 0.6);
  gulls(ctx, t, HARBOUR_GULLS);
  drawStringLights(ctx, t);
  drawFog(ctx, t, 300, 0.22);
}

const HARBOUR_GULLS = [
  { x: 300, y: 150, speed: 18, flap: 5, size: 1.1 },
  { x: 380, y: 176, speed: 16, flap: 6, size: 0.8 },
  { x: 900, y: 60, speed: 12, flap: 4, size: 0.7 },
];

/** Festival lights strung from the boat's mast to the bell post: warm points over the quay. */
function drawStringLights(ctx, t) {
  const a = [172, 196];
  const b = [540, 370];
  ctx.save();
  ctx.strokeStyle = 'rgba(20,14,24,0.9)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.quadraticCurveTo((a[0] + b[0]) / 2, b[1] + 40, b[0], b[1]);
  ctx.stroke();
  const colors = ['#ffd27a', '#ff9a6a', '#9ff0c0', '#ffe9b8'];
  for (let i = 1; i < 12; i++) {
    const k = i / 12;
    const x = (1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * ((a[0] + b[0]) / 2) + k * k * b[0];
    const y = (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * (b[1] + 40) + k * k * b[1];
    const on = 0.7 + Math.sin(t * 2 + i * 1.7) * 0.3;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.arc(x, y + 5, 4, 0, Math.PI * 2);
    ctx.fill();
    glow(ctx, x, y + 5, 22, colors[i % colors.length], 0.45 * on);
  }
  ctx.restore();
}

export function drawFog(ctx, t, y, alpha) {
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const x = ((t * (12 + i * 3) + i * 260) % 1700) - 220;
    const g = ctx.createRadialGradient(x, y + i * 14, 0, x, y + i * 14, 220);
    g.addColorStop(0, rgba('#c8c0e0', alpha));
    g.addColorStop(1, rgba('#c8c0e0', 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - 220, y + i * 14 - 80, 440, 160);
  }
  ctx.restore();
}
