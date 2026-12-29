/** Small maths and canvas helpers shared by every effect. */
export type Ctx = CanvasRenderingContext2D;
export type Random = () => number;
export const TAU = Math.PI * 2;

/** Seeded random numbers (mulberry32), so an effect looks the same on every frame it is drawn. */
export function rng(seed: number): Random {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let n = Math.imul(state ^ (state >>> 15), 1 | state);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}

/** One random-looking number for a pair of integers. Used for jitter that changes every few frames. */
export function hash(a: number, b = 0) {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

export const clamp = (v: number, low = 0, high = 1) => Math.min(high, Math.max(low, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Progress of t through the window a..b, from 0 to 1. */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const outCubic = (t: number) => 1 - (1 - t) ** 3;
export const inCubic = (t: number) => t ** 3;
export const inOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const outExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
export const outBack = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
/** Rises and falls: 0 at both ends, 1 in the middle. */
export const hump = (t: number) => Math.sin(Math.PI * clamp(t));

export function makeCanvas(width: number, height: number, paint?: (ctx: Ctx) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d");
  if (ctx && paint) paint(ctx);
  return canvas;
}

export function polygon(ctx: Ctx | Path2D, points: readonly (readonly [number, number])[]) {
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

/** A blade streak: a long lens, thick in the middle. `p` runs the head along, then the tail catches up. */
export function slash(
  ctx: Ctx, x0: number, y0: number, x1: number, y1: number, width: number, p: number, core: string, edge: string,
) {
  if (p <= 0 || p >= 1) return;
  const head = outCubic(clamp(p * 2.2));
  const tail = inCubic(p);
  const length = Math.hypot(x1 - x0, y1 - y0);
  const nx = -(y1 - y0) / length;
  const ny = (x1 - x0) / length;
  const ax = lerp(x0, x1, tail), ay = lerp(y0, y1, tail);
  const bx = lerp(x0, x1, head), by = lerp(y0, y1, head);
  const mx = lerp(ax, bx, 0.62), my = lerp(ay, by, 0.62);
  for (const [half, colour] of [[width, edge], [width * 0.5, core]] as const) {
    const k = half * (1 - p * 0.7);
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(mx + nx * k, my + ny * k, bx, by);
    ctx.quadraticCurveTo(mx - nx * k, my - ny * k, ax, ay);
    ctx.fill();
  }
}

export interface Bolt {
  trunk: Path2D;
  twigs: Path2D;
}

/** A jagged lightning bolt with branches between two points. */
export function makeBolt(rand: Random, x0: number, y0: number, x1: number, y1: number, rough = 0.16, branches = 6): Bolt {
  const line = (ax: number, ay: number, bx: number, by: number, bend: number) => {
    let points: [number, number][] = [[ax, ay], [bx, by]];
    let offset = Math.hypot(bx - ax, by - ay) * bend;
    for (let level = 0; level < 5; level++) {
      const next: [number, number][] = [points[0]];
      for (let i = 1; i < points.length; i++) {
        const [px, py] = points[i - 1];
        const [qx, qy] = points[i];
        next.push([(px + qx) / 2 + (rand() - 0.5) * offset, (py + qy) / 2 + (rand() - 0.5) * offset * 0.6], points[i]);
      }
      points = next;
      offset *= 0.56;
    }
    return points;
  };
  const add = (path: Path2D, points: [number, number][]) =>
    points.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
  const trunk = new Path2D();
  const twigs = new Path2D();
  const main = line(x0, y0, x1, y1, rough);
  add(trunk, main);
  const reach = Math.hypot(x1 - x0, y1 - y0);
  const heading = Math.atan2(y1 - y0, x1 - x0);
  for (let i = 0; i < branches; i++) {
    const [sx, sy] = main[Math.floor(lerp(0.12, 0.85, rand()) * main.length)];
    const angle = heading + (rand() < 0.5 ? -1 : 1) * lerp(0.35, 1.1, rand());
    const size = reach * lerp(0.12, 0.34, rand());
    add(twigs, line(sx, sy, sx + Math.cos(angle) * size, sy + Math.sin(angle) * size, rough * 1.3));
  }
  return { trunk, twigs };
}

export function strokeBolt(ctx: Ctx, bolt: Bolt, width: number, colours: readonly [string, string, string]) {
  ctx.lineJoin = "miter";
  ctx.miterLimit = 3;
  ctx.lineCap = "round";
  colours.forEach((colour, i) => {
    const w = width * [1, 0.48, 0.18][i];
    ctx.strokeStyle = colour;
    ctx.lineWidth = w * 0.5;
    ctx.stroke(bolt.twigs);
    ctx.lineWidth = w;
    ctx.stroke(bolt.trunk);
  });
}
