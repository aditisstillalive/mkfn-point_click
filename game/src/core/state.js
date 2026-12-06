// Game state: where Wren is, what she carries, what she has solved, and what each character remembers.
// Saved to localStorage after every change so a reload continues the night where it stopped.

import { PUZZLE_CHAIN } from '../world/puzzles.js';

const SAVE_KEY = 'gullhaven-save-v1';
const ENDINGS_KEY = 'gullhaven-endings-v1';

export function newState() {
  return {
    room: 'harbour',
    inventory: ['chart'],
    held: null,
    flags: {},
    solved: [],
    visited: ['harbour'],
    kindness: 0,
    memory: { tamsin: [], pell: [], admiral: [] },
    linesHeard: 0,
    endingsSeen: loadEndingsSeen(),
  };
}

export function hasItem(s, id) {
  return s.inventory.includes(id);
}

export function giveItem(s, id) {
  if (!s.inventory.includes(id)) s.inventory.push(id);
}

export function takeItem(s, id) {
  s.inventory = s.inventory.filter((i) => i !== id);
  if (s.held === id) s.held = null;
}

export function markSolved(s, stepId) {
  if (!s.solved.includes(stepId)) s.solved.push(stepId);
}

export function isSolved(s, stepId) {
  return s.solved.includes(stepId);
}

/** A character files away something Wren did; kindness shifts the ending. */
export function remember(s, who, text, kindness = 0) {
  if (s.memory[who].some((m) => m.text === text)) return false;
  s.memory[who].push({ text, kindness });
  s.kindness += kindness;
  return true;
}

export function remembers(s, who, text) {
  return s.memory[who].some((m) => m.text === text);
}

export function progress(s) {
  return { solved: s.solved.length, total: PUZZLE_CHAIN.length };
}

export function saveGame(s) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...s, held: null }));
  } catch {
    /* private mode: play on without saving */
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const s = { ...newState(), ...JSON.parse(raw) };
    s.endingsSeen = loadEndingsSeen();
    return s;
  } catch {
    return null;
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    /* nothing saved */
  }
}

function loadEndingsSeen() {
  try {
    return JSON.parse(localStorage.getItem(ENDINGS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function recordEnding(s, id) {
  if (!s.endingsSeen.includes(id)) s.endingsSeen.push(id);
  try {
    localStorage.setItem(ENDINGS_KEY, JSON.stringify(s.endingsSeen));
  } catch {
    /* fine */
  }
}
