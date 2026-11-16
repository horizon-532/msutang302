/**
 * Original sound design, synthesised live with the Web Audio API.
 * No recorded or copyrighted audio is used. Nothing plays until the
 * visitor interacts (calling unlock() from a click handler).
 */
type Engine = {
  ctx: AudioContext;
  master: GainNode;
  ambience: GainNode;
  ambienceStarted: boolean;
};

let engine: Engine | null = null;
let muted = false;

function getEngine(): Engine | null {
  if (typeof window === "undefined") return null;
  if (engine) return engine;
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.9;
  master.connect(ctx.destination);
  const ambience = ctx.createGain();
  ambience.gain.value = 0;
  ambience.connect(master);
  engine = { ctx, master, ambience, ambienceStarted: false };
  return engine;
}

function noiseBuffer(ctx: AudioContext, seconds: number) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

export async function unlockAudio() {
  const e = getEngine();
  if (!e) return;
  if (e.ctx.state === "suspended") await e.ctx.resume().catch(() => undefined);
}

/** Low, warm drone pad with a slowly breathing filter. */
export function startAmbience() {
  const e = getEngine();
  if (!e || e.ambienceStarted) return;
  e.ambienceStarted = true;
  const { ctx, ambience } = e;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 420;
  filter.Q.value = 0.7;
  filter.connect(ambience);

  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.06;
  lfoGain.gain.value = 220;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();

  // D minor-ish open voicing
  const notes = [73.42, 110, 146.83, 174.61, 220];
  notes.forEach((f, i) => {
    [-4, 4].forEach((detune) => {
      const osc = ctx.createOscillator();
      osc.type = i < 2 ? "sawtooth" : "triangle";
      osc.frequency.value = f;
      osc.detune.value = detune;
      const g = ctx.createGain();
      g.gain.value = i < 2 ? 0.05 : 0.035;
      osc.connect(g).connect(filter);
      osc.start();
    });
  });

  // soft air texture
  const air = ctx.createBufferSource();
  air.buffer = noiseBuffer(ctx, 4);
  air.loop = true;
  const airF = ctx.createBiquadFilter();
  airF.type = "bandpass";
  airF.frequency.value = 900;
  airF.Q.value = 0.4;
  const airG = ctx.createGain();
  airG.gain.value = 0.012;
  air.connect(airF).connect(airG).connect(ambience);
  air.start();

  const now = ctx.currentTime;
  ambience.gain.setValueAtTime(0, now);
  ambience.gain.linearRampToValueAtTime(0.32, now + 5);
}

/** Filtered noise whoosh with a low sub swell — the "light sweep" sound. */
export function playSweep() {
  const e = getEngine();
  if (!e) return;
  const { ctx, master } = e;
  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx, 2.4);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 1.4;
  bp.frequency.setValueAtTime(220, now);
  bp.frequency.exponentialRampToValueAtTime(2400, now + 1.2);
  bp.frequency.exponentialRampToValueAtTime(400, now + 2.3);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.22, now + 0.9);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
  src.connect(bp).connect(g).connect(master);
  src.start(now);
  src.stop(now + 2.4);

  const sub = ctx.createOscillator();
  sub.type = "sine";
  sub.frequency.setValueAtTime(48, now);
  sub.frequency.exponentialRampToValueAtTime(36, now + 2);
  const sg = ctx.createGain();
  sg.gain.setValueAtTime(0.0001, now);
  sg.gain.exponentialRampToValueAtTime(0.25, now + 0.8);
  sg.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
  sub.connect(sg).connect(master);
  sub.start(now);
  sub.stop(now + 2.5);
}

/** Glassy bell chime — used for reveals. */
export function playChime(base = 523.25) {
  const e = getEngine();
  if (!e) return;
  const { ctx, master } = e;
  const now = ctx.currentTime;
  [1, 2.01, 3.0, 4.2].forEach((mult, i) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = base * mult;
    const g = ctx.createGain();
    const peak = 0.12 / (i + 1);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(peak, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.6 - i * 0.4);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 2.8);
  });
}

