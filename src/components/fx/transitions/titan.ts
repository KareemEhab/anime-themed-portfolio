import { hash, hump, inCubic, inOut, lerp, makeBolt, makeCanvas, outBack, outCubic, rng, seg, slash, strokeBolt, type Bolt, type Ctx } from "../kit";
import { drawGlow, drawPuff } from "../sprites";
import { coverWithPuffs, type Billow } from "./billow";
import { define, type Stage } from "./types";

/** Lightning hits, steam swallows the screen, then blades cut the steam in two. */
interface State {
  stage: Stage;
  strikes: Bolt[][];
  steam: Billow[];
  rim: (Billow & { side: number })[];
  snapshot: HTMLCanvasElement | null;
}

const STRIKES = [0.09, 0.17, 0.25];
const STRIKE_LENGTH = 0.075;
const BOLT = ["rgba(255,132,20,.6)", "#ffd84a", "#fffef0"] as const;
const CUT = -0.52;

function init(stage: Stage): State {
  const rand = rng(stage.seed);
  const { w, h, x, y } = stage;
  const strikes = STRIKES.map((_, i) =>
    Array.from({ length: 3 }, () => {
      const top = x + (rand() - 0.5) * w * (0.35 + i * 0.2);
      return makeBolt(rand, top, -40, x, y, 0.2, 8 + i * 2);
    }),
  );
  // A few giant puffs break up the rhythm of the bank.
  const steam = coverWithPuffs(rand, w, h, 40)
    .map((p) => ({ ...p, r: p.luck > 0.78 ? p.r * 1.5 : p.r }))
    .sort((a, b) => a.y - b.y);
  const reach = Math.hypot(w, h);
  const rim = Array.from({ length: 30 }, (_, i) => ({
    x: (i / 29 - 0.5) * reach * 1.1,
    y: 0,
    r: reach * lerp(0.045, 0.1, rand()),
    angle: (rand() - 0.5) * 0.8,
    variant: i,
    luck: rand(),
    side: i % 2 ? 1 : -1,
  }));
  return { stage, strikes, steam, rim, snapshot: null };
}

