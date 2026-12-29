import { TAU, hash, hump, inCubic, inOut, lerp, makeBolt, outBack, outCubic, polygon, rng, seg, strokeBolt, type Bolt, type Ctx } from "../kit";
import { drawGlow, drawPuff, drawRock, drawWedge, makeRock, type Rock } from "../sprites";
import { define, type Stage } from "./types";

/** Energy gathers at the click while rocks rise, then one blast wipes the old world away. */
interface State {
  stage: Stage;
  rocks: { rock: Rock; x: number; y: number; wait: number; spin: number; angle: number; far: number }[];
  arcs: Bolt[];
  reach: number;
  ball: number;
}

const INK = "#0c1838";
const ARC = ["rgba(20,90,220,.75)", "#7fe3ff", "#ffffff"] as const;
const IMPLODE = 0.29;
const BLAST = 0.35;
const WIPE = 0.55;

function init(stage: Stage): State {
  const rand = rng(stage.seed);
  const { w, h, x, y } = stage;
  const ball = Math.max(64, Math.min(w, h) * 0.13);
  const reach = Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y));
  return {
    stage,
    ball,
    reach,
    rocks: Array.from({ length: 28 }, () => {
      const angle = rand() * TAU;
      return {
        rock: makeRock(rand, lerp(9, 34, rand() ** 1.7) * Math.max(0.7, Math.min(w, h) / 900)),
        x: x + (rand() - 0.5) * ball * 9,
        y: y + ball * lerp(1.4, 3.6, rand()),
        wait: rand() * 0.12,
        spin: (rand() - 0.5) * 9,
        angle,
        far: lerp(0.5, 1.2, rand()),
      };
    }),
    arcs: Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * TAU;
      const b = a + lerp(0.5, 1.3, rand());
      return makeBolt(rand, x + Math.cos(a) * ball * 0.8, y + Math.sin(a) * ball * 0.8, x + Math.cos(b) * ball * 2, y + Math.sin(b) * ball * 2, 0.34, 2);
    }),
  };
}

/** Manga speed lines: wedges that start at the edge and point at the centre. */
function speedLines(ctx: Ctx, state: State, t: number, inner: number, colour: string, count: number, salt: number, far = state.reach * 1.1) {
  const { x, y } = state.stage;
  const beat = Math.floor(t * 34) + salt;
  for (let i = 0; i < count; i++) {
    const a = ((i + hash(i, beat)) / count) * TAU;
    const half = lerp(0.003, 0.017, hash(i, beat + 3));
    const tip = inner * lerp(0.85, 1.9, hash(i, beat + 6));
    drawWedge(ctx, colour, x, y, a, tip, far, half * far);
  }
}

/** Spiky circle used for the aura and the edges of the blast. */
function spikes(ctx: Ctx | Path2D, x: number, y: number, r: number, count: number, depth: number, beat: number) {
  polygon(ctx, Array.from({ length: count * 2 }, (_, i) => {
    const a = (i / (count * 2)) * TAU;
    const d = i % 2 ? r : r * (1 + depth * (0.4 + 0.6 * hash(i, beat)));
    return [x + Math.cos(a) * d, y + Math.sin(a) * d] as const;
  }));
}

function charge(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const { x, y } = state.stage;
  const beat = Math.floor(t * 40);
  const power = outCubic(seg(t, 0.03, IMPLODE));
  const shrink = inCubic(seg(t, IMPLODE, BLAST));
  const r = state.ball * outBack(seg(t, 0.02, 0.2)) * (0.7 + 0.5 * power) * (1 - 0.8 * shrink) * (0.95 + 0.1 * hash(beat));
  ctx.fillStyle = `rgba(12,24,56,${lerp(0.5, 0.92, shrink) * seg(t, 0, 0.08)})`;
  ctx.fillRect(0, 0, w, h);
  const inner = lerp(state.reach * 0.7, state.ball * 2.1, power) * (1 - 0.5 * shrink);
  ctx.globalAlpha = seg(t, 0, 0.05);
  speedLines(ctx, state, t, inner, "#5cc6f3", 70, 0);
  speedLines(ctx, state, t, inner * 1.15, "#ffffff", 60, 40);
  ctx.globalAlpha = 1;
  for (const k of state.rocks) {
    const u = seg(t, 0.05 + k.wait, BLAST + 0.02);
    if (u <= 0) continue;
    const rise = inOut(u) * state.ball * 3.4;
    drawRock(ctx, k.rock, lerp(k.x, x, shrink * 0.5), lerp(k.y - rise, y, shrink * 0.5), outBack(Math.min(1, u * 4)), k.angle + k.spin * u * 0.4);
  }
  ctx.globalCompositeOperation = "lighter";
  drawGlow(ctx, "255,190,40", x, y, r * 4.2);
  ctx.globalCompositeOperation = "source-over";
  for (const [k, depth, colour] of [[1.28, 0.55, "#ff7a14"], [1.12, 0.4, "#ffd62e"]] as const) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    spikes(ctx, x, y, r * k, 16, depth, beat + depth * 10);
    ctx.fill();
  }
  ctx.fillStyle = "#fff7c4";
  ctx.beginPath();
  ctx.arc(x, y, r * 1.05, 0, TAU);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x - r * 0.12, y - r * 0.14, r * 0.78, 0, TAU);
  ctx.fill();
  if (t > 0.09 && shrink < 0.6) {
    for (const i of [0, 1, 2]) strokeBolt(ctx, state.arcs[(beat * 5 + i * 4) % 12], state.ball * 0.13, ARC);
  }
}

