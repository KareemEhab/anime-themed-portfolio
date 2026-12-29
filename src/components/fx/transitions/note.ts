import { TAU, hash, hump, inOut, lerp, makeCanvas, outCubic, polygon, rng, seg, type Ctx } from "../kit";
import { ember, feather, stamp } from "../sprites";
import { define, type Stage } from "./types";

/** Black pages flip in, a pen writes the name on the last one, then the page burns away. */
interface Fire {
  x: number;
  y: number;
  wait: number;
  edge: number[];
}
interface Lettering {
  size: number;
  lines: { image: HTMLCanvasElement; width: number; from: number; to: number; letters: number; y: number }[];
}
interface State {
  stage: Stage;
  lettering: Lettering | null;
  fires: Fire[];
  falling: { x: number; wait: number; size: number; spin: number; grey: boolean }[];
  sparks: { x: number; y: number; luck: number }[];
}

const FLIPS = 6;
const EDGE_POINTS = 100;
const WRITE = [0.4, 0.62] as const;
const BURN = 0.67;
/** The deepest dent in a burnt edge, as a share of its radius. */
const DENT = 0.72;
const spread = (u: number, reach: number) => (u * 0.35 + u * u * 0.75) * reach;

function init(stage: Stage): State {
  const rand = rng(stage.seed);
  const { w, h, x, y } = stage;
  const spots = [[x, y], [w * 0.05, h * 0.95], [w * 0.96, h * 0.08], [w * 0.62, h * 0.98], [w * 0.2, h * 0.02]];
  return {
    stage,
    lettering: null,
    fires: spots.map(([fx, fy], i) => {
      const phase = [rand() * TAU, rand() * TAU, rand() * TAU];
      return {
        x: fx,
        y: fy,
        wait: BURN + i * 0.022,
        edge: Array.from({ length: EDGE_POINTS }, (_, k) => {
          const a = (k / EDGE_POINTS) * TAU;
          return 1 + 0.12 * Math.sin(a * 3 + phase[0]) + 0.08 * Math.sin(a * 7 + phase[1]) + 0.045 * Math.sin(a * 17 + phase[2]) + (rand() - 0.5) * 0.045;
        }),
      };
    }),
    falling: Array.from({ length: 9 }, (_, i) => ({
      x: (i + rand()) / 9,
      wait: 0.34 + rand() * 0.24,
      size: lerp(0.55, 1.25, rand()),
      spin: (rand() - 0.5) * 3,
      grey: i % 3 === 0,
    })),
    sparks: Array.from({ length: 44 }, () => ({ x: rand(), y: rand(), luck: rand() })),
  };
}

/** One page sweeping in from the right. Its free edge is closer to us, so it is taller. */
function page(ctx: Ctx, w: number, h: number, u: number, paper: boolean) {
  const e = inOut(u);
  const lift = hump(e) * h * 0.2;
  const x = lerp(w * 1.12, -w * 0.02, e);
  const bend = hump(e) * w * 0.09;
  const right = w * 1.12;
  if (u < 1) {
    const reach = 40 + 130 * hump(e);
    const shadow = ctx.createLinearGradient(x - bend * 0.5 - reach, 0, x + 10, 0);
    shadow.addColorStop(0, "rgba(0,0,0,0)");
    shadow.addColorStop(1, "rgba(0,0,0,.6)");
    ctx.fillStyle = shadow;
    ctx.fillRect(x - bend * 0.5 - reach, 0, reach + bend + 10, h);
  }
  ctx.beginPath();
  ctx.moveTo(x, -lift);
  ctx.quadraticCurveTo(x - bend, h * 0.5, x, h + lift);
  ctx.quadraticCurveTo(lerp(x, right, 0.4), h + lift * 0.2, right, h + 4);
  ctx.lineTo(right, -4);
  ctx.quadraticCurveTo(lerp(x, right, 0.4), -lift * 0.2, x, -lift);
  ctx.closePath();
  const shade = ctx.createLinearGradient(x, 0, x + w * 0.6, 0);
  if (paper) {
    shade.addColorStop(0, u < 1 ? "#ffffff" : "#f2efe6");
    shade.addColorStop(0.35, u < 1 ? "#d9d4c6" : "#f2efe6");
    shade.addColorStop(1, "#f2efe6");
  } else {
    shade.addColorStop(0, "#4a4152");
    shade.addColorStop(0.18, "#241d2a");
    shade.addColorStop(1, "#100c13");
  }
  ctx.fillStyle = shade;
  ctx.fill();

  const rows = Math.max(12, Math.round(h / 46));
  ctx.beginPath();
  for (let i = 2; i < rows; i++) {
    const k = i / rows;
    // Starts exactly on the curved edge, so no clipping is needed.
    ctx.moveTo(x - bend * 2 * k * (1 - k), lerp(-lift, h + lift, k));
    ctx.quadraticCurveTo(lerp(x, right, 0.4), lerp(-lift * 0.2, h + lift * 0.2, k), right, h * k);
  }
  ctx.strokeStyle = paper ? "#b9bfd0" : "#574d61";
  ctx.lineWidth = paper ? 1.5 : 2;
  ctx.stroke();
  const margin = x + (right - x) * 0.13;
  ctx.beginPath();
  ctx.moveTo(margin, -lift);
  ctx.quadraticCurveTo(margin - bend * 0.8, h / 2, margin, h + lift);
  ctx.moveTo(margin + 6, -lift);
  ctx.quadraticCurveTo(margin + 6 - bend * 0.8, h / 2, margin + 6, h + lift);
  ctx.strokeStyle = paper ? "#d9808a" : "#8e2536";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // Lit paper edge.
  ctx.beginPath();
  ctx.moveTo(x, -lift);
  ctx.quadraticCurveTo(x - bend, h * 0.5, x, h + lift);
  ctx.strokeStyle = paper ? "#fffdf6" : "#8b8196";
  ctx.lineWidth = 3;
  ctx.stroke();
}

