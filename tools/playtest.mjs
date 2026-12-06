// Automated play-through: plays Lamplight at Gullhaven start to finish with real mouse clicks and
// key presses in Chromium, and fails if any puzzle step cannot be reached or the page logs an error.
// usage: node tools/playtest.mjs <path-to-playwright-index.mjs> [green|red]

import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const [pwPath, pane = 'green'] = process.argv.slice(2);
const { chromium } = await import(pwPath);
const root = resolve('game');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
const server = http.createServer(async (req, res) => {
  try {
    let file = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const browser = await chromium.launch({ executablePath: process.env.MKFN_CHROME || undefined });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto(`http://127.0.0.1:${server.address().port}/`);
await page.waitForTimeout(800);

const G = (fn) => page.evaluate(fn);
async function settle() {
  for (let i = 0; i < 400; i++) {
    const st = await G(() => ({ speech: !!gullhaven.speech, choices: !!gullhaven.choices, busy: gullhaven.busy, fading: gullhaven.fading, moving: gullhaven.wren.moving }));
    if (st.choices) return;
    if (st.speech) await page.mouse.click(640, 300);
    else if (!st.busy && !st.fading && !st.moving) return;
    await page.waitForTimeout(60);
  }
  throw new Error('game never settled');
}
async function click(x, y, button = 'left') {
  await page.mouse.click(x, y, { button });
  await page.waitForTimeout(60);
  await settle();
}
async function choose(text) {
  await settle();
  const where = await G(() => ({ room: gullhaven.s.room, wren: [gullhaven.wren.x, gullhaven.wren.y], open: !!gullhaven.choices }));
  if (!where.open) throw new Error(`no dialogue open for "${text}" in ${where.room} at ${where.wren}`);
  const i = await page.evaluate((t) => gullhaven.choices.options.findIndex((o) => o.includes(t)), text);
  if (i < 0) throw new Error(`no choice "${text}"`);
  await page.keyboard.press(String(i + 1));
  await page.waitForTimeout(60);
  await settle();
}
async function use(item, x, y) {
  const i = await page.evaluate((id) => gullhaven.s.inventory.indexOf(id), item);
  if (i < 0) throw new Error(`not carrying ${item}`);
  await page.mouse.click(326 + i * 94 + 42, 706);
  await page.waitForTimeout(60);
  await click(x, y);
}
async function expectRoom(id) {
  const room = await G(() => gullhaven.s.room);
  if (room !== id) throw new Error(`expected room ${id}, in ${room}`);
}
const solved = () => G(() => gullhaven.s.solved.slice());

await page.mouse.click(640, 460);
await page.waitForTimeout(300);
await settle();
await click(338, 500); // Tamsin
await choose('herring, please');
await choose('What colour');
await choose('get on');
await click(1160, 440);
await expectRoom('chandlery');
await click(640, 300); // Pell
await choose('Could I borrow');
await choose('MYSTERY');
await choose('Bye');
await click(90, 400);
await click(38, 590);
await expectRoom('tidepools');
await use('boathook', 635, 552);
await click(975, 577);
await click(100, 400);
await click(1160, 440);
await click(640, 300);
await choose('spectacles');
await choose('Bye');
await click(90, 400);
await click(980, 445);
await expectRoom('cliff');
await click(424, 440); // memorial stone
await use('herring', 760, 180);
await use('key', 1128, 420);
await expectRoom('lighthouse');
await click(677, 313); // matchbox
await click(505, 425); // log
await click(95, 400);
await click(40, 550);
await click(1160, 440);
await use('dampmatches', 1035, 390);
await click(90, 400);
await click(338, 500);
await choose('Orrin');
await choose('get on');
await click(980, 445);
await click(1128, 420);
await click(1090, 260);
await expectRoom('lamproom');
if (pane === 'red') await click(245, 400);
await use('oil', 640, 290);
await use(pane === 'red' ? 'redpane' : 'greenpane', 640, 290);
await use('matches', 640, 290);
await page.waitForTimeout(500);
const end = await G(() => ({ overlay: gullhaven.overlay, ending: gullhaven.ending?.id, kindness: gullhaven.s.kindness, memories: gullhaven.s.memory }));
console.log('solved:', (await solved()).join(', '));
console.log('ending:', end.ending, 'kindness:', end.kindness);
await page.screenshot({ path: process.env.PLAYTEST_SHOT || '.shots/playtest-end.png' });
await browser.close();
server.close();
if (errors.length) {
  console.log('ERRORS:\n' + errors.join('\n'));
  process.exit(1);
}
if (end.overlay !== 'ending') {
  console.log('FAIL: no ending reached');
  process.exit(1);
}
console.log('OK: full play-through reached an ending');
