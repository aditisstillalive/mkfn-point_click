// Gouache-and-ink brush kit: the painterly primitives every room painter is built from.
// Shapes are filled flat, then broken up with hundreds of jittered short strokes clipped to the shape,
// lit with soft glows and finished with paper grain, so the scenes read as painted rather than vector.

export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function mix(a, b, t) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function rgba(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Vertical wash of colour stops: [[0,'#123'],[1,'#456']]. */
export function wash(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

/** Soft radial light; additive by default so lamps bloom over whatever is under them. */
export function glow(ctx, x, y, r, color, alpha = 1, mode = 'lighter') {
  ctx.save();
  ctx.globalCompositeOperation = mode;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(color, alpha));
  g.addColorStop(0.35, rgba(color, alpha * 0.45));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

/** Scatter of short directional strokes inside the current clip: the gouache texture. */
export function strokes(ctx, rng, box, opts) {
  const { count = 200, colors, len = [6, 22], width = [1.5, 4], angle = 0, spread = 0.35, alpha = [0.25, 0.6] } = opts;
  const [x, y, w, h] = box;
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const px = x + rng() * w;
    const py = y + rng() * h;
    const a = angle + rng.range(-spread, spread);
    const l = rng.range(len[0], len[1]);
    ctx.strokeStyle = rgba(rng.pick(colors), rng.range(alpha[0], alpha[1]));
    ctx.lineWidth = rng.range(width[0], width[1]);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + Math.cos(a) * l * 0.5 + rng.range(-2, 2), py + Math.sin(a) * l * 0.5 + rng.range(-2, 2), px + Math.cos(a) * l, py + Math.sin(a) * l);
    ctx.stroke();
  }
  ctx.restore();
}

/** Fill a path flat, then paint strokes over it clipped to the same path, plus an edge darkening. */
export function paintShape(ctx, rng, buildPath, base, opts = {}) {
  const { texture = [], box, count = 160, angle = 0, edge = null, len, width, spread, alpha } = opts;
  ctx.save();
  ctx.beginPath();
  buildPath(ctx);
  ctx.fillStyle = base;
  ctx.fill();
  if (edge) {
    ctx.strokeStyle = edge;
    ctx.lineWidth = opts.edgeWidth ?? 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.clip();
  if (texture.length && box) strokes(ctx, rng, box, { count, colors: texture, angle, len, width, spread, alpha });
  if (opts.shadeBottom) {
    const [bx, by, bw, bh] = box;
    wash(ctx, bx, by, bw, bh, [[0, 'rgba(0,0,0,0)'], [1, `rgba(10,8,20,${opts.shadeBottom})`]]);
  }
  ctx.restore();
}

/** Rectangle helper for paintShape. */
export const rectPath = (x, y, w, h) => (ctx) => ctx.rect(x, y, w, h);

/** Polygon helper for paintShape: [[x,y], ...]. */
export const polyPath = (pts) => (ctx) => {
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
};

/** A ridge line of hills or rocks from baseY with jittered peaks, filled down to bottom. */
export function ridge(ctx, rng, { x0 = 0, x1 = 1280, baseY, amp, step = 40, color, bottom = 640, texture, smooth = true }) {
  const pts = [];
  for (let x = x0; x <= x1 + step; x += step) pts.push([x, baseY - rng() * amp]);
  const build = (c) => {
    c.moveTo(x0, bottom);
    c.lineTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      if (smooth) {
        const mx = (pts[i - 1][0] + pts[i][0]) / 2;
        const my = (pts[i - 1][1] + pts[i][1]) / 2;
        c.quadraticCurveTo(pts[i - 1][0], pts[i - 1][1], mx, my);
      } else c.lineTo(pts[i][0], pts[i][1]);
    }
    c.lineTo(x1 + step, bottom);
    c.closePath();
  };
  paintShape(ctx, rng, build, color, { texture: texture ?? [], box: [x0, baseY - amp, x1 - x0, bottom - baseY + amp], count: 220, angle: -0.2 });
  return pts;
}

/** Water: horizontal broken strokes over a wash, with a reflected light column under each lamp. */
export function water(ctx, rng, { y, h, top, bottom, glints = [], lights = [] }) {
  wash(ctx, 0, y, 1280, h, [[0, top], [1, bottom]]);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, y, 1280, h);
  ctx.clip();
  for (let i = 0; i < 900; i++) {
    const py = y + Math.pow(rng(), 0.8) * h;
    const depth = (py - y) / h;
    const px = rng() * 1280;
    const l = 6 + depth * 34 * rng();
    ctx.strokeStyle = rgba(rng.pick(glints), 0.08 + rng() * 0.25 * (1 - depth * 0.5));
    ctx.lineWidth = 1 + depth * 2.5;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + l, py + rng.range(-0.6, 0.6));
    ctx.stroke();
  }
  for (const L of lights) {
    for (let i = 0; i < 70; i++) {
      const py = y + rng() * h * (L.reach ?? 1);
      const spread = 4 + (py - y) * 0.18;
      const px = L.x + rng.range(-spread, spread);
      ctx.strokeStyle = rgba(L.color, rng.range(0.25, 0.75) * (1 - (py - y) / h));
      ctx.lineWidth = rng.range(1.5, 3.5);
      ctx.beginPath();
      ctx.moveTo(px - 8, py);
      ctx.lineTo(px + rng.range(6, 18), py);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Paper grain and a soft vignette laid over a finished room. */
export function finish(ctx, rng, w = 1280, h = 640, vignette = 0.55) {
  ctx.save();
  for (let i = 0; i < 5200; i++) {
    const v = rng() < 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${0.018 + rng() * 0.03})`;
    ctx.fillRect(rng() * w, rng() * h, 1 + rng() * 2, 1 + rng() * 2);
  }
  const g = ctx.createRadialGradient(w / 2, h * 0.45, h * 0.35, w / 2, h * 0.5, w * 0.72);
  g.addColorStop(0, 'rgba(8,6,18,0)');
  g.addColorStop(1, `rgba(8,6,18,${vignette})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

/** Ink outline helper: a slightly wobbly stroked path for hand-drawn edges. */
export function inkLine(ctx, rng, pts, color = '#1a1424', width = 2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0] + rng.range(-0.8, 0.8), pts[0][1] + rng.range(-0.8, 0.8));
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] + rng.range(-0.8, 0.8), pts[i][1] + rng.range(-0.8, 0.8));
  ctx.stroke();
  ctx.restore();
}

