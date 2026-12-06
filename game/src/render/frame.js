// One frame, back to front: painted room, live layer, characters by depth, front layer, hotspot
// cues, speech, memory card, telemetry, the satchel panel, overlays, and finally the cursor.

import { ROOMS, depthScale } from '../world/rooms.js';
import { castIn, castMember } from '../world/cast.js';
import { ROOM_PAINTERS, roomBackground } from '../paint/rooms/index.js';
import { drawWren } from '../paint/characters.js';
import { drawSpeech } from '../ui/speech.js';
import { drawPanel } from '../ui/panel.js';
import { drawHud, drawToasts } from '../ui/hud.js';
import { drawCursor } from '../ui/cursor.js';
import { drawHotspotOutline, drawHotspotReveal } from '../ui/hotspots.js';
import { drawMemoryCard } from '../ui/memory.js';
import { drawJournal } from '../ui/journal.js';
import { drawEnding } from '../ui/ending.js';
import { drawTitle } from '../ui/title.js';

function speakerAnchor(G, who) {
  if (who === 'wren') {
    const sc = depthScale(ROOMS[G.s.room], G.wren.y);
    return [G.wren.x, G.wren.y - 214 * sc];
  }
  const c = castMember(who);
  return [c.x, c.y - c.head * c.scale];
}

function drawActors(ctx, G) {
  const s = G.s;
  const room = ROOMS[s.room];
  const painter = ROOM_PAINTERS[s.room];
  const speaking = G.speech?.who ?? (G.choices ? G.lastLine?.who : null);
  const actors = castIn(s.room).map((c) => ({
    y: c.y,
    draw: () => c.draw(ctx, { x: c.x, y: c.y, scale: c.scale, face: c.face, t: G.t + c.x, talking: G.speech?.who === c.id, specs: s.solved.includes('oil') }),
  }));
  actors.sort((a, b) => a.y - b.y).forEach((a) => a.draw());
  // The front layer (a shop counter, say) hides the locals behind it; Wren always walks in front of it.
  if (painter.front) painter.front(ctx, s, G.t);
  const w = G.wren;
  drawWren(ctx, { x: w.x, y: w.y, scale: depthScale(room, w.y), face: w.face, phase: w.phase, moving: w.moving, t: G.t, talking: speaking === 'wren' && !!G.speech, light: painter.light });
}

export function renderFrame(ctx, G, mouse, thumbs) {
  if (G.screen === 'title') {
    drawTitle(ctx, G, roomBackground('harbour'), mouse, G.hasSave);
    drawCursor(ctx, { ...G, cursor: { verb: null, label: null } }, mouse);
    return;
  }
  const s = G.s;
  const room = ROOMS[s.room];
  const painter = ROOM_PAINTERS[s.room];
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 1280, 640);
  ctx.clip();
  if (G.fx.shake > 0.1) ctx.translate((Math.random() - 0.5) * G.fx.shake, (Math.random() - 0.5) * G.fx.shake);
  ctx.drawImage(roomBackground(s.room), 0, 0);
  painter.live(ctx, s, G.t, G.fx);
  drawActors(ctx, G);
  if (G.overlay === 'ending') drawEnding(ctx, G, roomBackground('harbour'));
  ctx.restore();

  if (!G.overlay) {
    if (G.reveal) drawHotspotReveal(ctx, G, room);
    else drawHotspotOutline(ctx, G, G.hoverSpot);
    if (G.talkingTo && (G.speech || G.choices)) drawMemoryCard(ctx, G, G.talkingTo, G.memoryCardX ?? 948);
    if (G.speech) drawSpeech(ctx, G, speakerAnchor(G, G.speech.who));
    else if (G.choices && G.lastLine) {
      const echo = { ...G, speech: { ...G.lastLine, start: -1e9, resolve: () => {} } };
      drawSpeech(ctx, echo, speakerAnchor(G, G.lastLine.who));
    }
    drawHud(ctx, G);
    drawToasts(ctx, G);
  }
  drawPanel(ctx, G);
  if (G.overlay === 'journal') drawJournal(ctx, G, thumbs());
  if (G.overlay === 'ending') {
    ctx.fillStyle = 'rgba(8,6,18,0.7)';
    ctx.fillRect(0, 640, 1280, 160);
  }
  if (G.fading) {
    ctx.fillStyle = `rgba(6,4,14,${G.fadeAlpha})`;
    ctx.fillRect(0, 0, 1280, 640);
  }
  drawCursor(ctx, G, mouse);
}
