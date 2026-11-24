import type { Rarity } from "./superpower";

const MUTE_KEY = "superpower-muted";
let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined" || isMuted()) return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function isMuted(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(MUTE_KEY) === "1";
}

export function setMuted(muted: boolean): void {
  window.localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
}

function tone(
  c: AudioContext,
  freq: number,
  start: number,
  duration: number,
  {
    type = "sine",
    volume = 0.2,
    endFreq,
    out,
  }: { type?: OscillatorType; volume?: number; endFreq?: number; out?: AudioNode } = {},
) {
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(out ?? c.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

/** Soft click for each name flash. progress 0 → 1 lowers the pitch as the spin slows. */
export function playTick(progress: number): void {
  const c = audio();
  if (!c) return;
  tone(c, 1900 - progress * 700, c.currentTime, 0.035, { type: "triangle", volume: 0.08 });
}

function noiseSweep(c: AudioContext, start: number, duration: number) {
  const buffer = c.createBuffer(1, Math.floor(c.sampleRate * duration), c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buffer;
  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 3;
  filter.frequency.setValueAtTime(300, start);
  filter.frequency.exponentialRampToValueAtTime(6000, start + duration);
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.25, start + duration * 0.9);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  src.connect(filter).connect(gain).connect(c.destination);
  src.start(start);
}

export function playWin(rarity: Rarity): void {
  const c = audio();
  if (!c) return;
  const t = c.currentTime;
  if (rarity === "common") {
    tone(c, 880, t, 0.7, { volume: 0.18 });
    tone(c, 1760, t, 0.4, { volume: 0.05 });
  } else if (rarity === "rare") {
    tone(c, 880, t, 0.5, { volume: 0.18 });
    tone(c, 1175, t + 0.12, 0.8, { volume: 0.18 });
  } else if (rarity === "legendary") {
    [523, 659, 784, 1047].forEach((f, i) => tone(c, f, t + i * 0.08, 0.9, { type: "triangle", volume: 0.16 }));
    tone(c, 2093, t + 0.32, 1.2, { volume: 0.05 });
  } else if (rarity === "secret") {
    // Secret: eerie low drone and heartbeat in the dark, then a dissonant slam.
    tone(c, 55, t, 1.4, { type: "sawtooth", volume: 0.08, endFreq: 45 });
    [0, 0.35].forEach((d) => tone(c, 70, t + d, 0.25, { volume: 0.5, endFreq: 35 }));
    noiseSweep(c, t + 0.4, 0.5);
    const slam = t + 0.9;
    tone(c, 120, slam, 2, { volume: 0.6, endFreq: 25 });
    tone(c, 60, slam, 1.6, { type: "square", volume: 0.12, endFreq: 28 });
    [466, 494, 740, 988].forEach((f) => tone(c, f, slam, 2.2, { type: "triangle", volume: 0.06 }));
  } else {
    // Mythic: power-up riser, then a heavy bass drop with a bright chord on top.
    noiseSweep(c, t, 0.45);
    tone(c, 200, t, 0.45, { type: "sawtooth", volume: 0.08, endFreq: 1200 });
    const drop = t + 0.45;
    tone(c, 160, drop, 1.6, { volume: 0.6, endFreq: 32 });
    tone(c, 80, drop, 1.2, { type: "square", volume: 0.12, endFreq: 30 });
    [523, 659, 784, 1047, 1319].forEach((f) => tone(c, f, drop, 1.8, { type: "triangle", volume: 0.07 }));
  }
}

/* ---------- Transcendent cutscene soundtrack ---------- */

/** Oscillator with a shaped swell: rises over `attack`, holds, then fades over `release`. */
function voice(
  c: AudioContext,
  out: AudioNode,
  freq: number,
  start: number,
  duration: number,
  {
    type = "sine",
    volume = 0.2,
    endFreq,
    attack = 0.02,
    release = 0.3,
    detune = 0,
  }: { type?: OscillatorType; volume?: number; endFreq?: number; attack?: number; release?: number; detune?: number },
) {
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.detune.value = detune;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + attack);
  gain.gain.setValueAtTime(volume, Math.max(start + attack, start + duration - release));
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(out);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

function noise(
  c: AudioContext,
  out: AudioNode,
  start: number,
  duration: number,
  { from, to, volume, attack, q = 2 }: { from: number; to: number; volume: number; attack: number; q?: number },
) {
  const buffer = c.createBuffer(1, Math.floor(c.sampleRate * duration), c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buffer;
  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = q;
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, start + duration);
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  src.connect(filter).connect(gain).connect(out);
  src.start(start);
}

function hall(c: AudioContext, seconds: number): ConvolverNode {
  const len = Math.floor(c.sampleRate * seconds);
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8);
  }
  const conv = c.createConvolver();
  conv.buffer = buf;
  return conv;
}

/** Cutscene timeline in seconds — shared with the visuals so sound and picture stay in sync. */
export const TRANSCENDENT_TIMELINE = {
  stars: [0.25, 0.55, 0.85],
  warp: 1.1,
  pixel: 3.7,
  implode: 4.9,
  boom: 5.35,
  continue: 8.6,
  end: 19,
} as const;