function pen(ctx: Ctx, x: number, y: number, size: number, angle: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size);
  ctx.lineJoin = "round";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#0b090d";
  // Nib
  ctx.fillStyle = "#e9e4ee";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(11, -14, 10, -38);
  ctx.lineTo(-10, -38);
  ctx.quadraticCurveTo(-11, -14, 0, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(0, -24);
  ctx.stroke();
  // Grip, barrel, light
  ctx.fillStyle = "#c01f38";
  ctx.fillRect(-13, -52, 26, 15);
  ctx.strokeRect(-13, -52, 26, 15);
  ctx.fillStyle = "#1b151f";
  ctx.beginPath();
  ctx.moveTo(-14, -52);
  ctx.lineTo(-17, -190);
  ctx.quadraticCurveTo(0, -212, 17, -190);
  ctx.lineTo(14, -52);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#7d7288";
  ctx.fillRect(-8, -180, 5, 118);
  ctx.restore();
}

/** Draws the words once. They are then uncovered from left to right. */
function letter(w: number, h: number, stage: Stage): Lettering {
  // Tall screens get one word per line, so the writing stays big.
  const words = h > w ? stage.title.split(" ") : [stage.title];
  const font = (px: number) => `${px}px ${stage.hand}`;
  const probe = makeCanvas(1, 1).getContext("2d");
  const measure = (word: string) => {
    if (!probe) return 1;
    probe.font = font(100);
    return Math.max(1, probe.measureText(word).width / 100);
  };
  const widths = words.map(measure);
  const size = Math.min((w * 0.74) / Math.max(...widths), (h * 0.42) / words.length);
  const total = widths.reduce((sum, width) => sum + width, 0);
  let done = 0;
  const lines = words.map((word, row) => {
    const width = widths[row] * size;
    const from = done / total;
    done += widths[row];
    const image = makeCanvas((width + size * 0.6) * stage.scale, size * 1.9 * stage.scale, (c) => {
      c.scale(stage.scale, stage.scale);
      c.font = font(size);
      c.fillStyle = "#15111a";
      c.fillText(word, size * 0.3, size * 1.25);
    });
    return { image, width, from, to: done / total, letters: word.length, y: (row - (words.length - 1) / 2) * size * 0.95 };
  });
  return { size, lines };
}

