// Inventory icons, painted at any size around a centre point.

const INK = '#1b1426';

function shape(ctx, fill, build, lw = 2) {
  ctx.beginPath();
  build(ctx);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = lw;
  ctx.lineJoin = 'round';
  ctx.stroke();
}

const ICONS = {
  boathook(ctx) {
    ctx.rotate(-0.7);
    shape(ctx, '#9a6a3a', (c) => c.rect(-3, -26, 6, 52));
    shape(ctx, '#b8bcc8', (c) => {
      c.moveTo(-3, -26);
      c.lineTo(-3, -34);
      c.quadraticCurveTo(-3, -42, 6, -40);
      c.lineTo(8, -34);
      c.quadraticCurveTo(3, -36, 3, -30);
      c.lineTo(3, -26);
      c.closePath();
    });
  },
  spectacles(ctx) {
    ctx.strokeStyle = '#d6c06a';
    ctx.lineWidth = 4;
    ctx.fillStyle = 'rgba(190,230,255,0.5)';
    for (const sx of [-13, 13]) {
      ctx.beginPath();
      ctx.arc(sx, 2, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-3, 0);
    ctx.quadraticCurveTo(0, -5, 3, 0);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-18, -4, 4, 3);
    ctx.fillRect(8, -4, 4, 3);
  },
  oil(ctx) {
    shape(ctx, '#3f7a5a', (c) => {
      c.moveTo(-14, -6);
      c.lineTo(-14, 22);
      c.quadraticCurveTo(0, 28, 14, 22);
      c.lineTo(14, -6);
      c.quadraticCurveTo(0, -14, -14, -6);
    });
    shape(ctx, '#c9b27a', (c) => c.rect(-5, -22, 10, 12));
    shape(ctx, '#e8d9a8', (c) => c.rect(-10, 2, 20, 12), 1.5);
    ctx.fillStyle = INK;
    ctx.font = 'bold 9px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('OIL', 0, 12);
  },
  greenpane(ctx) {
    shape(ctx, 'rgba(90,230,150,0.85)', (c) => c.roundRect(-20, -20, 40, 40, 9));
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillRect(-13, -14, 6, 20);
    ctx.fillRect(-4, -14, 3, 10);
  },
  redpane(ctx) {
    shape(ctx, 'rgba(240,80,70,0.9)', (c) => c.rect(-20, -20, 40, 40));
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillRect(-13, -14, 6, 20);
  },
  herring(ctx) {
    ctx.rotate(-0.25);
    shape(ctx, '#9fb2c4', (c) => {
      c.moveTo(-26, 0);
      c.quadraticCurveTo(-4, -16, 20, -2);
      c.lineTo(30, -12);
      c.lineTo(28, 10);
      c.lineTo(20, 2);
      c.quadraticCurveTo(-4, 14, -26, 0);
    });
    ctx.fillStyle = '#e2ecf2';
    ctx.fillRect(-18, 0, 30, 3);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-17, -3, 2.4, 0, Math.PI * 2);
    ctx.fill();
  },
  key(ctx) {
    ctx.rotate(-0.6);
    shape(ctx, '#d9a73a', (c) => {
      c.arc(-16, 0, 11, 0, Math.PI * 2);
    });
    ctx.fillStyle = '#5a3c10';
    ctx.beginPath();
    ctx.arc(-16, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    shape(ctx, '#d9a73a', (c) => {
      c.rect(-6, -3, 34, 6);
      c.rect(18, 3, 4, 8);
      c.rect(24, 3, 4, 6);
    });
  },
  dampmatches(ctx) {
    ICONS.matchbox(ctx, '#6f7c86', '#8a6a4a');
    ctx.fillStyle = 'rgba(140,190,230,0.9)';
    for (const [dx, dy] of [[14, 14], [-16, 18], [20, -16]]) {
      ctx.beginPath();
      ctx.moveTo(dx, dy - 6);
      ctx.quadraticCurveTo(dx + 5, dy + 2, dx, dy + 4);
      ctx.quadraticCurveTo(dx - 5, dy + 2, dx, dy - 6);
      ctx.fill();
    }
  },
  matches(ctx) {
    ICONS.matchbox(ctx, '#c9452f', '#e8d6a8');
    ctx.fillStyle = 'rgba(255,190,90,0.8)';
    ctx.beginPath();
    ctx.arc(14, -20, 5, 0, Math.PI * 2);
    ctx.fill();
  },
  matchbox(ctx, box, tray) {
    shape(ctx, tray, (c) => c.rect(-20, -6, 40, 20));
    shape(ctx, box, (c) => c.rect(-22, -14, 34, 26));
    ctx.fillStyle = '#d23a2c';
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = '#e8c88a';
      ctx.fillRect(10 + i * 3, -24 + i, 2, 14);
      ctx.fillStyle = '#b02a1c';
      ctx.fillRect(9 + i * 3, -26 + i, 4, 4);
    }
  },
  chart(ctx) {
    shape(ctx, '#efe2bd', (c) => {
      c.moveTo(-24, -18);
      c.lineTo(22, -22);
      c.lineTo(24, 18);
      c.lineTo(-22, 22);
      c.closePath();
    });
    ctx.strokeStyle = '#3d6a8a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-16, 10);
    ctx.bezierCurveTo(-6, -14, 6, 16, 16, -10);
    ctx.stroke();
    ctx.fillStyle = '#c9452f';
    ctx.beginPath();
    ctx.arc(8, 4, 3, 0, Math.PI * 2);
    ctx.fill();
  },
};

export function drawIcon(ctx, id, cx, cy, size = 1) {
  const fn = ICONS[id];
  if (!fn) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size, size);
  fn(ctx);
  ctx.restore();
}
