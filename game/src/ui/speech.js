// Spoken lines: a speech card over the speaker's head that types out fast and waits for a click
// (or moves on by itself after a reading pause), with the speaker's name tag in their own colour.

import { font, wrap } from './text.js';
import { SPEAKERS } from '../world/cast.js';

export const TYPE_SPEED = 75; // characters per second

export function speechProgress(G) {
  const sp = G.speech;
  return Math.min(sp.text.length, Math.floor((G.t - sp.start) * TYPE_SPEED));
}

export function speechAutoDone(G) {
  const sp = G.speech;
  return G.t - sp.start > sp.text.length / TYPE_SPEED + 1.6 + sp.text.length * 0.035;
}

/** Click on a line: finish typing first, then advance. */
export function advanceSpeech(G) {
  const sp = G.speech;
  if (!sp) return;
  if (speechProgress(G) < sp.text.length) {
    sp.start = G.t - sp.text.length / TYPE_SPEED;
    return;
  }
  G.speech = null;
  sp.resolve();
}

export function drawSpeech(ctx, G, anchor) {
  const sp = G.speech;
  if (!sp) return;
  const who = SPEAKERS[sp.who];
  const shown = sp.text.slice(0, speechProgress(G));
  ctx.save();
  ctx.font = font(23);
  const lines = wrap(ctx, sp.text, 470);
  const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 40;
  const h = lines.length * 30 + 26;
  let x = Math.max(16, Math.min(1264 - w, anchor[0] - w / 2));
  let y = Math.max(52, anchor[1] - h - 18);
  ctx.fillStyle = 'rgba(12,10,26,0.86)';
  ctx.strokeStyle = who.color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();
  // Tail pointing at the speaker.
  const tx = Math.max(x + 24, Math.min(x + w - 24, anchor[0]));
  ctx.beginPath();
  ctx.moveTo(tx - 10, y + h);
  ctx.lineTo(tx, y + h + 14);
  ctx.lineTo(tx + 10, y + h);
  ctx.closePath();
  ctx.fillStyle = 'rgba(12,10,26,0.86)';
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(tx - 9, y + h - 2, 18, 3);
  // Name tag.
  ctx.font = font(15, 'bold');
  const nw = ctx.measureText(who.name).width + 18;
  ctx.fillStyle = who.color;
  ctx.beginPath();
  ctx.roundRect(x + 14, y - 13, nw, 24, 12);
  ctx.fill();
  ctx.fillStyle = '#16102a';
  ctx.fillText(who.name, x + 23, y + 4);
  // The line itself, typed out.
  ctx.font = font(23);
  ctx.fillStyle = '#fff6e2';
  let left = shown.length;
  lines.forEach((line, i) => {
    const part = line.slice(0, Math.max(0, left));
    left -= line.length + 1;
    ctx.fillText(part, x + 20, y + 40 + i * 30);
  });
  if (shown.length >= sp.text.length && Math.sin(G.t * 6) > 0) {
    ctx.fillStyle = who.color;
    ctx.beginPath();
    ctx.moveTo(x + w - 22, y + h - 16);
    ctx.lineTo(x + w - 12, y + h - 16);
    ctx.lineTo(x + w - 17, y + h - 9);
    ctx.fill();
  }
  ctx.restore();
}
