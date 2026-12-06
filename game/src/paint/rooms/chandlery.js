// Pell's Chandlery: a warm cave of rope, wax and tar. Focal point: the glowing belly of the stove,
// with the cool blue window on the far wall as its counterweight.

import { wash, glow, paintShape, rectPath, polyPath, planks, finish, strokes, mix } from '../brush.js';

export const chandleryLight = '#ffa850';

export function paintChandlery(ctx, rng) {
  wash(ctx, 0, 0, 1280, 480, [[0, '#2a1a1c'], [0.5, '#4a3026'], [1, '#5a3a2a']]);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 1280, 480);
  ctx.clip();
  strokes(ctx, rng, [0, 0, 1280, 480], { count: 1400, colors: ['#6a4430', '#3a2420', '#7a5238'], angle: Math.PI / 2, spread: 0.04, len: [30, 90], width: [2, 5], alpha: [0.15, 0.4] });
  ctx.restore();
  // Ceiling beam with hanging nets and lanterns.
  paintShape(ctx, rng, rectPath(0, 40, 1280, 30), '#2a1a14', { texture: ['#3a2a20', '#1a1210'], box: [0, 40, 1280, 30], count: 120, edge: '#120a08' });
  ctx.strokeStyle = 'rgba(180,150,110,0.5)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.moveTo(60 + i * 12, 70);
    ctx.quadraticCurveTo(120 + i * 6, 120 + (i % 3) * 8, 180 + i * 3, 74);
    ctx.stroke();
  }
  // Open door on the left wall, showing the dusk outside.
  paintShape(ctx, rng, rectPath(40, 250, 112, 290), '#33406a', { texture: ['#4a5a8a', '#2a3050', '#c46a5a'], box: [40, 250, 112, 290], count: 70, edge: '#120a08' });
  wash(ctx, 40, 380, 112, 160, [[0, 'rgba(240,150,90,0)'], [1, 'rgba(240,150,90,0.35)']]);
  paintShape(ctx, rng, polyPath([[152, 250], [200, 262], [200, 530], [152, 540]]), '#5a3424', { edge: '#120a08' });
  // Shelf of jars.
  for (let row = 0; row < 3; row++) {
    const sy = 160 + row * 58;
    paintShape(ctx, rng, rectPath(360, sy, 220, 10), '#3a2418', { edge: '#120a08' });
    for (let j = 0; j < 7; j++) {
      const jx = 368 + j * 30;
      const jh = 30 + rng() * 12;
      const color = rng.pick(['#7aa0b8', '#c9a84a', '#8ab070', '#b86a4a', '#d8cbb0', '#6a5a8a']);
      paintShape(ctx, rng, (c) => c.roundRect(jx, sy - jh, 24, jh, 4), color, { edge: '#120a08', edgeWidth: 1.5 });
      ctx.fillStyle = 'rgba(255,240,210,0.4)';
      ctx.fillRect(jx + 4, sy - jh + 5, 3, jh - 10);
      paintShape(ctx, rng, rectPath(jx + 2, sy - jh - 5, 20, 6), '#4a3020', { edgeWidth: 1 });
    }
  }
  // Window on the back wall: cool dusk and the far lighthouse.
  paintShape(ctx, rng, rectPath(770, 110, 140, 160), '#3a4a7a', { edge: '#120a08' });
  wash(ctx, 774, 114, 132, 152, [[0, '#2a2a5a'], [0.7, '#9a5a6a'], [1, '#e0905a']]);
  ctx.fillStyle = '#1a1630';
  ctx.beginPath();
  ctx.moveTo(774, 266);
  ctx.lineTo(820, 230);
  ctx.lineTo(880, 236);
  ctx.lineTo(906, 266);
  ctx.fill();
  ctx.fillRect(846, 188, 8, 46);
  ctx.fillStyle = '#2a1a14';
  ctx.fillRect(836, 110, 6, 160);
  ctx.fillRect(770, 186, 140, 6);
  ctx.strokeStyle = '#2a1a14';
  ctx.lineWidth = 8;
  ctx.strokeRect(770, 110, 140, 160);
  // Boathook pegs (the hook itself is drawn live until Pell lends it).
  for (const py of [150, 360]) paintShape(ctx, rng, rectPath(256, py, 26, 10), '#2a1a14', { edge: '#120a08' });
  // Coils of rope on the back wall.
  for (const [cx, cy, r] of [[650, 150, 34], [720, 196, 26], [120, 200, 30]]) {
    for (let k = r; k > 6; k -= 5) {
      ctx.strokeStyle = k % 10 ? '#c4a470' : '#9a7a4a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy, k, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // The stove: pot belly, legs, pipe to the ceiling.
  paintShape(ctx, rng, rectPath(1020, 70, 30, 200), '#1a1418', { texture: ['#2a2228', '#100c10'], box: [1020, 70, 30, 200], count: 40, edge: '#0a0608' });
  paintShape(ctx, rng, (c) => c.ellipse(1035, 390, 80, 110, 0, 0, Math.PI * 2), '#1e181e', { texture: ['#2e262e', '#14101a', '#3a2e30'], box: [955, 280, 160, 220], count: 200, edge: '#0a0608', edgeWidth: 3 });
  for (const lx of [985, 1080]) paintShape(ctx, rng, rectPath(lx, 490, 12, 34), '#14101a', { edge: '#0a0608' });
  paintShape(ctx, rng, rectPath(975, 266, 120, 18), '#2a2228', { edge: '#0a0608' });
  // Floor.
  planks(ctx, rng, { x: 0, y: 480, w: 1280, h: 160, n: 8, colors: ['#4a3024', '#553828', '#3e281e'] });
  wash(ctx, 0, 480, 1280, 160, [[0, 'rgba(10,6,8,0.5)'], [0.3, 'rgba(10,6,8,0)'], [1, 'rgba(10,6,8,0.3)']]);
  // Barrels and sacks for density.
  for (const [bx, by] of [[1160, 470], [1210, 500], [70, 560]]) {
    paintShape(ctx, rng, (c) => c.roundRect(bx - 34, by - 70, 68, 90, 14), '#6a4428', { texture: ['#7a5232', '#4a2e1a'], box: [bx - 34, by - 70, 68, 90], count: 50, angle: Math.PI / 2, edge: '#120a08' });
    ctx.fillStyle = '#2a2228';
    ctx.fillRect(bx - 34, by - 52, 68, 6);
    ctx.fillRect(bx - 34, by + 2, 68, 6);
  }
  finish(ctx, rng, 1280, 640, 0.6);
}

export function liveChandlery(ctx, s, t) {
  if (!s.flags.hasHook) {
    ctx.save();
    ctx.translate(270, 260);
    ctx.rotate(-0.06);
    ctx.fillStyle = '#9a6a3a';
    ctx.strokeStyle = '#1b1426';
    ctx.lineWidth = 2;
    ctx.fillRect(-5, -140, 10, 280);
    ctx.strokeRect(-5, -140, 10, 280);
    ctx.fillStyle = '#b8bcc8';
    ctx.beginPath();
    ctx.moveTo(-5, -140);
    ctx.lineTo(-5, -160);
    ctx.quadraticCurveTo(-5, -176, 14, -170);
    ctx.lineTo(16, -160);
    ctx.quadraticCurveTo(6, -164, 5, -152);
    ctx.lineTo(5, -140);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  // Stove grate flicker.
  const f = 0.8 + Math.sin(t * 11) * 0.1 + Math.sin(t * 4.3) * 0.1;
  ctx.save();
  ctx.fillStyle = mix('#ff7a2a', '#ffd27a', f - 0.7);
  ctx.beginPath();
  ctx.roundRect(1000, 380, 70, 40, 8);
  ctx.fill();
  ctx.fillStyle = '#1e181e';
  for (let i = 0; i < 4; i++) ctx.fillRect(1006 + i * 17, 380, 5, 40);
  ctx.restore();
  glow(ctx, 1035, 400, 260 * f, '#ff9a40', 0.45);
  glow(ctx, 640, 120, 160, '#ffcf8a', 0.15);
  drawHangingLantern(ctx, 330, t);
  drawHangingLantern(ctx, 900, t + 1.3);
  drawBosun(ctx, t);
  if (s.flags.pane) glow(ctx, 850, 190, 40, s.flags.pane === 'green' ? '#7dffb0' : '#ff6a5a', 0.8);
}

/** A ship's lantern swinging gently on its chain from the ceiling beam. */
function drawHangingLantern(ctx, x, t) {
  const sway = Math.sin(t * 1.1) * 0.05;
  ctx.save();
  ctx.translate(x, 70);
  ctx.rotate(sway);
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 34);
  ctx.stroke();
  ctx.fillStyle = '#2a2228';
  ctx.beginPath();
  ctx.moveTo(-14, 40);
  ctx.lineTo(0, 30);
  ctx.lineTo(14, 40);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd27a';
  ctx.fillRect(-11, 40, 22, 28);
  ctx.strokeRect(-11, 40, 22, 28);
  ctx.fillStyle = '#2a2228';
  ctx.fillRect(-13, 66, 26, 5);
  ctx.restore();
  glow(ctx, x + sway * 60, 125, 150, '#ffb45a', 0.4 + Math.sin(t * 9) * 0.03);
}

/** Bosun, Pell's cat, curled asleep on the barrel by the door; his tail tip twitches. */
function drawBosun(ctx, t) {
  ctx.save();
  ctx.translate(70, 488);
  ctx.fillStyle = '#d98a3a';
  ctx.strokeStyle = '#1b1426';
  ctx.lineWidth = 2;
  const breathe = Math.sin(t * 1.5) * 1.2;
  ctx.beginPath();
  ctx.ellipse(0, -10, 34, 14 + breathe, 0, Math.PI, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(-34, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-26, -12, 13, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  for (const ex of [-34, -20]) {
    ctx.beginPath();
    ctx.moveTo(ex, -20);
    ctx.lineTo(ex + 3, -30);
    ctx.lineTo(ex + 8, -21);
    ctx.fill();
    ctx.stroke();
  }
  ctx.strokeStyle = '#1b1426';
  ctx.beginPath();
  ctx.moveTo(-32, -12);
  ctx.quadraticCurveTo(-29, -9, -26, -12);
  ctx.moveTo(-24, -12);
  ctx.quadraticCurveTo(-21, -9, -18, -12);
  ctx.stroke();
  ctx.fillStyle = '#a85a1a';
  for (const sx of [-6, 6, 18]) ctx.fillRect(sx, -20 - breathe, 4, 10);
  ctx.strokeStyle = '#d98a3a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(30, -4);
  ctx.quadraticCurveTo(46, 6, 36 + Math.sin(t * 3) * 4, 16);
  ctx.stroke();
  ctx.restore();
}

/** The counter stands in front of Pell, so it is drawn after the characters. */
export function frontChandlery(ctx) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 380, 0, 520);
  g.addColorStop(0, '#7a5034');
  g.addColorStop(1, '#3a2418');
  ctx.fillStyle = g;
  ctx.strokeStyle = '#120a08';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.rect(400, 396, 480, 120);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#8a6040';
  ctx.beginPath();
  ctx.rect(390, 382, 500, 16);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(20,10,8,0.5)';
  for (let x = 440; x < 880; x += 60) {
    ctx.strokeRect(x, 414, 44, 86);
  }
  // Ledger and a brass scale on the counter.
  ctx.fillStyle = '#e8d8b0';
  ctx.fillRect(424, 370, 110, 14);
  ctx.fillStyle = '#5a2a20';
  ctx.fillRect(424, 380, 110, 5);
  ctx.strokeStyle = '#120a08';
  ctx.strokeRect(424, 370, 110, 14);
  ctx.fillStyle = '#c9a040';
  ctx.fillRect(780, 340, 6, 42);
  ctx.fillRect(752, 340, 62, 4);
  ctx.beginPath();
  ctx.arc(756, 352, 12, 0, Math.PI);
  ctx.arc(810, 352, 12, 0, Math.PI);
  ctx.fill();
  ctx.restore();
}
