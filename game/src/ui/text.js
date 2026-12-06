// Type and text helpers shared by every panel: fonts, word wrap, outlined captions, parchment cards.

export const SERIF = 'Georgia, "DejaVu Serif", "Times New Roman", serif';
export const font = (size, weight = '') => `${weight} ${size}px ${SERIF}`.trim();

export function wrap(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/** Text with a dark outline so it reads over any part of a painting. */
export function caption(ctx, text, x, y, { size = 20, color = '#fff4dc', align = 'left', weight = '', outline = 5 } = {}) {
  ctx.save();
  ctx.font = font(size, weight);
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(14,10,24,0.92)';
  ctx.lineWidth = outline;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

/** Parchment card with an inked border, used by the journal, memory notes and ending cards. */
export function card(ctx, x, y, w, h, { fill = '#efe2bd', edge = '#3a2a20', radius = 10, shadow = true } = {}) {
  ctx.save();
  if (shadow) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.roundRect(x + 5, y + 7, w, h, radius);
    ctx.fill();
  }
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, fill);
  g.addColorStop(1, '#d9c79a');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fill();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

export function pill(ctx, x, y, text, { size = 15, bg = 'rgba(16,12,28,0.82)', color = '#fff0cc', border = 'rgba(255,210,140,0.7)' } = {}) {
  ctx.save();
  ctx.font = font(size, 'bold');
  const w = ctx.measureText(text).width + 18;
  const h = size + 12;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 9, y + h / 2 + 1);
  ctx.restore();
  return w;
}
