// The bottom panel: Wren's satchel (inventory strip), the action line, dialogue choices when a
// conversation is open, and the journal and hotspot buttons.

import { font, wrap } from './text.js';
import { drawIcon } from '../paint/icons.js';
import { ITEMS } from '../world/items.js';
import { PUZZLE_CHAIN } from '../world/puzzles.js';

export const PANEL_Y = 640;
const SLOT = { x0: 326, y: 664, size: 84, gap: 10, count: 8 };
const BUTTONS = [
  { id: 'journal', label: 'Journal', key: 'J', y: 660 },
  { id: 'reveal', label: 'Hotspots', key: 'Tab', y: 724 },
];

export function slotRect(i) {
  return [SLOT.x0 + i * (SLOT.size + SLOT.gap), SLOT.y, SLOT.size, SLOT.size];
}

export function choiceRect(i) {
  return [24, 656 + i * 23.5, 700, 23];
}

export function panelHit(G, x, y) {
  if (y < PANEL_Y) return null;
  if (G.choices) {
    for (let i = 0; i < G.choices.options.length; i++) {
      const [rx, ry, rw, rh] = choiceRect(i);
      if (x >= rx && x <= rx + rw && y >= ry && y <= ry + rh) return { type: 'choice', index: i };
    }
    return { type: 'none' };
  }
  for (let i = 0; i < SLOT.count; i++) {
    const [rx, ry, rw, rh] = slotRect(i);
    if (x >= rx && x <= rx + rw && y >= ry && y <= ry + rh) return { type: 'slot', index: i, item: G.s.inventory[i] ?? null };
  }
  for (const b of BUTTONS) if (x >= 1086 && x <= 1264 && y >= b.y && y <= b.y + 56) return { type: b.id };
  return { type: 'none' };
}

function paintPanelBackground(ctx) {
  const g = ctx.createLinearGradient(0, PANEL_Y, 0, 800);
  g.addColorStop(0, '#2a1f2e');
  g.addColorStop(1, '#140f1c');
  ctx.fillStyle = g;
  ctx.fillRect(0, PANEL_Y, 1280, 160);
  ctx.fillStyle = '#b88a4a';
  ctx.fillRect(0, PANEL_Y, 1280, 4);
  ctx.fillStyle = 'rgba(255,220,160,0.05)';
  for (let x = 0; x < 1280; x += 7) ctx.fillRect(x, PANEL_Y + 6, 3, 154);
}

export function drawPanel(ctx, G) {
  paintPanelBackground(ctx);
  if (G.choices) return drawChoices(ctx, G);
  drawActionLine(ctx, G);
  drawSatchel(ctx, G);
  drawButtons(ctx, G);
}

function drawActionLine(ctx, G) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.roundRect(16, 660, 290, 124, 10);
  ctx.fill();
  ctx.font = font(13, 'bold');
  ctx.fillStyle = '#c9a86a';
  ctx.fillText('ACTION', 30, 682);
  ctx.font = font(20);
  ctx.fillStyle = '#fff0cc';
  const lines = wrap(ctx, G.actionText || 'Walk', 262);
  lines.slice(0, 2).forEach((l, i) => ctx.fillText(l, 30, 710 + i * 24));
  ctx.font = font(13);
  ctx.fillStyle = '#a898b8';
  ctx.fillText('Left: walk / use   Right: look', 30, 772);
  ctx.restore();
}