/** Short soft tick for minor UI actions. */
export function playTick() {
  const e = getEngine();
  if (!e) return;
  const { ctx, master } = e;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(1400, now);
  osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.06, now);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
  osc.connect(g).connect(master);
  osc.start(now);
  osc.stop(now + 0.15);
}

export function setMuted(value: boolean) {
  muted = value;
  const e = engine;
  if (!e) return;
  const now = e.ctx.currentTime;
  e.master.gain.cancelScheduledValues(now);
  e.master.gain.setTargetAtTime(value ? 0 : 0.9, now, 0.15);
}

export function isMuted() {
  return muted;
}

/**
 * Original synthesised V8-style engine start: starter crank, ignition catch,
 * one rev, then a low idle rumble that fades out. Volume kept moderate.
 */
export function playEngineStart() {
  const e = getEngine();
  if (!e) return;
  const { ctx, master } = e;
  const t = ctx.currentTime;

  // Starter motor crank
  const crank = ctx.createBufferSource();
  crank.buffer = noiseBuffer(ctx, 0.8);
  const crankF = ctx.createBiquadFilter();
  crankF.type = "bandpass";
  crankF.frequency.value = 260;
  crankF.Q.value = 1.2;
  const crankG = ctx.createGain();
  crankG.gain.value = 0;
  const crankLfo = ctx.createOscillator();
  crankLfo.type = "square";
  crankLfo.frequency.value = 13;
  const crankDepth = ctx.createGain();
  crankDepth.gain.value = 0.12;
  crankLfo.connect(crankDepth).connect(crankG.gain);
  crank.connect(crankF).connect(crankG).connect(master);
  crank.start(t);
  crankLfo.start(t);
  crank.stop(t + 0.7);
  crankLfo.stop(t + 0.7);

  // Engine body
  const start = t + 0.6;
  const shaper = ctx.createWaveShaper();
  const curve = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) {
    const x = (i / 1023) * 2 - 1;
    curve[i] = Math.tanh(x * 3.2);
  }
  shaper.curve = curve;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.Q.value = 2;
  lp.frequency.setValueAtTime(300, start);
  lp.frequency.linearRampToValueAtTime(1400, start + 0.45);
  lp.frequency.exponentialRampToValueAtTime(420, start + 1.6);

  const body = ctx.createGain(); // tremolo target (firing pulses)
  body.gain.value = 0.6;
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, start);
  env.gain.exponentialRampToValueAtTime(0.42, start + 0.08);
  env.gain.linearRampToValueAtTime(0.5, start + 0.45);
  env.gain.linearRampToValueAtTime(0.26, start + 1.4);
  env.gain.setValueAtTime(0.26, start + 2.4);
  env.gain.exponentialRampToValueAtTime(0.0001, start + 4.2);

  body.connect(shaper).connect(lp).connect(env).connect(master);

  const rpm = (p: AudioParam, mult: number) => {
    p.setValueAtTime(26 * mult, start);
    p.exponentialRampToValueAtTime(92 * mult, start + 0.42);
    p.exponentialRampToValueAtTime(40 * mult, start + 1.3);
    p.setValueAtTime(40 * mult, start + 4.2);
  };
  const oscs: OscillatorNode[] = [];
  (
    [
      ["sawtooth", 1, 0.5],
      ["sawtooth", 0.5, 0.6],
      ["square", 1.5, 0.12],
    ] as const
  ).forEach(([type, mult, level]) => {
    const o = ctx.createOscillator();
    o.type = type;
    rpm(o.frequency, mult);
    const g = ctx.createGain();
    g.gain.value = level;
    o.connect(g).connect(body);
    oscs.push(o);
  });

  // Firing-pulse tremolo for the burbling idle
  const trem = ctx.createOscillator();
  trem.type = "sine";
  rpm(trem.frequency, 0.25);
  const tremDepth = ctx.createGain();
  tremDepth.gain.value = 0.35;
  trem.connect(tremDepth).connect(body.gain);
  oscs.push(trem);

  oscs.forEach((o) => {
    o.start(start);
    o.stop(start + 4.3);
  });
}
