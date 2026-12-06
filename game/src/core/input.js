// Mouse and keyboard, mapped from the window into the game's fixed 1280x800 frame.

export const VIEW_W = 1280;
export const VIEW_H = 800;

export function createInput(canvas, view) {
  const input = { x: VIEW_W / 2, y: 360, inside: false, clicks: [], keys: [] };
  const toGame = (e) => {
    const r = canvas.getBoundingClientRect();
    input.x = ((e.clientX - r.left) / r.width) * view.cssW / view.scale - view.offX / view.scale;
    input.y = ((e.clientY - r.top) / r.height) * view.cssH / view.scale - view.offY / view.scale;
    input.inside = input.x >= 0 && input.y >= 0 && input.x <= VIEW_W && input.y <= VIEW_H;
  };
  canvas.addEventListener('pointermove', toGame);
  canvas.addEventListener('pointerleave', () => (input.inside = false));
  canvas.addEventListener('pointerdown', (e) => {
    toGame(e);
    input.clicks.push({ x: input.x, y: input.y, button: e.button, time: performance.now() });
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('keydown', (e) => {
    if (['Tab', ' ', 'ArrowUp', 'ArrowDown'].includes(e.key)) e.preventDefault();
    input.keys.push(e.key);
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'Tab') input.keys.push('TabUp');
  });
  return input;
}

/** Letterbox the fixed frame into the window, crisp on high-DPI screens. */
export function fitView(canvas, view) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  view.cssW = window.innerWidth;
  view.cssH = window.innerHeight;
  canvas.width = Math.round(view.cssW * dpr);
  canvas.height = Math.round(view.cssH * dpr);
  view.scale = Math.min(view.cssW / VIEW_W, view.cssH / VIEW_H);
  view.offX = (view.cssW - VIEW_W * view.scale) / 2;
  view.offY = (view.cssH - VIEW_H * view.scale) / 2;
  view.dpr = dpr;
}