function steamBank(ctx: Ctx, w: number, h: number, t: number, state: State) {
  for (const p of state.steam) {
    const wait = 0.2 + (1 - p.y / h) * 0.13 + p.luck * 0.03;
    const u = seg(t, wait, wait + 0.13);
    if (u <= 0) continue;
    const y = p.y + (1 - outCubic(u)) * h * 0.4;
    // A darker puff peeks out behind each lit one, which gives the bank its depth.
    drawPuff(ctx, "gloom", p.variant + 1, p.x + p.r * (p.luck - 0.5) * 1.1, y - p.r * 0.42, p.r * 0.92 * outBack(u), -p.angle);
    drawPuff(ctx, "steam", p.variant, p.x, y, p.r * outBack(u), p.angle + (1 - u) * 0.8);
  }
  // Heat from the strike lights the steam, and shadow gathers at the bottom.
  const lit = seg(t, 0.24, 0.4);
  if (lit <= 0) return;
  ctx.globalAlpha = lit;
  const shade = ctx.createLinearGradient(0, h * 0.25, 0, h);
  shade.addColorStop(0, "rgba(58,52,38,0)");
  shade.addColorStop(1, "rgba(58,52,38,.5)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, h * 0.25, w, h * 0.75);
  ctx.globalAlpha = lit * lerp(0.75, 0.4, seg(t, 0.36, 0.5));
  drawGlow(ctx, "255,176,70", state.stage.x, state.stage.y, Math.max(w, h) * 0.5);
  ctx.globalAlpha = 1;
}

function strike(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const { x, y } = state.stage;
  const reach = Math.max(w, h);
  ctx.globalAlpha = outCubic(seg(t, 0, 0.09)) * 0.86;
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#14110f");
  sky.addColorStop(1, "#4a3016");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 1;

  // The air lights up around the point before the first bolt lands.
  ctx.globalCompositeOperation = "lighter";
  drawGlow(ctx, "255,150,40", x, y, reach * (0.12 + 0.5 * outCubic(seg(t, 0.03, 0.3))) * (0.86 + 0.14 * hash(Math.floor(t * 60))));
  ctx.globalCompositeOperation = "source-over";

  STRIKES.forEach((at, i) => {
    const u = (t - at) / STRIKE_LENGTH;
    if (u < 0 || u >= 1) return;
    ctx.globalAlpha = u < 0.7 ? 1 : (1 - u) / 0.3;
    const bolt = state.strikes[i][Math.floor(u * 3)];
    strokeBolt(ctx, bolt, Math.max(16, reach * 0.017) * (1 + i * 0.35) * (1.15 - u * 0.5), BOLT);
    // Shock ring and flying earth where it lands.
    ctx.strokeStyle = "#fff3b8";
    ctx.lineWidth = 7 * (1 - u) + 1;
    ctx.beginPath();
    ctx.ellipse(x, y, reach * 0.24 * outCubic(u), reach * 0.07 * outCubic(u), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    for (let k = 0; k < 16; k++) {
      const a = Math.PI * (1.04 + 0.92 * (k / 15)) + (hash(k, i) - 0.5) * 0.12;
      const from = reach * (0.03 + 0.16 * outCubic(u));
      const to = from + reach * 0.09 * hash(k, i + 7) * (1 - u);
      ctx.moveTo(x + Math.cos(a) * from, y + Math.sin(a) * from);
      ctx.lineTo(x + Math.cos(a) * to, y + Math.sin(a) * to);
    }
    ctx.lineWidth = 4;
    ctx.stroke();
    // Only the first and last bolts flash the screen, to stay well under three flashes a second.
    if (i !== 1 && u < 0.3) {
      ctx.globalAlpha = 0.85 * (1 - u / 0.3);
      ctx.fillStyle = "#fffbe6";
      ctx.fillRect(0, 0, w, h);
    }
    ctx.globalAlpha = 1;
  });
  steamBank(ctx, w, h, t, state);
}

function cut(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const { stage } = state;
  if (!state.snapshot) {
    state.snapshot = makeCanvas(w * stage.scale, h * stage.scale, (c) => {
      c.fillStyle = "#dcdfd2";
      c.fillRect(0, 0, c.canvas.width, c.canvas.height);
      c.scale(stage.scale, stage.scale);
      steamBank(c, w, h, 0.5, state);
    });
  }
  const reach = Math.hypot(w, h);
  const open = seg(t, 0.6, 1);
  const gap = (inOut(open) * 0.45 + open * open * 0.45 + outCubic(open) * 0.1) * reach * 0.62;
  const cos = Math.cos(CUT);
  const sin = Math.sin(CUT);
  for (const side of [-1, 1]) {
    const dx = -sin * gap * side;
    const dy = cos * gap * side;
    ctx.save();
    ctx.translate(dx, dy);
    ctx.beginPath();
    // Half-plane on this side of the cut.
    const px = w / 2, py = h / 2;
    ctx.moveTo(px - cos * reach, py - sin * reach);
    ctx.lineTo(px + cos * reach, py + sin * reach);
    ctx.lineTo(px + cos * reach - sin * reach * side, py + sin * reach + cos * reach * side);
    ctx.lineTo(px - cos * reach - sin * reach * side, py - sin * reach + cos * reach * side);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    ctx.drawImage(state.snapshot, 0, 0, w, h);
    ctx.restore();
    if (open > 0) {
      for (const p of state.rim) {
        if (p.side !== side) continue;
        const sway = (p.luck - 0.5) * 40;
        const grow = outBack(seg(open, 0, 0.25)) * (1 - 0.6 * inCubic(open));
        drawPuff(ctx, "steam", p.variant, px + cos * p.x, py + sin * p.x + sway * open, p.r * grow, p.angle + open * side * 0.5);
      }
    }
    ctx.restore();
  }
  const line = (angle: number, from: number, width: number, reverse: boolean) => {
    const c = Math.cos(angle) * reach * 0.62 * (reverse ? -1 : 1);
    const s = Math.sin(angle) * reach * 0.62 * (reverse ? -1 : 1);
    slash(ctx, w / 2 - c, h / 2 - s, w / 2 + c, h / 2 + s, width, seg(t, from, from + 0.2), "#ffffff", "#26302a");
  };
  line(CUT, 0.535, reach * 0.022, false);
  line(-CUT * 1.25, 0.59, reach * 0.017, true);
  // Loose wisps drift up through the gap.
    state.rim.forEach((p, i) => {
    if (i % 3) return;
    const fade = seg(open, p.luck * 0.2, 0.7 + p.luck * 0.3);
    drawPuff(ctx, "steam", p.variant, w / 2 + p.x * 0.75, h * (0.5 + 0.42 * (hash(i) * 2 - 1) - 0.3 * open), p.r * 0.6 * hump(fade), p.angle + open);
  });
  ctx.globalAlpha = 1;
}

export const titan = define<State>({
  duration: 1600,
  cover: "#dcdfd2",
  init,
  draw: (ctx, w, h, t, state) => (t < 0.5 ? strike : cut)(ctx, w, h, t, state),
});
