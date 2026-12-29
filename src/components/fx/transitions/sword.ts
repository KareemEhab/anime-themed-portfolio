import { TAU, clamp, inCubic, lerp, makeCanvas, outCubic, outExpo, polygon, rng, seg, type Ctx } from "../kit";
import { drawGlow, drawWedge } from "../sprites";
import { define, type Stage } from "./types";

/** A dive through coloured light, a white flash, then the white breaks into polygons. */
interface Shard {
  x: number;
  y: number;
  far: number;
  /** Direction away from the middle of the screen. */
  angle: number;
  /** Column of the picture sheet, and the rotation that fits the piece into its cell. */
  sprite: number;
  rest: number;
  spin: number;
  speed: number;
}
interface State {
  stage: Stage;
  streaks: { angle: number; z: number; colour: string; bold: boolean }[];
  shards: Shard[];
  cells: { x: number; y: number; far: number }[];
  sheet: HTMLCanvasElement;
  /** Width of one picture on the sheet, in CSS pixels. */
  tile: number;
}

const COLOURS = ["#1583d8", "#29c4f2", "#7a5cf0", "#ec4a9c", "#f59a16", "#3cc78a", "#0a5f96", "#9adcff"];
const TONES = ["#ffffff", "#e6f3fc", "#bfe1f7", "#6fbdec"];
const BREAK = 0.55;

/** Sheet columns: 0 plain cell, 1 cracked cell, 2-5 whole hexagons, 6-9 triangles. */
function paintSheet(size: number, tile: number, scale: number) {
  const hexagon = Array.from({ length: 6 }, (_, i): [number, number] => [Math.cos((i / 6) * TAU) * size, Math.sin((i / 6) * TAU) * size]);
  const third = size / Math.sqrt(3);
  const triangle = [1, 3, 5].map((i): [number, number] => [Math.cos((i / 6) * TAU + Math.PI / 6 + Math.PI) * third, Math.sin((i / 6) * TAU + Math.PI / 6 + Math.PI) * third]);
  return makeCanvas(tile * 10 * scale, tile * scale, (ctx) => {
    ctx.scale(scale, scale);
    ctx.lineJoin = "round";
    for (let i = 0; i < 10; i++) {
      ctx.save();
      ctx.translate(tile * (i + 0.5), tile / 2);
      ctx.beginPath();
      polygon(ctx, i < 6 ? hexagon : triangle);
      const tone = (i - 2) % 4;
      ctx.fillStyle = i < 2 ? "#ffffff" : TONES[tone];
      ctx.fill();
      const lines: [string, number][] =
        i === 0 ? [["#ffffff", 2.5]] : i === 1 ? [["#8fd2f7", 6], ["#0a7fce", 2]] : [[tone === 3 ? "#f08a00" : "#1583d8", 1.8]];
      for (const [colour, width] of lines) {
        ctx.strokeStyle = colour;
        ctx.lineWidth = width;
        ctx.stroke();
      }
      ctx.restore();
    }
  });
}

function init(stage: Stage): State {
  const rand = rng(stage.seed);
  const { w, h } = stage;
  const size = Math.sqrt((w * h) / 260);
  const cells: State["cells"] = [];
  const shards: Shard[] = [];
  const reach = Math.hypot(w, h) / 2;
  const stepX = size * 1.5;
  const stepY = size * Math.sqrt(3);
  for (let col = 0; (col - 0.5) * stepX < w + size; col++) {
    for (let row = 0; (row - 0.5) * stepY < h + stepY; row++) {
      const cx = col * stepX;
      const cy = row * stepY - (col % 2 ? stepY / 2 : 0);
      const far = Math.hypot(cx - w / 2, cy - h / 2) / reach;
      cells.push({ x: cx, y: cy, far });
      // A third of the cells stay whole hexagons. The rest split into six triangles.
      const whole = rand() < 0.35;
      for (let i = 0; i < (whole ? 1 : 6); i++) {
        const rest = i * (TAU / 6);
        const out = whole ? 0 : size / Math.sqrt(3);
        const x = cx + Math.cos(rest + Math.PI / 6) * out;
        const y = cy + Math.sin(rest + Math.PI / 6) * out;
        shards.push({
          x, y, far, rest,
          angle: Math.atan2(y - h / 2, x - w / 2),
          sprite: (whole ? 2 : 6) + Math.floor(rand() * TONES.length),
          spin: (rand() - 0.5) * 5,
          speed: lerp(0.5, 1.4, rand()),
        });
      }
    }
  }
  const tile = Math.ceil(size * 2 + 10);
  return {
    stage, cells, shards, tile,
    sheet: paintSheet(size, tile, stage.scale),
    streaks: Array.from({ length: 620 }, (_, i) => ({
      angle: rand() * TAU,
      z: rand(),
      // Grouped by colour, which keeps the stamping fast.
      colour: COLOURS[Math.floor((i / 620) * COLOURS.length)],
      bold: i % 2 === 0,
    })),
  };
}