function blast(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const { x, y } = state.stage;
  const beat = Math.floor(t * 40);
  const u = seg(t, BLAST, 0.475);
  ctx.fillStyle = `rgba(12,24,56,${0.92})`;
  ctx.fillRect(0, 0, w, h);
  speedLines(ctx, state, t, state.ball, "#ffd62e", 60, 0);
  const r = lerp(state.ball * 0.3, state.reach * 1.25, inCubic(u) * 0.6 + u * 0.4);
  for (const [k, colour] of [[1.2, INK], [1.17, "#ff7a14"], [1.07, "#ffd62e"], [0.97, "#fffbe0"]] as const) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    spikes(ctx, x, y, r * k, 30, 0.1, beat);
    ctx.fill();
  }
  speedLines(ctx, state, t, r * 0.3, "#ffeb8a", 46, 9, r * 0.95);
  // Thick shock rings chase the front of the blast and thin out as they catch up.
  for (const [wait, colour] of [[0.1, "#ff9a1c"], [0.3, "#ffd62e"], [0.5, "#ffb52e"]] as const) {
    const v = seg(u, wait, wait + 0.5);
    if (v <= 0 || v >= 1) continue;
    ctx.strokeStyle = colour;
    ctx.lineWidth = state.reach * 0.055 * (1 - v) + 2;
    ctx.beginPath();
    ctx.arc(x, y, r * lerp(0.1, 0.96, outCubic(v)), 0, TAU);
    ctx.stroke();
  }
}

function wipe(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const { x, y } = state.stage;
  const beat = Math.floor(t * 40);
  const u = seg(t, WIPE, 0.97);
  const r = (u * 0.35 + u * u * 0.85) * state.reach * 1.02;
  ctx.fillStyle = "#fffbe0";
  ctx.fillRect(0, 0, w, h);
  speedLines(ctx, state, t, Math.max(state.ball * 0.4, r), "#ffe67a", 54, 9);
  if (u > 0) {
    const wide = lerp(0.5, 1.1, u);
    const edge = (extra: number, colour: string) => {
      ctx.fillStyle = colour;
      ctx.beginPath();
      spikes(ctx, x, y, r + extra * wide, 26, 0.12, Math.floor(beat / 2));
      ctx.fill();
    };
    edge(108, "#ffe988");
    edge(78, "#ffd62e");
    edge(44, "#ff7a14");
    edge(11, INK);
    // Punches the hole that shows the new world.
    ctx.globalCompositeOperation = "destination-out";
    edge(0, "#000");
    ctx.globalCompositeOperation = "source-over";
  }
  if (u <= 0) return;
  // Dust left behind the ring, then debris flying past it.
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU + hash(i) * 0.4;
    const life = seg(u, 0.05 + hash(i, 1) * 0.15, 0.75 + hash(i, 2) * 0.25);
    const d = r * lerp(0.75, 0.93, hash(i, 3));
    drawPuff(ctx, "cloud", i, x + Math.cos(a) * d, y + Math.sin(a) * d, state.reach * 0.055 * hump(life) * lerp(0.7, 1.4, hash(i, 4)), a * 0.1);
  }
  for (const k of state.rocks) {
    const v = seg(u, 0, 0.6 + k.wait * 3);
    if (v >= 1) continue;
    const d = outCubic(v) * state.reach * k.far;
    drawRock(ctx, k.rock, x + Math.cos(k.angle) * d, y + Math.sin(k.angle) * d + v * v * h * 0.25, 1.5 * (1 - v * v), k.angle + k.spin * v);
  }
}

export const saiyan = define<State>({
  duration: 1600,
  cover: "#fffbe0",
  init,
  draw: (ctx, w, h, t, state) => (t < BLAST ? charge : t < 0.48 ? blast : wipe)(ctx, w, h, t, state),
});