function drawSatchel(ctx, G) {
  ctx.save();
  ctx.font = font(13, 'bold');
  ctx.fillStyle = '#c9a86a';
  ctx.fillText(`SATCHEL  ${G.s.inventory.length} / ${SLOT.count}`, SLOT.x0, 657);
  for (let i = 0; i < SLOT.count; i++) {
    const [x, y, w, h] = slotRect(i);
    const id = G.s.inventory[i];
    const held = id && G.s.held === id;
    const hover = G.panelHover?.type === 'slot' && G.panelHover.index === i && id;
    ctx.fillStyle = held ? 'rgba(255,200,110,0.35)' : hover ? 'rgba(255,230,180,0.16)' : 'rgba(0,0,0,0.35)';
    ctx.strokeStyle = held ? '#ffd27a' : 'rgba(200,160,100,0.55)';
    ctx.lineWidth = held ? 3 : 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();
    if (!id) continue;
    const flash = G.invFlash && G.invFlash.id === id ? Math.max(0, 1 - (G.t - G.invFlash.at) / 1.2) : 0;
    if (flash > 0) {
      ctx.fillStyle = `rgba(255,220,140,${flash * 0.6})`;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 10);
      ctx.fill();
    }
    drawIcon(ctx, id, x + w / 2, y + h / 2 - 8, 1.05 + flash * 0.25);
    ctx.font = font(11, 'bold');
    ctx.fillStyle = '#f0dcb0';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[id].short ?? ITEMS[id].name, x + w / 2, y + h - 6);
    ctx.textAlign = 'left';
  }
  ctx.restore();
}

function drawButtons(ctx, G) {
  ctx.save();
  for (const b of BUTTONS) {
    const on = (b.id === 'reveal' && G.reveal) || (b.id === 'journal' && G.overlay === 'journal');
    const hover = G.panelHover?.type === b.id;
    ctx.fillStyle = on ? 'rgba(255,200,110,0.3)' : hover ? 'rgba(255,230,180,0.15)' : 'rgba(0,0,0,0.35)';
    ctx.strokeStyle = 'rgba(200,160,100,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(1086, b.y, 178, 56, 10);
    ctx.fill();
    ctx.stroke();
    ctx.font = font(18, 'bold');
    ctx.fillStyle = '#fff0cc';
    ctx.fillText(b.label, 1100, b.y + 25);
    ctx.font = font(12);
    ctx.fillStyle = '#c9a86a';
    const sub = b.id === 'journal' ? `${G.s.solved.length}/${PUZZLE_CHAIN.length} steps  ·  key J` : 'show all  ·  key Tab';
    ctx.fillText(sub, 1100, b.y + 45);
  }
  ctx.restore();
}

function drawChoices(ctx, G) {
  const { options, hover } = G.choices;
  ctx.save();
  options.forEach((text, i) => {
    const [x, y, w, h] = choiceRect(i);
    if (i === hover) {
      ctx.fillStyle = 'rgba(255,210,140,0.18)';
      ctx.fillRect(x, y, w, h);
    }
    ctx.font = font(19, i === hover ? 'bold' : '');
    ctx.fillStyle = i === hover ? '#ffe7a8' : '#efe0c4';
    ctx.fillText(`${i + 1}.  ${text}`, x + 10, y + 18);
  });
  ctx.font = font(13);
  ctx.fillStyle = '#a898b8';
  ctx.fillText('Click a line, or press its number', 34, 790);
  drawMiniSatchel(ctx, G);
  ctx.restore();
}

/** While talking, the satchel shrinks to the right so Wren can see what she could mention. */
function drawMiniSatchel(ctx, G) {
  const x0 = 760;
  ctx.font = font(13, 'bold');
  ctx.fillStyle = '#c9a86a';
  ctx.fillText(`SATCHEL  ${G.s.inventory.length} / ${SLOT.count}`, x0, 660);
  for (let i = 0; i < SLOT.count; i++) {
    const x = x0 + (i % 4) * 128;
    const y = 670 + Math.floor(i / 4) * 62;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.strokeStyle = 'rgba(200,160,100,0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(x, y, 120, 54, 8);
    ctx.fill();
    ctx.stroke();
    const id = G.s.inventory[i];
    if (!id) continue;
    drawIcon(ctx, id, x + 28, y + 27, 0.72);
    ctx.font = font(13, 'bold');
    ctx.fillStyle = '#f0dcb0';
    ctx.fillText(ITEMS[id].short ?? ITEMS[id].name, x + 54, y + 32);
  }
}