function dive(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const { x, y } = state.stage;
  const reach = Math.hypot(w, h);
  ctx.save();
  // A target ring closes on the click, then the white opens from the same point.
  const lock = seg(t, 0, 0.1);
  const iris = seg(t, 0.07, 0.2);
  if (iris < 1) {
    for (const [k, width] of [[1.25, 3], [1, 5], [0.72, 11]] as const) {
      const r = lerp(reach * 0.34, 30, lock * lock) * k;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = i * (TAU / 4) + t * 14 * (k < 1 ? -1 : 1);
        ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        ctx.arc(x, y, r, a, a + 1.05);
      }
      // Two tones, so the ring shows on light and dark worlds alike.
      ctx.strokeStyle = "#0a5f96";
      ctx.lineWidth = width + 4;
      ctx.stroke();
      ctx.strokeStyle = "#7fdcff";
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  if (iris > 0) {
    const r = inCubic(iris) * reach * 1.05 + 14 * iris;
    ctx.fillStyle = "#29c4f2";
    ctx.beginPath();
    ctx.arc(x, y, r + 16, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    if (iris < 1) ctx.clip();
  }
  const pull = outCubic(seg(t, 0.1, 0.36));
  const cx = lerp(x, w / 2, pull);
  const cy = lerp(y, h / 2, pull);
  const travel = 0.6 * t + 4.5 * t ** 3;
  const length = 0.035 + 1.3 * t * t;
  if (iris > 0) {
    ctx.globalAlpha = seg(t, 0.07, 0.12);
    for (const s of state.streaks) {
      // Even steps in depth become growing steps on screen, as they do in a real tunnel.
      const depth = (s.z + travel) % 1;
      const near = 0.024 * Math.exp(depth * 4.4);
      const back = 0.024 * Math.exp((depth - length) * 4.4);
      if (back > 0.7) continue;
      const half = clamp(near * (s.bold ? 30 : 13), 0.8, 17);
      drawWedge(ctx, s.colour, cx, cy, s.angle, back * reach, Math.min(near, 0.9) * reach, half);
    }
    ctx.globalAlpha = 1;
    const flash = seg(t, 0.37, 0.48);
    drawGlow(ctx, "255,255,255", cx, cy, reach * (0.13 + 0.04 * outCubic(iris) + 1.9 * inCubic(flash)));
    if (flash > 0) {
      ctx.fillStyle = `rgba(255,255,255,${inCubic(flash)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }
  ctx.restore();
}

function shatter(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const { sheet, tile, stage } = state;
  const reach = Math.hypot(w, h) / 2;
  const cut = tile * stage.scale;
  const put = (column: number) => ctx.drawImage(sheet, column * cut, 0, cut, cut, -tile / 2, -tile / 2, tile, tile);
  // Blue light runs through the cracks from the middle outwards, one cell after another.
  const cracks = outCubic(seg(t, 0.49, BREAK + 0.05)) * 1.3;
  // Plain cells first, so they never cover the lines of a cracked neighbour.
  for (const column of [0, 1]) {
    for (const cell of state.cells) {
      if (t > BREAK + cell.far * 0.17 || Number(cell.far < cracks) !== column) continue;
      ctx.save();
      ctx.translate(cell.x, cell.y);
      put(column);
      ctx.restore();
    }
  }
  for (const s of state.shards) {
    const at = BREAK + s.far * 0.17;
    const u = seg(t, at, at + 0.25 + 0.03 * s.speed);
    if (u <= 0 || u >= 1) continue;
    const push = outCubic(u) * reach * 0.16 * s.speed + inCubic(u) * reach * 0.3;
    ctx.save();
    ctx.translate(s.x + Math.cos(s.angle) * push, s.y + Math.sin(s.angle) * push - u * u * 60);
    const k = (1 - u) ** 0.7;
    ctx.rotate(s.spin * u);
    // Squash one axis so the piece seems to turn in space.
    ctx.scale(k * Math.cos(u * 5 * s.speed), k);
    ctx.rotate(s.rest);
    put(s.sprite);
    ctx.restore();
  }
  const ring = seg(t, BREAK, 0.86);
  if (ring > 0 && ring < 1) {
    ctx.strokeStyle = `rgba(41,196,242,${1 - ring})`;
    ctx.lineWidth = 26 * (1 - ring) + 2;
    ctx.beginPath();
    const r = outExpo(ring) * reach * 0.95;
    for (let i = 0; i <= 6; i++) ctx.lineTo(w / 2 + Math.cos((i / 6) * TAU) * r, h / 2 + Math.sin((i / 6) * TAU) * r);
    ctx.stroke();
  }
}

export const sword = define<State>({
  duration: 1500,
  cover: "#ffffff",
  init,
  draw: (ctx, w, h, t, state) => (t < 0.49 ? dive : shatter)(ctx, w, h, t, state),
});