function writing(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const u = seg(t, WRITE[0], WRITE[1]);
  if (u <= 0) return;
  const { stage } = state;
  const { size, lines } = (state.lettering ??= letter(w, h, stage));
  const last = lines[lines.length - 1];
  ctx.save();
  ctx.translate(w / 2, h / 2 + size * 0.22);
  ctx.rotate(-0.045);
  let penX = 0, penY = 0, wiggle = 0;
  for (const line of lines) {
    const v = seg(u, line.from, line.to);
    if (v <= 0) continue;
    const left = -line.width / 2 - size * 0.3;
    const shown = (line.width + size * 0.6) * v;
    const pixels = Math.max(1, line.image.width * v);
    ctx.drawImage(line.image, 0, 0, pixels, line.image.height, left, line.y - size * 1.25, shown, size * 1.9);
    wiggle = Math.sin(v * line.letters * 5.2);
    penX = left + shown;
    penY = line.y - size * 0.2 + wiggle * size * 0.2;
  }
  // One quick stroke under the name.
  const under = seg(t, WRITE[1], WRITE[1] + 0.045);
  if (under > 0) {
    const from = last.width * 0.52;
    const low = last.y + size * 0.3;
    penX = lerp(from, -last.width * 0.42, outCubic(under));
    penY = low;
    ctx.strokeStyle = "#a4142a";
    ctx.lineCap = "round";
    ctx.lineWidth = Math.max(3, size * 0.028);
    ctx.beginPath();
    ctx.moveTo(from, low - size * 0.06);
    ctx.quadraticCurveTo((from + penX) / 2, low + size * 0.06, penX, low);
    ctx.stroke();
  }
  const leave = seg(t, WRITE[1] + 0.045, WRITE[1] + 0.12);
  pen(ctx, penX + leave * w * 0.3, penY - leave * h * 0.9, Math.max(0.55, size / 210), 0.62 + wiggle * 0.05);
  ctx.restore();
}

function burn(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const reach = Math.hypot(w, h);
  const live = state.fires
    .map((f) => ({ f, u: seg(t, f.wait, 0.99) }))
    .filter(({ u }) => u > 0);
  if (!live.length) return;
  /** Fills every burnt patch, grown by a margin. */
  const patch = (margin: number, colour: string) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    for (const { f, u } of live) {
      const r = spread(u, reach);
      polygon(ctx, f.edge.map((k, i) => {
        const a = (i / EDGE_POINTS) * TAU;
        return [f.x + Math.cos(a) * (r * k + margin), f.y + Math.sin(a) * (r * k + margin)] as const;
      }));
    }
    ctx.fill();
  };
  const flicker = 0.85 + 0.15 * hash(Math.floor(t * 70));
  // Only on the paper that is left: scorched, charred, then glowing. The last step cuts the hole.
  ctx.globalCompositeOperation = "source-atop";
  patch(60, "rgba(120,72,32,.45)");
  patch(28, "#1a0d08");
  patch(11 * flicker, "#e8420c");
  patch(5, "#ffc45c");
  ctx.globalCompositeOperation = "destination-out";
  patch(0, "#000");
  ctx.globalCompositeOperation = "source-over";
}

/** Embers lift off while the fire is spreading. */
function embers(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const heat = hump(seg(t, BURN, 1));
  if (heat <= 0) return;
  for (const s of state.sparks) {
    const life = (t * 2.2 + s.luck) % 1;
    const size = (4 + 9 * s.luck) * (1 - life) * heat;
    if (size < 0.5) continue;
    const drift = Math.sin(life * 6 + s.luck * 9) * 24;
    ctx.drawImage(ember(), s.x * w + drift - size * 2, s.y * h * 1.1 - life * h * 0.3 - size * 2, size * 4, size * 4);
  }
}

export const note = define<State>({
  duration: 1800,
  cover: "#f2efe6",
  init,
  draw(ctx, w, h, t, state) {
    // Once the first fire has passed the farthest corner, no paper is left to draw.
    const { x, y } = state.stage;
    const corner = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    const paper = spread(seg(t, state.fires[0].wait, 0.99), Math.hypot(w, h)) * DENT < corner;
    ctx.fillStyle = `rgba(8,6,10,${0.5 * seg(t, 0, 0.12)})`;
    if (t < 0.4) ctx.fillRect(0, 0, w, h);
    for (let i = 0; paper && i < FLIPS; i++) {
      const from = i * 0.045;
      const u = seg(t, from, from + 0.2);
      // Pages that are already under a landed page do not need drawing.
      if (u > 0 && seg(t, from + 0.045, from + 0.245) < 1) page(ctx, w, h, u, i === FLIPS - 1);
      else if (i === FLIPS - 1 && u >= 1) page(ctx, w, h, 1, true);
    }
    if (paper) {
      writing(ctx, w, h, t, state);
      burn(ctx, w, h, t, state);
    }
    embers(ctx, w, h, t, state);
    for (const f of state.falling) {
      const u = seg(t, f.wait, f.wait + 0.42);
      if (u <= 0 || u >= 1) continue;
      ctx.globalAlpha = 1 - seg(u, 0.85, 1);
      stamp(ctx, feather(f.grey ? "grey" : "black"), f.x * w + Math.sin(u * 7 + f.spin) * 50, lerp(-120, h * 1.05, u), f.size * Math.max(0.6, h / 900), f.spin + Math.sin(u * 7) * 0.7);
    }
    ctx.globalAlpha = 1;
  },
});
