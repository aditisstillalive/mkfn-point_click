// Lamplight at Gullhaven — hand-in program for the make.fun "best point and click game" bounty.
//
// The game lives in game/: plain static files (index.html plus ES modules under game/src), no build
// step, no library, no network. Every background, character and item icon is painted at run time by
// the game's own canvas code. This program copies game/ and screenshots/ to the output directory and
// writes dossier.json with the kit's unchanged vendor/makefun-game.ts.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: four screenshots of at most 256 KiB, game/ within 993 entries and 48 MiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntryFiles(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  const shots = join(repoRoot, 'screenshots');
  if (existsSync(shots)) cpSync(shots, join(outputDir, 'screenshots'), { recursive: true });
}

/** Refuse early, with a readable reason, anything the scorer's screenshots row would refuse. */
function checkScreenshots(): string[] {
  const dir = join(repoRoot, 'screenshots');
  if (!existsSync(dir)) return ['screenshots/ is missing'];
  const shots = readdirSync(dir).filter((n) => !n.startsWith('.')).sort();
  const problems: string[] = [];
  if (shots.length < 3 || shots.length > 4) problems.push(`screenshots/ holds ${shots.length} images (3 to 4 wanted)`);
  for (const name of shots) {
    const bytes = statSync(join(dir, name)).size;
    if (bytes > caps.screenshots!.max_bytes!) problems.push(`screenshots/${name} is ${bytes} bytes (max ${caps.screenshots!.max_bytes})`);
    if (!/\.(png|jpe?g)$/i.test(name)) problems.push(`screenshots/${name} is not a PNG or JPEG`);
  }
  return problems;
}

function writeDossier(): void {
  try {
    const dossier = buildDossier(outputDir, caps);
    writeFileSync(join(outputDir, 'dossier.json'), dossier);
    console.log(`main.ts: handed in Lamplight at Gullhaven: game/ and screenshots/ copied, dossier.json ${Buffer.byteLength(dossier)} bytes`);
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  }
}

const screenshotProblems = checkScreenshots();
for (const p of screenshotProblems) console.error(`main.ts: ${p}`);
copyEntryFiles();
writeDossier();
