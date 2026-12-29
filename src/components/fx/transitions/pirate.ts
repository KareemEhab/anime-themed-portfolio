import { TAU, hash, hump, inOut, lerp, outBack, rng, seg, type Ctx } from "../kit";
import { define, type Stage } from "./types";

/** The sea rises over the old world, a ship's wheel spins at the click, then the water drains away. */
interface State {
  stage: Stage;
  drops: { x: number; size: number; wait: number; far: number }[];
}

const INK = "#071c26";
const WATER = [["#8adbd2", "#ffffff"], ["#2f9aa3", "#d9fff6"], ["#17697a", "#8adbd2"], ["#0d3f50", "#5fc0bd"]] as const;
const FULL = 0.42;
const DRAIN = 0.56;

function init(stage: Stage): State {
  const rand = rng(stage.seed);
  return { stage, drops: Array.from({ length: 34 }, () => ({ x: rand(), size: lerp(4, 15, rand()), wait: rand(), far: rand() })) };
}

/** Pointed crests with round troughs, like a woodblock print. */
function crest(ctx: Ctx | Path2D, w: number, level: number, amp: number, len: number, shift: number) {
  const start = -((shift % len) + len);
  ctx.moveTo(start, level);
  for (let x = start; x < w + len; x += len) ctx.quadraticCurveTo(x + len * 0.42, level + amp * 2, x + len, level);
}

function wheel(ctx: Ctx, x: number, y: number, size: number, angle: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.lineCap = "round";
  for (const [extra, wood, brass] of [[7, INK, INK], [0, "#9a5a2e", "#e8b23a"]] as const) {
    ctx.strokeStyle = wood;
    ctx.lineWidth = size * 0.09 + extra;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      ctx.moveTo(Math.cos(a) * size * 0.2, Math.sin(a) * size * 0.2);
      ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
    }
    ctx.stroke();
    ctx.lineWidth = size * 0.15 + extra;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.68, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = brass;
    ctx.lineWidth = size * 0.04 + extra * 0.2;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.68, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = brass;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.2 + extra / 2, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function draw(ctx: Ctx, w: number, h: number, t: number, { stage, drops }: State) {
  const amp = Math.max(22, h * 0.045);
  const rising = t < DRAIN;
  WATER.forEach(([fill, foam], i) => {
    const late = (rising ? i : 3 - i) * 0.035;
    const u = rising ? inOut(seg(t, late, FULL - 0.105 + late)) : inOut(seg(t, DRAIN + late, 0.88 + late));
    const level = rising ? lerp(h + amp, -amp * 3, u) : lerp(-amp * 3, h + amp * 2, u);
    const len = w / lerp(3.2, 1.7, i / 3) + 120;
    const top = new Path2D();
    crest(top, w, level + Math.sin(t * 26 + i) * amp * 0.25, amp * lerp(0.8, 1.3, i / 3), len, t * len * (i % 2 ? 3.2 : -3.2) + len * 8 + i * 90);
    const body = new Path2D(top);
    body.lineTo(w + len * 2, h + 60);
    body.lineTo(-len * 2, h + 60);
    body.closePath();
    ctx.fillStyle = fill;
    ctx.fill(body);
    ctx.lineJoin = "round";
    ctx.strokeStyle = foam;
    ctx.lineWidth = amp * 0.24;
    ctx.stroke(top);
  });

  // Bubbles while the screen is under water.
  const under = seg(t, 0.3, 0.42) * (1 - seg(t, 0.56, 0.68));
  if (under > 0) {
    ctx.globalAlpha = under;
    ctx.strokeStyle = "#bff3ec";
    ctx.lineWidth = 3;
    for (const d of drops) {
      const y = h * (1.1 - ((t * (1.2 + d.far) + d.wait) % 1.2));
      ctx.beginPath();
      ctx.arc(d.x * w + Math.sin(t * 20 + d.wait * 9) * 12, y, d.size * 1.3, 0, TAU);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const show = seg(t, 0.24, 0.36);
  const leave = seg(t, 0.6, 0.76);
  if (show > 0 && leave < 1) {
    const size = Math.min(w, h) * 0.24 * outBack(show) * (1 - leave ** 2);
    const middle = seg(t, 0.24, 0.5);
    wheel(ctx, lerp(stage.x, w / 2, inOut(middle)), lerp(stage.y, h / 2, inOut(middle)), size, inOut(seg(t, 0.24, 0.78)) * TAU * 1.5);
  }
  // Spray thrown up by the first wave.
  ctx.fillStyle = "#e8fffb";
  for (const [i, d] of drops.entries()) {
    const u = seg(t, 0.04 + d.wait * 0.2, 0.3 + d.wait * 0.2);
    if (u <= 0 || u >= 1) continue;
    ctx.beginPath();
    ctx.arc(d.x * w + (hash(i) - 0.5) * 140 * u, h * (1 - d.wait * 0.4) - hump(u) * h * (0.2 + d.far * 0.4), d.size * (1 - u * 0.6), 0, TAU);
    ctx.fill();
  }
}

export const pirate = define<State>({ duration: 1700, cover: "#0d3f50", init, draw });
