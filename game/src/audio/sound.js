// Synthesised sound: surf and wind under everything, and a small voice for each action.
// The audio context starts on the first click (browsers require a gesture); before that, silence.

let ac = null;
let master = null;

export function unlockAudio() {
  if (ac) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  ac = new Ctx();
  master = ac.createGain();
  master.gain.value = 0.5;
  master.connect(ac.destination);
  startSurf();
}

function noiseBuffer(seconds) {
  const buf = ac.createBuffer(1, ac.sampleRate * seconds, ac.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    d[i] = last * 3.5;
  }
  return buf;
}

function startSurf() {
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(4);
  src.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 500;
  const gain = ac.createGain();
  gain.gain.value = 0.18;
  const lfo = ac.createOscillator();
  lfo.frequency.value = 0.12;
  const lfoGain = ac.createGain();
  lfoGain.gain.value = 0.12;
  lfo.connect(lfoGain).connect(gain.gain);
  src.connect(filter).connect(gain).connect(master);
  src.start();
  lfo.start();
}

function tone(freq, dur, { type = 'sine', vol = 0.2, slide = 0, delay = 0 } = {}) {
  const t0 = ac.currentTime + delay;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(master);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

function burst(dur, freq, vol = 0.3) {
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(dur + 0.1);
  const f = ac.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  const g = ac.createGain();
  g.gain.setValueAtTime(vol, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  src.connect(f).connect(g).connect(master);
  src.start();
}

const VOICES = {
  click: () => tone(660, 0.06, { type: 'triangle', vol: 0.08 }),
  step: () => tone(120, 0.05, { type: 'triangle', vol: 0.04 }),
  pickup: () => {
    tone(784, 0.12, { vol: 0.12 });
    tone(1175, 0.2, { vol: 0.1, delay: 0.08 });
  },
  solve: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, { type: 'triangle', vol: 0.09, delay: i * 0.09 })),
  bell: () => [220, 440.7, 661, 892].forEach((f, i) => tone(f, 2.4 - i * 0.4, { vol: 0.14 / (i + 1) })),
  gull: () => {
    tone(1400, 0.18, { type: 'sawtooth', vol: 0.05, slide: -500 });
    tone(1300, 0.22, { type: 'sawtooth', vol: 0.05, slide: -600, delay: 0.22 });
  },
  splash: () => burst(0.5, 900, 0.4),
  sizzle: () => burst(0.9, 3000, 0.25),
  unlock: () => {
    tone(180, 0.08, { type: 'square', vol: 0.08 });
    tone(140, 0.12, { type: 'square', vol: 0.08, delay: 0.1 });
  },
  pour: () => burst(0.8, 400, 0.3),
  glass: () => tone(1760, 0.4, { vol: 0.08 }),
  ignite: () => {
    burst(1.2, 250, 0.5);
    [196, 247, 294, 392].forEach((f, i) => tone(f, 2.5, { type: 'triangle', vol: 0.08, delay: 0.4 + i * 0.15 }));
  },
  horn: () => tone(98, 2.6, { type: 'sawtooth', vol: 0.06 }),
  door: () => burst(0.35, 200, 0.25),
};

export function playSound(name) {
  if (!ac || !VOICES[name]) return;
  try {
    VOICES[name]();
  } catch {
    /* a missed sound never stops the game */
  }
}
