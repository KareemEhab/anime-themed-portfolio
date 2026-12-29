import { TAU, inCubic, inOut, lerp, outBack, outCubic, polygon, rng, seg, type Ctx } from "../kit";
import { drawPuff, leaf, stamp } from "../sprites";
import { coverWithPuffs, type Billow } from "./billow";
import { define, type Stage } from "./types";

/** An ink seal is brushed around the click, pops into smoke, and leaves blow out as it clears. */
interface State {
  stage: Stage;
  smoke: (Billow & { far: number; heading: number })[];
  hairs: { offset: number; width: number; from: number; to: number }[];
  marks: { angle: number; from: number; to: number; width: number }[];
  leaves: { angle: number; far: number; size: number; spin: number; variant: number; wait: number }[];
  star: number[];
}

const INK = "#23150a";
const POP = 0.21;

function init(stage: Stage): State {
  const rand = rng(stage.seed);
  const { w, h, x, y } = stage;
  const reach = Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y));
  const smoke = coverWithPuffs(rand, w, h)
    .map((p) => ({ ...p, far: Math.hypot(p.x - x, p.y - y) / reach, heading: Math.atan2(p.y - y, p.x - x) }))
    .sort((a, b) => b.far - a.far);
  return {
    stage,
    smoke,
    hairs: Array.from({ length: 15 }, (_, i) => ({
      offset: (i / 14 - 0.5) * 2,
      width: lerp(0.5, 1.5, rand()),
      from: rand() * 0.1 + Math.abs(i / 14 - 0.5) * 0.1,
      to: 1 - rand() * 0.16 - Math.abs(i / 14 - 0.5) * 0.12,
    })),
    marks: Array.from({ length: 12 }, (_, i) => ({
      angle: (i / 12) * TAU + (rand() - 0.5) * 0.14,
      from: lerp(0.4, 0.55, rand()),
      to: lerp(1.2, 1.55, rand()),
      width: lerp(0.05, 0.1, rand()),
    })),
    leaves: Array.from({ length: 46 }, (_, i) => ({
      angle: rand() * TAU,
      far: lerp(0.35, 1.15, rand()),
      size: lerp(0.45, 1.15, rand()) * Math.max(0.62, Math.min(w, h) / 950),
      spin: lerp(5, 13, rand()) * (i % 2 ? 1 : -1),
      variant: i % 5 === 0 ? 2 : i % 2,
      wait: rand() * 0.16,
    })),
    star: Array.from({ length: 28 }, (_, i) => (i % 2 ? lerp(0.42, 0.56, rand()) : lerp(0.8, 1.25, rand()))),
  };
}

function seal(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const { x, y } = state.stage;
  const base = Math.max(110, Math.min(w, h) * 0.2);
  // Pulls inwards for a moment before the pop.
  const squeeze = 1 - 0.62 * inCubic(seg(t, 0.155, POP));
  const r = base * squeeze;
  const drawn = inOut(seg(t, 0.005, 0.12));
  const turn = t * 2.4;
  ctx.fillStyle = `rgba(255,244,216,${0.62 * outCubic(seg(t, 0, 0.1))})`;
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  ctx.strokeStyle = INK;
  // Dry brush: many hairs that start and lift off at different points.
  for (const hair of state.hairs) {
    const from = hair.from * TAU + turn;
    const to = from + Math.max(0, Math.min(drawn, hair.to) - hair.from) * TAU;
    if (to <= from) continue;
    ctx.lineWidth = base * 0.022 * hair.width;
    ctx.beginPath();
    ctx.arc(x, y, r * (1 + hair.offset * 0.1), from, to);
    ctx.stroke();
  }
  ctx.fillStyle = INK;
  state.marks.forEach((m, i) => {
    const u = outCubic(seg(t, 0.03 + i * 0.007, 0.075 + i * 0.007));
    if (u <= 0) return;
    const a = m.angle + turn;
    const tip = lerp(m.from, m.to, u);
    const cos = Math.cos(a), sin = Math.sin(a), k = m.width * r;
    ctx.beginPath();
    ctx.moveTo(x + cos * r * m.from - sin * k, y + sin * r * m.from + cos * k);
    ctx.quadraticCurveTo(x + cos * r * 0.95 - sin * k * 1.5, y + sin * r * 0.95 + cos * k * 1.5, x + cos * r * tip, y + sin * r * tip);
    ctx.quadraticCurveTo(x + cos * r * 0.9 + sin * k * 0.4, y + sin * r * 0.9 - cos * k * 0.4, x + cos * r * m.from + sin * k * 0.7, y + sin * r * m.from - cos * k * 0.7);
    ctx.closePath();
    ctx.fill();
  });
  // Red stamp in the middle.
  const press = seg(t, 0.11, 0.145);
  if (press > 0) {
    const s = r * 0.27 * lerp(1.7, 1, outCubic(press));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.12);
    ctx.fillStyle = "#c4320a";
    ctx.beginPath();
    ctx.roundRect(-s, -s, s * 2, s * 2, s * 0.22);
    ctx.fill();
    ctx.strokeStyle = "#fff4d8";
    ctx.lineWidth = s * 0.17;
    ctx.beginPath();
    ctx.moveTo(-s * 0.55, -s * 0.5);
    ctx.lineTo(s * 0.55, -s * 0.5);
    ctx.moveTo(0, -s * 0.5);
    ctx.lineTo(0, s * 0.6);
    ctx.moveTo(-s * 0.5, s * 0.1);
    ctx.lineTo(s * 0.5, s * 0.1);
    ctx.stroke();
    ctx.restore();
  }
}

