import type { ThemeId } from "@/themes/registry";
import { getPref } from "./prefs";
import { getTheme } from "./theme-store";

export type SoundName = "tap" | "open" | "close" | "whoosh" | "special" | "hit" | "grab" | "throw" | "success";

/**
 * All sounds are made here with Web Audio. One layer is:
 * [wave, start Hz, end Hz, seconds, volume, delay?, attack?]
 * Waves: s sine, t triangle, q square, w saw. Filtered noise: n band-pass, l low-pass, h high-pass.
 */
type Wave = "s" | "t" | "q" | "w" | "n" | "l" | "h";
type Layer = readonly [wave: Wave, from: number, to: number, seconds: number, volume: number, delay?: number, attack?: number];
type Voice = Record<SoundName, readonly Layer[]>;

/** Plays the same tone at several pitches, one after another. */
const run = (wave: Wave, notes: readonly number[], step: number, seconds: number, volume: number): Layer[] =>
  notes.map((hz, i) => [wave, hz, hz, seconds, volume, i * step] as const);

const VOICES: Record<ThemeId, Voice> = {
  // Steel, gas and wind
  titan: {
    tap: [["t", 2350, 2280, 0.07, 0.3], ["s", 3710, 3660, 0.12, 0.14], ["h", 5200, 5200, 0.02, 0.22]],
    open: [["h", 2600, 6800, 0.22, 0.26, 0, 0.05], ["s", 1480, 2060, 0.26, 0.15, 0.05]],
    close: [["h", 6400, 2200, 0.18, 0.24], ["t", 760, 420, 0.12, 0.22, 0.08]],
    whoosh: [["l", 260, 70, 1.05, 0.95, 0.06, 0.03], ["n", 420, 2300, 0.65, 0.42, 0.28, 0.25], ["w", 74, 36, 0.6, 0.28, 0.06]],
    special: [["l", 900, 80, 0.8, 0.9], ["h", 3000, 7600, 0.3, 0.26, 0.05], ["s", 1960, 1910, 0.65, 0.16, 0.12]],
    hit: [["h", 4600, 2400, 0.09, 0.4], ["t", 1900, 1240, 0.16, 0.26], ["l", 420, 110, 0.2, 0.7]],
    grab: [["n", 1900, 1100, 0.08, 0.5], ["t", 540, 640, 0.08, 0.28, 0.03]],
    throw: [["n", 700, 3400, 0.36, 0.55, 0, 0.12], ["h", 6000, 7600, 0.26, 0.14, 0.08]],
    success: [["t", 392, 392, 0.3, 0.26], ["t", 587, 587, 0.34, 0.26, 0.12], ["t", 784, 784, 0.6, 0.26, 0.24], ["l", 200, 90, 0.3, 0.5]],
  },
  // Pencil, paper and a low church-like bell
  note: {
    tap: [["n", 3400, 4600, 0.05, 0.5], ["n", 4400, 3000, 0.05, 0.4, 0.055]],
    open: [["n", 1600, 5200, 0.24, 0.5, 0, 0.07], ["l", 700, 300, 0.12, 0.4, 0.18]],
    close: [["n", 4600, 1300, 0.18, 0.48], ["l", 520, 160, 0.12, 0.7, 0.13]],
    whoosh: [["n", 1500, 4600, 0.16, 0.5, 0, 0.05], ["n", 1700, 5000, 0.16, 0.5, 0.12, 0.05], ["n", 1400, 4200, 0.2, 0.55, 0.24, 0.06], ["s", 98, 97, 1, 0.42, 0.34], ["s", 233, 231, 0.8, 0.14, 0.34]],
    special: [["s", 131, 130, 1.1, 0.42], ["s", 311, 309, 0.9, 0.18], ["n", 3800, 5200, 0.1, 0.3, 0.12], ["n", 4800, 3200, 0.12, 0.3, 0.24]],
    hit: [["l", 640, 120, 0.16, 0.95], ["n", 2600, 900, 0.12, 0.35]],
    grab: [["n", 900, 1500, 0.14, 0.5, 0, 0.03], ["s", 196, 165, 0.16, 0.24]],
    throw: [["l", 380, 900, 0.14, 0.7, 0, 0.05], ["l", 380, 900, 0.14, 0.6, 0.15, 0.05], ["l", 360, 800, 0.16, 0.5, 0.3, 0.05]],
    success: [["n", 3600, 4800, 0.09, 0.35], ["s", 330, 330, 0.5, 0.26, 0.08], ["s", 392, 392, 0.5, 0.24, 0.2], ["s", 494, 494, 0.75, 0.24, 0.32]],
  },
  // Relays, tubes and mains hum
  gate: {
    tap: [["h", 2600, 1800, 0.014, 0.6], ["q", 180, 120, 0.02, 0.18], ["h", 3400, 2600, 0.01, 0.35, 0.034]],
    open: [["h", 2600, 1800, 0.014, 0.5], ["w", 120, 240, 0.24, 0.13, 0.02, 0.08], ["s", 1800, 3600, 0.2, 0.09, 0.05]],
    close: [["s", 3200, 700, 0.18, 0.12], ["h", 2200, 1500, 0.016, 0.55, 0.15], ["q", 120, 70, 0.05, 0.16, 0.15]],
    whoosh: [["n", 5200, 700, 0.42, 0.4, 0, 0.02], ["q", 60, 60, 0.75, 0.12, 0, 0.08], ...run("h", [2400, 2600, 2300, 2700, 2500], 0.075, 0.016, 0.42), ["s", 520, 8200, 0.34, 0.11, 0.62, 0.05]],
    special: [["w", 60, 480, 0.55, 0.15, 0, 0.2], ["n", 2200, 6400, 0.4, 0.3, 0.15, 0.1], ["s", 1244, 1244, 0.5, 0.17, 0.5]],
    hit: [["n", 3600, 800, 0.11, 0.55], ["q", 210, 60, 0.12, 0.2]],
    grab: [["q", 330, 220, 0.05, 0.16], ["q", 440, 294, 0.06, 0.16, 0.06]],
    throw: [["w", 760, 140, 0.32, 0.14], ["n", 4200, 1200, 0.3, 0.3]],
    success: [["h", 2600, 1800, 0.014, 0.45], ["q", 659, 659, 0.09, 0.1, 0.05], ["q", 988, 988, 0.26, 0.1, 0.15], ["s", 1976, 1976, 0.4, 0.1, 0.15]],
  },
  // Clean interface chimes
  sword: {
    tap: [["s", 1175, 1175, 0.12, 0.3], ["s", 2350, 2350, 0.08, 0.13]],
    open: [["s", 880, 880, 0.16, 0.26], ["s", 1319, 1319, 0.26, 0.26, 0.06], ["s", 2637, 2637, 0.2, 0.08, 0.06]],
    close: [["s", 1319, 1319, 0.12, 0.24], ["s", 784, 784, 0.22, 0.24, 0.06]],
    whoosh: [["n", 500, 7600, 0.62, 0.42, 0, 0.42], ["s", 220, 1760, 0.6, 0.15, 0, 0.35], ...run("s", [2093, 2637, 3136, 2349, 3520], 0.055, 0.3, 0.09).map(([a, b, c, d, e, f = 0]): Layer => [a, b, c, d, e, f + 0.62])],
    special: [["h", 3200, 7200, 0.2, 0.3], ...run("s", [988, 1319, 1760, 2637], 0.05, 0.42, 0.17)],
    hit: [["h", 5200, 2600, 0.1, 0.36], ["t", 2640, 1500, 0.18, 0.24], ["l", 520, 140, 0.12, 0.5]],
    grab: [["s", 740, 740, 0.07, 0.26], ["s", 740, 740, 0.09, 0.26, 0.09]],
    throw: [["n", 1200, 6200, 0.3, 0.42, 0, 0.09], ["s", 1400, 2200, 0.22, 0.12]],
    success: run("s", [784, 1047, 1175, 1568], 0.085, 0.45, 0.22),
  },
  // Wood blocks, drums and smoke
  ninja: {
    tap: [["s", 860, 610, 0.06, 0.6], ["n", 1700, 1300, 0.025, 0.4]],
    open: [["s", 620, 480, 0.06, 0.5], ["s", 930, 720, 0.08, 0.5, 0.08], ["n", 1200, 2600, 0.14, 0.28, 0.02, 0.04]],
    close: [["s", 900, 680, 0.06, 0.46], ["s", 560, 400, 0.09, 0.5, 0.08]],
    whoosh: [...run("s", [700, 780, 880], 0.085, 0.06, 0.42), ["l", 1500, 160, 0.6, 1, 0.33, 0.005], ["s", 130, 48, 0.3, 0.6, 0.33], ["n", 900, 3000, 0.5, 0.22, 0.6, 0.2]],
    special: [["s", 120, 46, 0.34, 0.7], ["l", 1800, 220, 0.45, 0.8], ["s", 860, 620, 0.07, 0.36, 0.22], ["s", 1080, 800, 0.08, 0.36, 0.32]],
    hit: [["s", 190, 62, 0.17, 0.75], ["n", 2300, 1100, 0.06, 0.55]],
    grab: [["n", 1300, 800, 0.09, 0.55], ["s", 420, 560, 0.09, 0.28]],
    throw: [["n", 2300, 4400, 0.08, 0.42, 0, 0.02], ["n", 2300, 4400, 0.08, 0.36, 0.09, 0.02], ["n", 2300, 4400, 0.09, 0.3, 0.18, 0.02]],
    success: [["s", 150, 70, 0.24, 0.6], ["t", 440, 440, 0.16, 0.25, 0.08], ["t", 523, 523, 0.16, 0.25, 0.19], ["t", 659, 659, 0.44, 0.25, 0.3]],
  },
  // Cartoon pops and rising energy
  saiyan: {
    tap: [["s", 380, 920, 0.07, 0.5], ["n", 2800, 2000, 0.016, 0.2]],
    open: [["t", 300, 940, 0.17, 0.34], ["s", 1240, 1500, 0.09, 0.14, 0.13]],
    close: [["t", 900, 260, 0.16, 0.34]],
    whoosh: [["w", 90, 720, 0.55, 0.14, 0, 0.4], ["n", 400, 3400, 0.55, 0.34, 0, 0.45], ["l", 1300, 60, 0.6, 1, 0.56, 0.005], ["s", 150, 38, 0.5, 0.6, 0.56]],
    special: [["w", 160, 980, 0.42, 0.14, 0, 0.25], ["t", 320, 1500, 0.42, 0.2, 0, 0.25], ["l", 1700, 90, 0.5, 0.9, 0.4, 0.005]],
    hit: [["s", 240, 52, 0.18, 0.8], ["n", 1600, 500, 0.1, 0.65]],
    grab: [["t", 520, 780, 0.06, 0.34], ["t", 780, 520, 0.08, 0.32, 0.06]],
    throw: [["t", 1180, 330, 0.42, 0.26], ["n", 900, 2600, 0.24, 0.26, 0, 0.08]],
    success: [["t", 523, 523, 0.11, 0.28], ["t", 698, 698, 0.11, 0.28, 0.1], ["t", 880, 880, 0.42, 0.3, 0.2], ["s", 1760, 1760, 0.34, 0.1, 0.2]],
  },
  // Wooden flute, water and low stone
  element: {
    tap: [["s", 660, 640, 0.07, 0.4]],
    open: [["s", 523, 523, 0.16, 0.3], ["s", 784, 784, 0.24, 0.3, 0.09]],
    close: [["s", 784, 784, 0.12, 0.28], ["s", 523, 523, 0.2, 0.28, 0.08]],
    whoosh: [["n", 500, 3000, 0.8, 0.36, 0, 0.4], ["l", 700, 120, 0.6, 0.8, 0.5, 0.02], ["s", 523, 784, 0.7, 0.18, 0.2, 0.2]],
    special: [["s", 523, 523, 0.14, 0.3], ["s", 659, 659, 0.14, 0.3, 0.1], ["s", 784, 784, 0.14, 0.3, 0.2], ["s", 1047, 1047, 0.5, 0.3, 0.3]],
    hit: [["s", 170, 60, 0.18, 0.8], ["n", 1400, 700, 0.08, 0.5]],
    grab: [["s", 440, 620, 0.09, 0.34]],
    throw: [["n", 800, 3200, 0.34, 0.36, 0, 0.1], ["s", 500, 1000, 0.3, 0.2]],
    success: [["s", 523, 523, 0.13, 0.32], ["s", 659, 659, 0.13, 0.32, 0.11], ["s", 784, 784, 0.13, 0.32, 0.22], ["s", 1047, 1047, 0.55, 0.32, 0.33]],
  },
  // Ship's bell, timber and surf
  pirate: {
    tap: [["s", 520, 380, 0.05, 0.5], ["n", 1100, 800, 0.04, 0.4]],
    open: [["n", 900, 3600, 0.26, 0.4, 0, 0.09], ["s", 1318, 1312, 0.5, 0.16, 0.1]],
    close: [["n", 3200, 700, 0.2, 0.4], ["s", 340, 210, 0.09, 0.45, 0.1]],
    whoosh: [["l", 300, 1500, 0.7, 0.9, 0, 0.5], ["n", 700, 3200, 0.8, 0.38, 0.1, 0.5], ["l", 1400, 180, 0.8, 0.8, 0.72, 0.03], ["s", 1318, 1310, 0.9, 0.16, 0.85]],
    special: [["l", 1300, 90, 0.6, 0.95], ["s", 1318, 1310, 0.7, 0.2, 0.08], ["s", 1760, 1750, 0.7, 0.16, 0.26], ["n", 800, 4200, 0.6, 0.26, 0.1, 0.3]],
    hit: [["s", 210, 70, 0.14, 0.8], ["n", 1500, 600, 0.09, 0.6]],
    grab: [["t", 300, 620, 0.12, 0.34], ["n", 1200, 900, 0.05, 0.3]],
    throw: [["t", 420, 1250, 0.3, 0.26], ["n", 700, 2600, 0.3, 0.34, 0, 0.1]],
    success: [["t", 440, 440, 0.13, 0.27], ["t", 587, 587, 0.13, 0.27, 0.11], ["t", 740, 740, 0.13, 0.27, 0.22], ["t", 880, 880, 0.5, 0.28, 0.33], ["s", 1760, 1752, 0.7, 0.13, 0.33]],
  },
};

