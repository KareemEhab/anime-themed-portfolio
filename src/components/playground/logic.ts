/** Pure rules for the toys. Nothing here touches the DOM, the clock or Math.random. */

export function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  return h >>> 0;
}

export function pick<T>(list: readonly T[], text: string): T {
  return list[hash(text) % list.length];
}

export function cleanText(text: string, max: number): string {
  return text.replace(/\s+/g, " ").trim().slice(0, max).trim();
}

export function seconds(ms: number): string {
  return (Math.max(0, ms) / 1000).toFixed(1);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/* Notebook */

export const BUG_MAX = 40;
export const BUG_SECONDS = 40;

export const BUG_CAUSES = [
  "a missing dependency",
  "a comma nobody saw",
  "two timezones",
  "an old cache",
  "a typo in the env file",
  "z-index 9999",
  "a forgotten await",
  "undefined, as usual",
  "it only worked on my machine",
  "a Friday deploy",
  "a TODO from 2019",
  "one extra space",
] as const;

export function fixedLine(name: string): string {
  return `Fixed in ${BUG_SECONDS} seconds. Cause: ${pick(BUG_CAUSES, name.toLowerCase())}.`;
}

export interface Glyph {
  char: string;
  /** When the pen reaches this letter, in ms from the start of the line. */
  start: number;
  duration: number;
  /** Baseline shift in em. */
  dy: number;
  /** Tilt in degrees. */
  rotate: number;
  dot: boolean;
}

export interface WritingPlan {
  words: Glyph[][];
  total: number;
}

/** Turns text into a hand moving over paper. The same text always looks the same. */
export function writingPlan(text: string, msPerLetter: number): WritingPlan {
  const seed = hash(text);
  let at = 0;
  let index = 0;
  const words = text.split(" ").filter(Boolean).map((word) => {
    const glyphs = Array.from(word).map((char): Glyph => {
      const h = hash(`${seed}:${index}`);
      index += 1;
      const duration = Math.round(msPerLetter * (0.75 + (h % 50) / 100));
      const glyph: Glyph = {
        char,
        start: at,
        duration,
        dy: (((h >>> 6) % 11) - 5) / 110,
        rotate: (((h >>> 11) % 13) - 6) / 1.5,
        dot: (h >>> 17) % 19 === 0,
      };
      at += duration;
      return glyph;
    });
    at += Math.round(msPerLetter * 1.4);
    return glyphs;
  });
  return { words, total: at };
}

/* World lines */

export const MESSAGE_MAX = 36;

export const WORLD_LINES = [
  "nobody ever used var",
  "every CSS box was centred on the first try",
  "Internet Explorer 6 got a sequel",
  "the docs were up to date",
  "semicolons won the war",
  "node_modules weighs 4 kilobytes",
  "meetings end when the work starts",
  "everyone names their branches properly",
  "the demo worked in front of the client",
  "tabs and spaces are the same thing",
  "the intern found the bug on day one",
  "production has been green since 2010",
] as const;

export interface WorldLine {
  /** Six digits, like a track number on a station board. */
  digits: string;
  text: string;
}

export function worldLine(message: string): WorldLine {
  const h = hash(message.trim().toLowerCase());
  const joke = WORLD_LINES[hash(`line:${h}`) % WORLD_LINES.length];
  return { digits: String(h % 1_000_000).padStart(6, "0"), text: `On this world line, ${joke}.` };
}

/* Timing cuts */

export const CUTS_TO_WIN = 3;

export interface Band {
  /** Left edge and width as a share of the bar, 0 to 1. */
  left: number;
  width: number;
}

const BANDS: readonly Band[] = [
  { left: 0.4, width: 0.2 },
  { left: 0.63, width: 0.15 },
  { left: 0.2, width: 0.11 },
];

export function bandFor(cuts: number): Band {
  return BANDS[clamp(cuts, 0, BANDS.length - 1)];
}

/** Time for one trip across the bar. Each miss makes the marker a little faster. */
export function sweepMs(cuts: number, misses: number): number {
  return Math.max(620, 1250 - cuts * 130 - misses * 60);
}

/** Moves the sweep forward. A phase of 0 to 1 goes right, 1 to 2 comes back. */
export function advancePhase(phase: number, dt: number, sweep: number): number {
  return (phase + dt / sweep) % 2;
}

export function markerAt(phase: number): number {
  return phase <= 1 ? phase : 2 - phase;
}

export type Cut = "clean" | "perfect" | "miss";

export function judgeCut(marker: number, band: Band): Cut {
  const offset = Math.abs(marker - (band.left + band.width / 2));
  if (offset <= band.width * 0.17) return "perfect";
  // A sliver of forgiveness, because the blade marker has a width of its own.
  return offset <= band.width / 2 + 0.006 ? "clean" : "miss";
}

/* Boss fight */

export const BOSS_HP = 8000;
export const RECOVER_AFTER = 1200;
const HEAL_PER_SECOND = 700;

export function isSkill(combo: number): boolean {
  return combo > 0 && combo % 10 === 0;
}

export function hitDamage(combo: number): number {
  if (isSkill(combo)) return 900 + combo * 10;
  return 90 + Math.min(combo, 60) * 6 + (hash(`hit${combo}`) % 25);
}

export function nextCombo(combo: number, sinceLastHit: number): number {
  return sinceLastHit > RECOVER_AFTER ? 1 : combo + 1;
}

export function healed(hp: number, ms: number): number {
  return Math.min(BOSS_HP, hp + (HEAL_PER_SECOND * ms) / 1000);
}

export function hpLevel(hp: number): "high" | "mid" | "low" {
  const share = hp / BOSS_HP;
  return share > 0.5 ? "high" : share > 0.2 ? "mid" : "low";
}

export const DROPS = [
  "Rubber duck of debugging +5",
  "Coffee, still warm",
  "Merge conflict (cursed)",
  "Last tab standing",
  "Boots of the quick hotfix",
  "A unit test that passes",
  "Shield of input validation",
  "Scroll of readable regex",
] as const;

/* Hand signs */

export const SIGNS = ["Tiger", "Dog", "Bird", "Snake", "Ram"] as const;
export type SignIndex = 0 | 1 | 2 | 3 | 4;

export function signSequence(seed: number, length: number): SignIndex[] {
  const out: SignIndex[] = [];
  for (let i = 0; i < length; i++) {
    let next = hash(`${seed}/${i}`) % SIGNS.length;
    // Never the same sign twice in a row, so each flash is easy to tell apart.
    if (i > 0 && next === out[i - 1]) next = (next + 1 + (hash(`${seed}+${i}`) % 4)) % SIGNS.length;
    out.push(next as SignIndex);
  }
  return out;
}

export function signsInRound(round: number): number {
  return round + 1;
}

export const TECHNIQUES = ["Leaf whirl", "Three of me", "Paper crane flock", "Lantern sky", "Crowd of me", "Great leaf whirl"] as const;

export function techniqueFor(round: number): number {
  return round <= TECHNIQUES.length ? round - 1 : 3 + ((round - 1) % 3);
}

/* Beam */

export const POWER_MAX = 12_000;
export const CHARGE_MS = 5200;
export const GAUGE_LIMIT = 9000;

export function powerAt(ms: number): number {
  const t = clamp(ms / CHARGE_MS, 0, 1);
  return Math.round(POWER_MAX * (1 - Math.pow(1 - t, 1.8)));
}

export type TargetName = "rock" | "mountain" | "moon";

export function targetFor(power: number): TargetName {
  if (power > GAUGE_LIMIT) return "moon";
  return power >= 4000 ? "mountain" : "rock";
}

/* Treasure map */

export const MAP_SIZE = 5;
export const DIGS = 5;

/** Steps between two squares, counted from 0 at the top left. A diagonal step counts as one. */
export function digDistance(a: number, b: number): number {
  const rows = Math.abs(Math.floor(a / MAP_SIZE) - Math.floor(b / MAP_SIZE));
  return Math.max(rows, Math.abs((a % MAP_SIZE) - (b % MAP_SIZE)));
}

export function digClue(steps: number): string {
  if (steps === 1) return "Very close, one step away in any direction.";
  if (steps === 2) return "Warm. Two steps away.";
  return `Cold. ${steps} steps away.`;
}

/* Balance */

export const ELEMENTS = ["Wind", "Water", "Stone", "Fire"] as const;
export type ElementIndex = 0 | 1 | 2 | 3;
export const BALANCE_ROUNDS = 6;

/** Wind balances stone, water balances fire, stone balances water and fire balances wind. */
const BALANCED_BY: readonly ElementIndex[] = [3, 2, 0, 1];

export function balances(answer: ElementIndex, asked: ElementIndex): boolean {
  return BALANCED_BY[asked] === answer;
}

/** The next question, never the same one twice in a row. `luck` runs from 0 to 1. */
export function nextElement(last: ElementIndex, luck: number): ElementIndex {
  return ((last + 1 + Math.min(2, Math.floor(luck * 3))) % 4) as ElementIndex;
}
