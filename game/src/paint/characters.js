// The cast, drawn live each frame so they can walk, talk and breathe. Each character is built to read
// by silhouette alone: Wren's floppy cone hat and streaming scarf, Tamsin's wide sou'wester and barrel
// coat, Pell's lamp-post height and stoop, the Admiral's huge puffed chest.

const INK = '#1b1426';

function blob(ctx, fill, build, ink = INK, lw = 2.2) {
  ctx.beginPath();
  build(ctx);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = lw;
  ctx.strokeStyle = ink;
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function shadow(ctx, w) {
  ctx.fillStyle = 'rgba(8,6,16,0.38)';
  ctx.beginPath();
  ctx.ellipse(0, 0, w, w * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** Wren, the apprentice mapmaker. Feet at the origin, about 170 px tall at scale 1. */
export function drawWren(ctx, { x, y, scale = 1, face = 1, phase = 0, moving = false, t = 0, talking = false, light = '#ffb45a' }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  shadow(ctx, 34);
  ctx.scale(face, 1);
  const swing = moving ? Math.sin(phase) : 0;
  const bob = moving ? Math.abs(Math.cos(phase)) * 3 : Math.sin(t * 2) * 1.2;
  // Legs: striped stockings and boots.
  for (const side of [-1, 1]) {
    const a = swing * 0.45 * side;
    ctx.save();
    ctx.translate(side * 7, -58);
    ctx.rotate(a);
    blob(ctx, '#2d2a48', (c) => c.rect(-5, 0, 10, 50));
    ctx.fillStyle = '#c8b9e0';
    for (let i = 6; i < 48; i += 10) ctx.fillRect(-5, i, 10, 4);
    blob(ctx, '#4a2a1c', (c) => {
      c.moveTo(-7, 44);
      c.lineTo(10, 44);
      c.quadraticCurveTo(16, 52, 12, 58);
      c.lineTo(-7, 58);
      c.closePath();
    });
    ctx.restore();
  }
  ctx.translate(0, -bob);
  // Satchel strap and bag on the back hip.
  blob(ctx, '#7a4a26', (c) => c.roundRect(-30, -96, 26, 30, 6));
  ctx.fillStyle = '#d9a25c';
  ctx.fillRect(-26, -90, 18, 3);
  // Duffel coat.
  blob(ctx, '#2f4f7a', (c) => {
    c.moveTo(-18, -118);
    c.quadraticCurveTo(-26, -80, -24, -58);
    c.lineTo(24, -58);
    c.quadraticCurveTo(24, -84, 16, -118);
    c.closePath();
  });
  ctx.fillStyle = '#e8d6a8';
  for (const ty of [-104, -92, -80]) ctx.fillRect(2, ty, 9, 3);
  // Arm swinging, mitten at the end.
  ctx.save();
  ctx.translate(4, -112);
  ctx.rotate(moving ? -swing * 0.5 : talking ? -0.5 + Math.sin(t * 6) * 0.15 : 0.08);
  blob(ctx, '#2a456c', (c) => c.roundRect(-6, 0, 12, 40, 6));
  blob(ctx, '#c9452f', (c) => c.arc(0, 42, 7, 0, Math.PI * 2));
  ctx.restore();
  // Head.
  blob(ctx, '#f2c9a0', (c) => c.ellipse(2, -136, 17, 18, 0, 0, Math.PI * 2));
  ctx.fillStyle = '#e48a7a';
  ctx.beginPath();
  ctx.arc(10, -131, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(9, -139, 2.2, 0, Math.PI * 2);
  ctx.fill();
  if (talking && Math.sin(t * 18) > 0) {
    ctx.beginPath();
    ctx.ellipse(12, -128, 3, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Red scarf: knot at the neck and a long tail streaming behind.
  const wave = Math.sin(t * 5 + phase) * 6;
  blob(ctx, '#d23a2c', (c) => {
    c.moveTo(-14, -124);
    c.quadraticCurveTo(0, -114, 16, -122);
    c.lineTo(16, -114);
    c.quadraticCurveTo(0, -106, -14, -114);
    c.closePath();
  });
  blob(ctx, '#d23a2c', (c) => {
    c.moveTo(-12, -120);
    c.bezierCurveTo(-34, -118 + wave * 0.4, -48, -112 - wave, -64, -104 + wave);
    c.lineTo(-62, -94 + wave);
    c.bezierCurveTo(-46, -100 - wave * 0.6, -32, -106, -12, -110);
    c.closePath();
  });
  ctx.fillStyle = '#f6e2b0';
  ctx.fillRect(-60, -103 + wave, 3, 9);
  // Floppy cone hat in mustard wool with a pompom: the silhouette people remember.
  const flop = Math.sin(t * 3 + phase * 0.5) * 3;
  blob(ctx, '#d9a033', (c) => {
    c.moveTo(-16, -146);
    c.quadraticCurveTo(-8, -196, 8, -206);
    c.quadraticCurveTo(26 + flop, -214, 34 + flop, -196);
    c.quadraticCurveTo(20, -194, 18, -176);
    c.quadraticCurveTo(20, -158, 20, -146);
    c.closePath();
  });
  ctx.fillStyle = '#b07a1e';
  ctx.fillRect(-17, -152, 38, 8);
  blob(ctx, '#f4ead2', (c) => c.arc(36 + flop, -194, 7, 0, Math.PI * 2));
  // Rim light from the nearest lamp.
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = light;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(16, -118);
  ctx.quadraticCurveTo(24, -84, 24, -60);
  ctx.stroke();
  ctx.restore();
}

/** Tamsin the ferrywoman: wide sou'wester, barrel-shaped yellow oilskin, pipe. */
export function drawTamsin(ctx, { x, y, scale = 1, face = 1, t = 0, talking = false }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  shadow(ctx, 44);
  ctx.scale(face, 1);
  const breathe = Math.sin(t * 1.6) * 1.5;
  blob(ctx, '#2b2230', (c) => c.rect(-20, -40, 14, 40));
  blob(ctx, '#2b2230', (c) => c.rect(6, -40, 14, 40));
  blob(ctx, '#e2b23a', (c) => {
    c.moveTo(-26, -128);
    c.bezierCurveTo(-50, -100, -46, -50, -32, -34);
    c.lineTo(32, -34);
    c.bezierCurveTo(46, -50, 50, -100, 26, -128);
    c.closePath();
  });
  ctx.strokeStyle = '#9c7414';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -124);
  ctx.lineTo(0, -36);
  ctx.stroke();
  // Arms folded across the belly.
  blob(ctx, '#d4a12e', (c) => c.roundRect(-30, -96 - breathe, 60, 16, 8));
  blob(ctx, '#e8bf96', (c) => c.ellipse(0, -142, 19, 18, 0, 0, Math.PI * 2));
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(9, -146, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(4, -133 + (talking && Math.sin(t * 16) > 0 ? 2 : 0));
  ctx.lineTo(14, -134);
  ctx.stroke();
  // Grey curls under the hat.
  ctx.fillStyle = '#c9c4cc';
  for (const [hx, hy] of [[-18, -146], [-14, -138], [-20, -132]]) {
    ctx.beginPath();
    ctx.arc(hx, hy, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Pipe with a curl of smoke.
  blob(ctx, '#5a3420', (c) => {
    c.moveTo(12, -134);
    c.lineTo(28, -130);
    c.lineTo(28, -122);
    c.lineTo(34, -122);
    c.lineTo(34, -134);
    c.closePath();
  }, INK, 1.5);
  ctx.strokeStyle = 'rgba(220,220,230,0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const sy = -138 - i * 9;
    const sx = 31 + Math.sin(t * 2 + i) * 5 + i * 1.5;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.stroke();
  // Sou'wester: wide brim that flares at the back.
  blob(ctx, '#e8b838', (c) => {
    c.moveTo(-44, -150);
    c.quadraticCurveTo(-30, -160, -16, -160);
    c.quadraticCurveTo(-14, -184, 2, -186);
    c.quadraticCurveTo(18, -184, 18, -160);
    c.quadraticCurveTo(32, -160, 40, -154);
    c.quadraticCurveTo(10, -150, -44, -142);
    c.closePath();
  });
  ctx.restore();
}

/** Pell the chandler: very tall, stooped, long apron, spectacles once Wren returns them. */
export function drawPell(ctx, { x, y, scale = 1, face = 1, t = 0, talking = false, specs = false }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.scale(face, 1);
  const sway = Math.sin(t * 1.2) * 2;
  // Long legs in grey trousers, boots at the floor.
  for (const lx of [-10, 6]) {
    blob(ctx, '#4a4452', (c) => c.rect(lx, -104, 11, 100));
    blob(ctx, '#2a1a14', (c) => c.roundRect(lx - 2, -10, 20, 10, 3));
  }
  blob(ctx, '#3a2c3c', (c) => c.rect(-14, -200, 30, 80));
  blob(ctx, '#d9cdb0', (c) => {
    c.moveTo(-18, -196);
    c.lineTo(20, -196);
    c.lineTo(26, -100);
    c.lineTo(-22, -100);
    c.closePath();
  });
  ctx.strokeStyle = '#a89878';
  ctx.lineWidth = 1.5;
  for (let i = -12; i < 22; i += 9) {
    ctx.beginPath();
    ctx.moveTo(i, -190);
    ctx.lineTo(i + 2, -102);
    ctx.stroke();
  }
  // Long neck stooping forward.
  ctx.save();
  ctx.translate(4, -200);
  ctx.rotate(0.25 + sway * 0.01);
  blob(ctx, '#e9c6a6', (c) => c.rect(-5, -26, 11, 28));
  blob(ctx, '#e9c6a6', (c) => c.ellipse(6, -40, 15, 19, 0, 0, Math.PI * 2));
  blob(ctx, '#e9c6a6', (c) => c.ellipse(22, -38, 7, 5, 0.3, 0, Math.PI * 2), INK, 1.6);
  ctx.fillStyle = '#5b4a5c';
  ctx.beginPath();
  ctx.ellipse(0, -58, 16, 6, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  if (specs) {
    ctx.strokeStyle = '#d6c06a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(8, -43, 6, 0, Math.PI * 2);
    ctx.arc(20, -44, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(9, -43, 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillRect(4, -45, 8, 2);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(8, -28 + (talking && Math.sin(t * 15) > 0 ? 2 : 0));
  ctx.lineTo(18, -30);
  ctx.stroke();
  ctx.restore();
  // Arms resting on the counter.
  blob(ctx, '#3a2c3c', (c) => c.roundRect(10, -186, 12, 70, 6));
  blob(ctx, '#e9c6a6', (c) => c.arc(18, -114, 7, 0, Math.PI * 2));
  ctx.restore();
}

/** The Admiral: a vast, puffed-up gull with a bottle-cap medal. */
export function drawAdmiral(ctx, { x, y, scale = 1, face = -1, t = 0, talking = false }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * face, scale);
  const puff = Math.sin(t * 2.4) * 2;
  blob(ctx, '#e7a33a', (c) => c.rect(-10, -14, 5, 16));
  blob(ctx, '#e7a33a', (c) => c.rect(6, -14, 5, 16));
  blob(ctx, '#f1efe8', (c) => {
    c.moveTo(-40, -40);
    c.bezierCurveTo(-46, -80 - puff, 10, -92 - puff, 26, -62);
    c.bezierCurveTo(34, -38, 18, -10, -6, -12);
    c.bezierCurveTo(-26, -14, -36, -24, -40, -40);
    c.closePath();
  });
  blob(ctx, '#8d93a6', (c) => {
    c.moveTo(-42, -46);
    c.bezierCurveTo(-30, -70, 0, -62, 8, -40);
    c.bezierCurveTo(-8, -30, -30, -28, -58, -30);
    c.closePath();
  });
  blob(ctx, '#f1efe8', (c) => c.ellipse(26, -76, 15, 14, 0, 0, Math.PI * 2));
  const open = talking && Math.sin(t * 14) > 0 ? 4 : 0;
  blob(ctx, '#f0b232', (c) => {
    c.moveTo(38, -80);
    c.lineTo(58, -76);
    c.lineTo(40, -72 + open);
    c.closePath();
  }, INK, 1.6);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(30, -80, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(24, -86);
  ctx.lineTo(36, -84);
  ctx.stroke();
  // Bottle-cap medal on a string.
  ctx.strokeStyle = '#c9452f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(16, -66);
  ctx.lineTo(22, -48);
  ctx.stroke();
  blob(ctx, '#e8c547', (c) => c.arc(22, -44, 6, 0, Math.PI * 2), INK, 1.4);
  ctx.restore();
}