export const ninja = define<State>({
  duration: 1600,
  cover: "#fff0cf",
  init,
  draw(ctx, w, h, t, state) {
    const { x, y } = state.stage;
    const reach = Math.hypot(w, h);
    if (t < POP) return seal(ctx, w, h, t, state);

    const pop = seg(t, POP, POP + 0.12);
    if (pop < 1) {
      ctx.fillStyle = `rgba(255,244,216,${0.62 + 0.38 * pop})`;
      ctx.fillRect(0, 0, w, h);
      const r = outCubic(pop) * reach * 0.42;
      for (const [k, colour] of [[1.05, INK], [1, "#ff9a33"], [0.72, "#ffffff"]] as const) {
        ctx.fillStyle = colour;
        ctx.beginPath();
        polygon(ctx, state.star.map((d, i) => {
          const a = (i / state.star.length) * TAU + 0.1;
          return [x + Math.cos(a) * r * d * k, y + Math.sin(a) * r * d * k] as const;
        }));
        ctx.fill();
      }
    }
    if (t > 0.44 && t < 0.53) {
      ctx.fillStyle = "#e2b987";
      ctx.fillRect(0, 0, w, h);
    }
    // Far puffs sit behind, so the smoke seems to roll towards the edges.
    for (const p of state.smoke) {
      const wait = POP + p.far * 0.1 + p.luck * 0.02;
      const come = seg(t, wait, wait + 0.14);
      if (come <= 0) continue;
      const go = seg(t, 0.53 + p.far * 0.12 + p.luck * 0.08, 0.85 + p.luck * 0.14);
      if (go >= 1) continue;
      const e = outCubic(come);
      const drift = inCubic(go) * reach * 0.2 + go * 50;
      const px = lerp(x, p.x, e) + Math.cos(p.heading) * drift;
      const py = lerp(y, p.y, e) + Math.sin(p.heading) * drift - go * h * 0.07;
      drawPuff(ctx, "smoke", p.variant, px, py, p.r * outBack(come) * (1 - inOut(go)), p.angle + (1 - e) * 1.5 + go * 0.8);
    }
    for (const l of state.leaves) {
      const u = seg(t, 0.46 + l.wait, 0.86 + l.wait * 0.85);
      if (u <= 0 || u >= 1) continue;
      const a = l.angle + outCubic(u) * 2.3;
      const r = outCubic(u) * reach * 0.62 * l.far;
      ctx.globalAlpha = 1 - seg(u, 0.88, 1);
      stamp(ctx, leaf(l.variant), x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8 + u * u * h * 0.12, l.size * (0.5 + 0.8 * outCubic(u)), a + l.spin * u, Math.cos(l.spin * u * 1.4) * 0.8 + 0.2);
    }
    ctx.globalAlpha = 1;
  },
});