const OSCILLATORS: Partial<Record<Wave, OscillatorType>> = { s: "sine", t: "triangle", q: "square", w: "sawtooth" };
const FILTERS: Partial<Record<Wave, BiquadFilterType>> = { n: "bandpass", l: "lowpass", h: "highpass" };
const MASTER = 0.22;
const MAX_SOUNDS = 8;
const REPEAT_MS = 40;

interface Desk {
  audio: AudioContext;
  out: AudioNode;
  noise: AudioBuffer;
}
let desk: Desk | null = null;
let broken = false;
let playing = 0;
const lastPlayed = new Map<SoundName, number>();

function openDesk(): Desk | null {
  if (desk || broken) return desk;
  try {
    const audio = new AudioContext();
    const master = audio.createGain();
    master.gain.value = MASTER;
    const compressor = audio.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.ratio.value = 6;
    master.connect(compressor).connect(audio.destination);
    const noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    desk = { audio, out: master, noise };
  } catch {
    broken = true;
  }
  return desk;
}

function playLayer({ audio, out, noise }: Desk, [wave, from, to, seconds, volume, delay = 0, attack = 0.004]: Layer) {
  const start = audio.currentTime + 0.005 + delay;
  const end = start + seconds;
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + Math.min(attack, seconds * 0.8));
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  gain.connect(out);
  const type = OSCILLATORS[wave];
  if (type) {
    const source = audio.createOscillator();
    source.type = type;
    source.frequency.setValueAtTime(from, start);
    source.frequency.exponentialRampToValueAtTime(to, end);
    source.connect(gain);
    source.start(start);
    source.stop(end + 0.02);
    return source;
  }
  const source = audio.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const filter = audio.createBiquadFilter();
  filter.type = FILTERS[wave] ?? "bandpass";
  filter.Q.value = wave === "n" ? 1.4 : 0.6;
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, end);
  source.connect(filter).connect(gain);
  source.start(start, Math.random() * 0.5);
  source.stop(end + 0.02);
  return source;
}

/** Plays a short sound in the active theme's voice. Silent unless the visitor turned sound on. */
export function play(name: SoundName) {
  if (typeof window === "undefined" || typeof AudioContext === "undefined" || !getPref("kh-sound")) return;
  const now = performance.now();
  if (playing >= MAX_SOUNDS || now - (lastPlayed.get(name) ?? -Infinity) < REPEAT_MS) return;
  const ready = openDesk();
  if (!ready) return;
  lastPlayed.set(name, now);
  try {
    if (ready.audio.state === "suspended") void ready.audio.resume().catch(() => undefined);
    const layers = VOICES[getTheme()][name];
    let left = layers.length;
    playing++;
    for (const layer of layers) {
      playLayer(ready, layer).onended = () => {
        if (--left === 0) playing--;
      };
    }
  } catch {
    // A sound that cannot play should never break a click.
    playing = Math.max(0, playing - 1);
  }
}
