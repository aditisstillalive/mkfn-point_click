// Wren's movement: walk straight to a floor point at a brisk pace, facing the way she goes,
// with a stride phase the character painter turns into swinging legs.

import { clampToFloor } from '../world/rooms.js';

export const WALK_SPEED = 330;

export function createWalker(x, y) {
  return { x, y, tx: x, ty: y, moving: false, phase: 0, face: 1, onArrive: null };
}

export function walkTo(w, room, x, y, onArrive = null) {
  const [cx, cy] = clampToFloor(room, x, y);
  w.tx = cx;
  w.ty = cy;
  w.onArrive = onArrive;
  if (Math.hypot(cx - w.x, cy - w.y) < 3) {
    w.moving = false;
    const done = w.onArrive;
    w.onArrive = null;
    if (done) done();
    return;
  }
  w.moving = true;
  if (Math.abs(cx - w.x) > 2) w.face = cx > w.x ? 1 : -1;
}

export function placeWalker(w, x, y, face = 1) {
  w.x = w.tx = x;
  w.y = w.ty = y;
  w.moving = false;
  w.face = face;
  w.onArrive = null;
}

export function stepWalker(w, dt) {
  if (!w.moving) return;
  const dx = w.tx - w.x;
  const dy = w.ty - w.y;
  const d = Math.hypot(dx, dy);
  const step = WALK_SPEED * dt * (0.75 + 0.25 * (w.y / 640));
  if (d <= step) {
    w.x = w.tx;
    w.y = w.ty;
    w.moving = false;
    const done = w.onArrive;
    w.onArrive = null;
    if (done) done();
    return;
  }
  w.x += (dx / d) * step;
  w.y += (dy / d) * step;
  w.phase += dt * 11;
}
