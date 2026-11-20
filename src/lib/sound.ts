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
  { type = "sine", volume = 0.2, endFreq }: { type?: OscillatorType; volume?: number; endFreq?: number } = {},
) {
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(c.destination);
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
