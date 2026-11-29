/* Sound effects are synthesised in the browser, so there are no files to manage.
   Nothing plays until the first tap or click. */
let ctx: AudioContext | null = null;
let enabled = true;

function audio() {
  if (!enabled) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch { return null; }
}

function tone(freq: number, at = 0, dur = 0.15, vol = 0.12, type: OscillatorType = "sine", slideTo?: number) {
  const c = audio(); if (!c) return;
  const t = c.currentTime + at;
  const osc = c.createOscillator(), gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

function noise(at = 0, dur = 0.2, vol = 0.1, freq = 2000, q = 0.8) {
  const c = audio(); if (!c) return;
  const t = c.currentTime + at;
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = c.createBufferSource(), filter = c.createBiquadFilter(), gain = c.createGain();
  src.buffer = buf; filter.type = "bandpass"; filter.frequency.value = freq; filter.Q.value = q; gain.gain.value = vol;
  src.connect(filter).connect(gain).connect(c.destination);
  src.start(t);
}

const arpeggio = (notes: number[], step: number, dur = 0.35, vol = 0.1) =>
  notes.forEach((n, i) => tone(n, i * step, dur, vol, "triangle"));

export const sfx = {
  click: () => tone(660, 0, 0.09, 0.08, "sine", 990),
  envelope: () => { noise(0, 0.45, 0.12, 1200); arpeggio([523, 659, 784, 1047, 1319], 0.11, 0.5); },
  collect: () => { tone(880, 0, 0.1, 0.1, "sine", 1320); tone(1760, 0.06, 0.14, 0.05); },
  flip: () => { noise(0, 0.09, 0.14, 3200); tone(420, 0, 0.08, 0.05, "triangle", 620); },
  correct: () => arpeggio([659, 880, 1109], 0.08, 0.3, 0.12),
  wrong: () => { tone(330, 0, 0.18, 0.1, "triangle", 260); tone(247, 0.16, 0.3, 0.1, "triangle", 180); },
  scratch: () => noise(0, 0.07, 0.07, 4500, 1.2),
  reveal: () => arpeggio([784, 988, 1175, 1568, 1976], 0.07, 0.45),
  gift: () => { noise(0, 0.5, 0.16, 500); tone(130, 0, 0.5, 0.14, "sine", 520); arpeggio([523, 659, 784, 1047, 1319, 1568, 2093], 0.09, 0.8); },
  confetti: () => { for (let i = 0; i < 6; i++) noise(i * 0.05, 0.08, 0.07, 2500 + Math.random() * 3500, 3); },
  pop: () => { noise(0, 0.1, 0.25, 900); tone(500, 0, 0.1, 0.1, "square", 90); },
  blow: () => noise(0, 0.35, 0.16, 700, 0.5),
  win: () => arpeggio([523, 659, 784, 1047, 784, 1047, 1319], 0.12, 0.4, 0.12),
  locked: () => { tone(220, 0, 0.1, 0.08, "square"); tone(220, 0.14, 0.1, 0.08, "square"); },
};

export function setSoundEnabled(value: boolean) { enabled = value; }