/** Plays the full Transcendent soundtrack. Returns a function that fades it out early (skip). */
export function playTranscendent(): () => void {
  const c = audio();
  if (!c) return () => {};
  const T = TRANSCENDENT_TIMELINE;
  const t = c.currentTime + 0.02;

  const master = c.createGain();
  master.gain.value = 0.85;
  master.connect(c.destination);
  const reverb = hall(c, 3.8);
  const wet = c.createGain();
  wet.gain.value = 0.5;
  wet.connect(reverb).connect(master);
  const bus = c.createGain();
  bus.connect(master);
  bus.connect(wet);

  // 1. Three star chimes, each one higher.
  [1319, 1760, 2637].forEach((f, i) => {
    const s = t + (T.stars[i] ?? 0);
    voice(c, bus, f, s, 1.4, { volume: 0.14, release: 1.3 });
    voice(c, bus, f * 2.01, s, 0.7, { volume: 0.03, release: 0.65 });
  });
  voice(c, bus, 55, t, T.warp + 0.2, { type: "sine", volume: 0.12, attack: 0.8, release: 0.3 });

  // 2. Warp: rumble, rising saw and a whooshing noise riser.
  const warpLen = T.pixel - T.warp;
  voice(c, bus, 38, t + T.warp, warpLen + 1.2, { volume: 0.4, endFreq: 70, attack: warpLen, release: 0.4 });
  voice(c, bus, 70, t + T.warp, warpLen, { type: "sawtooth", volume: 0.07, endFreq: 880, attack: warpLen * 0.95, release: 0.1 });
  voice(c, bus, 72, t + T.warp, warpLen, { type: "sawtooth", volume: 0.05, endFreq: 892, attack: warpLen * 0.95, release: 0.1, detune: 12 });
  noise(c, bus, t + T.warp, warpLen + 0.15, { from: 180, to: 9000, volume: 0.22, attack: warpLen });

  // 3. Pixelate: a glitchy 8-bit arpeggio that keeps speeding up.
  const scale = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093];
  let s = t + T.pixel;
  let step = 0.1;
  while (s < t + T.implode) {
    const f = scale[Math.floor(Math.random() * scale.length)] ?? 880;
    voice(c, bus, f, s, 0.08, { type: "square", volume: 0.045, release: 0.05 });
    s += step;
    step = Math.max(0.028, step * 0.9);
  }
  voice(c, bus, 110, t + T.pixel, T.implode - T.pixel, { type: "square", volume: 0.05, endFreq: 220, attack: 1, release: 0.05 });

  // 4. Implosion: everything gets sucked inward, then a beat of silence.
  const suck = T.boom - T.implode - 0.08;
  voice(c, bus, 2600, t + T.implode, suck, { volume: 0.16, endFreq: 70, attack: suck * 0.9, release: 0.03 });
  noise(c, bus, t + T.implode, suck, { from: 9000, to: 250, volume: 0.25, attack: suck * 0.9 });

  // 5. Detonation: huge sub drop, crack and a bell.
  const b = t + T.boom;
  voice(c, bus, 150, b, 3.2, { volume: 0.85, endFreq: 26, release: 2.8 });
  voice(c, bus, 75, b, 2.2, { type: "square", volume: 0.14, endFreq: 24, release: 2 });
  noise(c, bus, b, 1.6, { from: 4000, to: 120, volume: 0.6, attack: 0.01, q: 0.6 });
  [1047, 1568, 2093, 3136].forEach((f, i) => voice(c, bus, f, b, 4, { type: "sine", volume: 0.09 / (i + 1), release: 3.9 }));

  // 6. Heavenly choir chord that swells through the reveal.
  const choir = c.createBiquadFilter();
  choir.type = "lowpass";
  choir.Q.value = 0.8;
  choir.frequency.setValueAtTime(400, b);
  choir.frequency.exponentialRampToValueAtTime(2600, b + 2);
  choir.connect(bus);
  const chordLen = T.end - T.boom - 1;
  [130.81, 196, 261.63, 329.63, 392, 493.88, 587.33, 783.99].forEach((f) =>
    [-9, 0, 9].forEach((d) =>
      voice(c, choir, f, b + 0.05, chordLen, { type: "sawtooth", volume: 0.016, attack: 1.2, release: 4, detune: d }),
    ),
  );
  [523.25, 659.25, 783.99, 1046.5].forEach((f) =>
    voice(c, bus, f, b + 0.4, chordLen, { volume: 0.03, attack: 2, release: 4 }),
  );

  // 7. Sparkles drifting over the top.
  for (let i = 0; i < 46; i++) {
    const at = b + 0.3 + Math.random() * (chordLen - 2);
    voice(c, bus, 2000 + Math.random() * 3200, at, 0.5, { volume: 0.025, release: 0.48 });
  }

  return () => {
    const now = c.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    window.setTimeout(() => master.disconnect(), 800);
  };
}

/** Bright prismatic chime when the transcendent power settles into the box. */
export function playTranscendentSettle(): void {
  const c = audio();
  if (!c) return;
  const t = c.currentTime;
  [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(c, f, t + i * 0.06, 1.4, { type: "triangle", volume: 0.1 }));
}
