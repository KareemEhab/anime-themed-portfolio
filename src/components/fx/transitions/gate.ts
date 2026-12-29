import { hash, hump, inCubic, lerp, makeCanvas, outBack, outCubic, outExpo, rng, seg, type Ctx } from "../kit";
import { digit, drawGlow, tube } from "../sprites";
import { define, type Stage } from "./types";

/** The picture tears into slices, eight tubes settle on a new number, then an old screen switches on. */
interface State {
  stage: Stage;
  rows: { y: number; h: number; at: number }[];
  number: number[];
  noise: HTMLCanvasElement[];
  scan: CanvasPattern | null;
}

const BACK = "#1d140e";
const LOCK = 0.33;
const LOCK_STEP = 0.019;
const OFF = 0.57;
const LINE = 0.62;
const OPEN = 0.665;

function init(stage: Stage): State {
  const rand = rng(stage.seed);
  const rows: State["rows"] = [];
  for (let y = 0; y < stage.h; ) {
    const size = lerp(8, 58, rand() ** 1.6);
    // Tearing starts near the click and spreads.
    const far = Math.abs(y - stage.y) / stage.h;
    rows.push({ y, h: size, at: far * 0.08 + rand() ** 1.9 * 0.27 });
    y += size;
  }
  const noise = Array.from({ length: 3 }, () =>
    makeCanvas(192, 108, (c) => {
      const image = c.createImageData(192, 108);
      for (let i = 0; i < image.data.length; i += 4) {
        const v = rand();
        const teal = rand() < 0.16;
        image.data.set(v < 0.5 ? [29, 20, 14, 0] : teal ? [143, 214, 184, v * 190] : [255, 146, 56, v * v * 170], i);
      }
      c.putImageData(image, 0, 0);
    }),
  );
  const line = makeCanvas(4, 4, (c) => {
    c.fillStyle = "rgba(0,0,0,.42)";
    c.fillRect(0, 0, 4, 2);
  });
  return {
    stage,
    rows,
    number: [rand() < 0.5 ? 0 : 1, 10, ...Array.from({ length: 6 }, () => Math.floor(rand() * 10))],
    noise,
    scan: line.getContext("2d")?.createPattern(line, "repeat") ?? null,
  };
}

function slices(ctx: Ctx, w: number, t: number, state: State) {
  const beat = Math.floor(t * 46);
  state.rows.forEach((row, i) => {
    const u = t - row.at;
    if (u < 0) return;
    const settled = u > 0.09;
    const on = settled || hash(i, beat) > 0.25;
    if (!on) return;
    const kick = (hash(i * 3, beat) - 0.5) * w * 0.5 * Math.max(0, 1 - u / 0.14);
    const left = settled ? Math.min(0, kick) : Math.max(0, kick);
    const width = settled ? w * 1.3 : w * lerp(0.35, 1, hash(i, beat + 5));
    ctx.fillStyle = "#ff9238";
    ctx.fillRect(left - 14, row.y, width, row.h);
    ctx.fillStyle = "#8fd6b8";
    ctx.fillRect(left + 14, row.y, width, row.h);
    ctx.fillStyle = hash(i, beat + 9) > 0.93 ? "#6b4a31" : BACK;
    ctx.fillRect(left, row.y - 0.5, width, row.h + 1);
    if (!settled && row.h > 14) {
      ctx.fillStyle = "rgba(246,228,205,.75)";
      ctx.fillRect(left + width * hash(i, beat + 2), row.y + row.h * 0.4, w * 0.09, 3);
    }
  });
}

function tubes(ctx: Ctx, w: number, h: number, t: number, state: State) {
  const count = state.number.length;
  const cell = Math.min((w * 0.92) / count, (h * 0.5) / 1.84, 190);
  const tall = (cell * 220) / 120;
  const left = w / 2 - (cell * count) / 2;
  const top = h / 2 - tall / 2;
  const beat = Math.floor(t * 62);
  const done = LOCK + LOCK_STEP * (count - 1);
  const hit = seg(t, done, done + 0.09);
  state.number.forEach((value, i) => {
    const u = seg(t, 0.12 + i * 0.012, 0.24 + i * 0.012);
    if (u <= 0) return;
    const lockAt = LOCK + i * LOCK_STEP;
    const kick = hump(seg(t, lockAt, lockAt + 0.07)) * 0.09 + hump(hit) * 0.05;
    ctx.save();
    ctx.translate(left + cell * (i + 0.5), top + tall / 2 + (1 - outBack(u)) * h * 0.6);
    ctx.scale((cell / 120) * (1 + kick), (cell / 120) * (1 + kick));
    drawGlow(ctx, "255,120,30", 0, 8, 105 + kick * 420);
    ctx.drawImage(tube(), -60, -110);
    if (t >= lockAt || value === 10) {
      ctx.drawImage(digit(value), -60, -78);
      if (t < lockAt + 0.05) ctx.drawImage(digit(value), -60, -78);
    } else {
      // Two digits at once read as fast spinning.
      ctx.globalAlpha = 0.75;
      ctx.drawImage(digit(Math.floor(hash(i, beat) * 10)), -60, -78 + (hash(i, beat + 1) - 0.5) * 16);
      ctx.globalAlpha = 0.35;
      ctx.drawImage(digit(Math.floor(hash(i, beat - 1) * 10)), -60, -78);
    }
    ctx.restore();
  });
  if (hit > 0 && hit < 1) {
    ctx.fillStyle = `rgba(255,214,160,${0.55 * (1 - hit)})`;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = `rgba(255,240,210,${1 - hit})`;
    const spread = outCubic(hit) * (tall * 0.75);
    ctx.fillRect(0, h / 2 - spread - 2, w, 4);
    ctx.fillRect(0, h / 2 + spread - 2, w, 4);
  }
}