/** Planks: a wooden floor or quay of n boards with grain strokes and dark seams. */
export function planks(ctx, rng, { x, y, w, h, n, colors, seam = '#20160f', vertical = false }) {
  for (let i = 0; i < n; i++) {
    const t0 = i / n;
    const t1 = (i + 1) / n;
    const box = vertical ? [x + w * t0, y, w / n, h] : [x, y + h * t0, w, h / n];
    paintShape(ctx, rng, rectPath(...box), colors[i % colors.length], {
      texture: colors.map((c) => mix(c, '#000000', 0.25)).concat(colors.map((c) => mix(c, '#ffe0b0', 0.2))),
      box,
      count: Math.round((box[2] * box[3]) / 120),
      angle: vertical ? Math.PI / 2 : 0,
      spread: 0.05,
      len: [14, 48],
      width: [1, 2.5],
    });
    ctx.fillStyle = seam;
    if (vertical) ctx.fillRect(box[0], y, 2, h);
    else ctx.fillRect(x, box[1], w, 2);
  }
}

/** Stars scattered across a sky band. */
export function stars(ctx, rng, { y0 = 0, y1 = 260, count = 120, color = '#fff6dc' }) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const s = rng() * 1.8 + 0.4;
    ctx.fillStyle = rgba(color, 0.25 + rng() * 0.7 * (1 - i / count));
    ctx.beginPath();
    ctx.arc(rng() * 1280, y0 + Math.pow(rng(), 1.4) * (y1 - y0), s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Long brushed cloud banks: a dark body laid in horizontal sweeps, then lit along the underside
 *  by the low sun, the way a gouache painter lays a dusk sky. */
export function clouds(ctx, rng, { y, count = 8, color, light, width = 1280 }) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let c = 0; c < count; c++) {
    const cx = rng() * width;
    const cy = y + rng.range(-34, 34);
    const span = rng.range(120, 300);
    const layers = rng.int(5, 9);
    for (let i = 0; i < layers; i++) {
      const ly = cy + (i - layers / 2) * 5;
      const half = span * (1 - Math.abs(i - layers / 2) / layers) * rng.range(0.6, 1);
      ctx.strokeStyle = rgba(color, rng.range(0.25, 0.5));
      ctx.lineWidth = rng.range(6, 13);
      ctx.beginPath();
      ctx.moveTo(cx - half, ly + rng.range(-2, 2));
      ctx.bezierCurveTo(cx - half / 3, ly - rng.range(2, 8), cx + half / 3, ly + rng.range(-4, 4), cx + half, ly + rng.range(-2, 2));
      ctx.stroke();
    }
    // Sunlit underside.
    for (let i = 0; i < 4; i++) {
      const ly = cy + layers * 2.5 + i * 2;
      const half = span * rng.range(0.3, 0.7);
      const off = rng.range(-span * 0.3, span * 0.3);
      ctx.strokeStyle = rgba(light, rng.range(0.25, 0.55));
      ctx.lineWidth = rng.range(2, 4);
      ctx.beginPath();
      ctx.moveTo(cx + off - half, ly);
      ctx.quadraticCurveTo(cx + off, ly + rng.range(-2, 3), cx + off + half, ly);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** A few gulls wheeling in the sky: two-stroke wing shapes that flap with time. */
export function gulls(ctx, t, flock) {
  ctx.save();
  ctx.strokeStyle = 'rgba(20,16,36,0.85)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (const [i, g] of flock.entries()) {
    const x = ((g.x + t * g.speed) % 1500) - 110;
    const y = g.y + Math.sin(t * 0.7 + i) * 10;
    const flap = Math.sin(t * g.flap + i * 2) * 5;
    const s = g.size;
    ctx.beginPath();
    ctx.moveTo(x - 12 * s, y - flap * s * 0.6);
    ctx.quadraticCurveTo(x - 5 * s, y - 6 * s - flap * s * 0.3, x, y);
    ctx.quadraticCurveTo(x + 5 * s, y - 6 * s - flap * s * 0.3, x + 12 * s, y - flap * s * 0.6);
    ctx.stroke();
  }
  ctx.restore();
}