export const gate = define<State>({
  duration: 1600,
  cover: BACK,
  init,
  draw(ctx, w, h, t, state) {
    if (t < LINE) {
      if (t < 0.46) {
        ctx.fillStyle = `rgba(29,20,14,${0.6 * seg(t, 0, 0.16)})`;
        ctx.fillRect(0, 0, w, h);
        slices(ctx, w, t, state);
      }
      else {
        ctx.fillStyle = BACK;
        ctx.fillRect(0, 0, w, h);
      }
      const beat = Math.floor(t * 40);
      const off = inCubic(seg(t, OFF, LINE));
      if (off > 0) {
        ctx.fillStyle = "#070403";
        ctx.fillRect(0, 0, w, h);
      }
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(1 + off * 0.12, Math.max(0.004, 1 - off));
      ctx.translate(-w / 2, -h / 2);
      ctx.globalAlpha = 0.8 * seg(t, 0.2, 0.44) * (1 - 0.7 * seg(t, 0.47, 0.54));
      ctx.imageSmoothingEnabled = false;
      const flip = hash(beat) > 0.5 ? 1.25 : 1.7;
      // Keeps the noise square on tall screens.
      const wide = Math.max(w, (h * 16) / 9) * flip;
      ctx.drawImage(state.noise[beat % 3], (w - wide) * hash(beat, 1), (h - (wide * 9) / 16) * hash(beat, 2), wide, (wide * 9) / 16);
      ctx.imageSmoothingEnabled = true;
      ctx.globalAlpha = 1;
      if (state.scan) {
        ctx.globalAlpha = seg(t, 0.1, 0.4);
        ctx.fillStyle = state.scan;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
      }
      tubes(ctx, w, h, t, state);
      if (off > 0) {
        ctx.fillStyle = `rgba(255,236,206,${off})`;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();
      return;
    }
    // Power on: a thin line, then the picture opens up and down from it.
    const grow = seg(t, OPEN, 0.98);
    const open = grow * grow * (3 - 2 * grow);
    const half = open * h * 0.56;
    const mid = h / 2;
    ctx.fillStyle = "#070403";
    ctx.fillRect(0, 0, w, mid - half);
    ctx.fillRect(0, mid + half, w, h);
    const after = 1 - seg(t, OPEN, 0.95);
    if (open > 0) {
      ctx.fillStyle = `rgba(255,205,140,${0.6 * after})`;
      ctx.fillRect(0, mid - half, w, half * 2);
      if (state.scan) {
        ctx.globalAlpha = after;
        ctx.fillStyle = state.scan;
        ctx.fillRect(0, mid - half, w, half * 2);
        ctx.globalAlpha = 1;
      }
    }
    const reach = w * 0.5 * lerp(0.08, 1.02, outExpo(seg(t, LINE, OPEN)));
    const thick = lerp(7, 3, open);
    for (const side of [-1, 1]) {
      const y = mid + half * side;
      ctx.drawImage(glowStrip(), w / 2 - reach, y - 46, reach * 2, 92);
      ctx.fillStyle = "#fff6e2";
      ctx.fillRect(w / 2 - reach, y - thick / 2, reach * 2, thick);
    }
  },
});

let strip: HTMLCanvasElement | null = null;
function glowStrip() {
  strip ??= makeCanvas(8, 92, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 92);
    g.addColorStop(0, "rgba(255,146,56,0)");
    g.addColorStop(0.5, "rgba(255,170,90,.75)");
    g.addColorStop(1, "rgba(255,146,56,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 8, 92);
  });
  return strip;
}
