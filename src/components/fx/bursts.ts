import type { Burst } from "@/lib/bus";
import type { ThemeId } from "@/themes/registry";
import { TAU, hash, makeCanvas, hump, inCubic, lerp, makeBolt, outBack, outCubic, outExpo, polygon, rng, seg, slash, strokeBolt, type Bolt, type Ctx } from "./kit";
import { digit, drawGlow, drawPuff, leaf, shuriken, stamp } from "./sprites";

interface Piece {
  angle: number;
  far: number;
  size: number;
  spin: number;
  luck: number;
}
export interface Hit {
  theme: ThemeId;
  x: number;
  y: number;
  /** 1 for a click, a bit over 2 for power 3. */
  k: number;
  age: number;
  life: number;
  turn: number;
  pieces: Piece[];
  bolts: Bolt[];
}

export function makeHit(theme: ThemeId, { x, y, power = 1 }: Burst, seed: number): Hit {
  const rand = rng(seed);
  const strength = Math.min(3, Math.max(0.5, power));
  const k = 0.7 + 0.5 * strength;
  const count = Math.round(8 + strength * 4);
  return {
    theme, x, y, k,
    age: 0,
    life: 560 + 130 * strength,
    turn: (rand() - 0.5) * 0.7,
    pieces: Array.from({ length: count }, (_, i) => ({
      angle: ((i + rand() * 0.8) / count) * TAU,
      far: lerp(0.5, 1.15, rand()),
      size: lerp(0.5, 1.2, rand()),
      spin: (rand() - 0.5) * 14,
      luck: rand(),
    })),
    bolts:
      theme !== "gate"
        ? []
        : Array.from({ length: 9 }, (_, i) => {
            const a = (i / 9) * TAU + rand();
            return makeBolt(rand, 0, 0, Math.cos(a) * 66 * lerp(0.6, 1.1, rand()), Math.sin(a) * 66 * lerp(0.6, 1.1, rand()), 0.42, 2);
          }),
  };
}

/** Picks n pieces from all the way round the circle. */
const around = (pieces: readonly Piece[], n: number) =>
  Array.from({ length: n }, (_, i) => pieces[Math.floor((i * pieces.length) / n)]);

type Draw = (ctx: Ctx, t: number, hit: Hit) => void;

/** Each effect is drawn around 0,0 at click size. t runs from 0 to 1. */
const EFFECTS: Record<ThemeId, Draw> = {
  titan(ctx, t, { pieces }) {
    around(pieces, 6).forEach((p, i) => {
      const u = seg(t, 0.06, 0.75 + p.luck * 0.25);
      if (u > 0 && u < 1) drawPuff(ctx, "steam", i, Math.cos(p.angle) * 32 * outCubic(u), Math.sin(p.angle) * 18 * outCubic(u) - 44 * u, 17 * p.size * outBack(Math.min(1, u * 4)) * (1 - inCubic(u)), p.spin * 0.04);
    });
    slash(ctx, -74, 46, 78, -50, 11, seg(t, 0, 0.55), "#ffffff", "#18201a");
    slash(ctx, 70, 52, -76, -44, 11, seg(t, 0.13, 0.7), "#ffffff", "#7c1f16");
    const spark = seg(t, 0.12, 0.5);
    if (spark > 0 && spark < 1) {
      ctx.strokeStyle = "#e88a1c";
      ctx.lineWidth = 2.6 * (1 - spark);
      ctx.beginPath();
      for (const p of pieces) {
        const r = 60 * p.far * outCubic(spark);
        ctx.moveTo(Math.cos(p.angle) * r, Math.sin(p.angle) * r);
        ctx.lineTo(Math.cos(p.angle) * (r + 13 * (1 - spark)), Math.sin(p.angle) * (r + 13 * (1 - spark)));
      }
      ctx.stroke();
    }
  },
  note(ctx, t, { pieces }) {
    const grow = outBack(seg(t, 0, 0.18));
    const fade = 1 - seg(t, 0.72, 1);
    ctx.globalAlpha = fade;
    const blob = new Path2D();
    const n = pieces.length * 2;
    // Smooth blob whose bumps line up with the drops.
    const at = (i: number) => {
      const p = pieces[Math.floor((((i % n) + n) % n) / 2)];
      const r = (i % 2 ? 12 + 8 * p.luck : 15 + 22 * p.size * p.luck) * grow;
      const a = (i / n) * TAU;
      return [Math.cos(a) * r, Math.sin(a) * r] as const;
    };
    for (let i = 0; i < n; i++) {
      const [ax, ay] = at(i);
      const [bx, by] = at(i + 1);
      if (!i) blob.moveTo((at(-1)[0] + ax) / 2, (at(-1)[1] + ay) / 2);
      blob.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2);
    }
    const fly = outCubic(seg(t, 0, 0.3));
    pieces.forEach((p, i) => {
      const r = 58 * p.far * fly;
      const x = Math.cos(p.angle) * r, y = Math.sin(p.angle) * r;
      blob.moveTo(x + 5 * p.size, y);
      blob.ellipse(x, y, 5.5 * p.size * grow, 3.4 * p.size * grow, p.angle, 0, TAU);
      if (i % 3) return;
      // Slow drip.
      const dx = Math.cos(p.angle) * 17, dy = Math.sin(p.angle) * 12 + 5;
      const length = 38 * p.size * outCubic(seg(t, 0.15, 0.9));
      blob.roundRect(dx - 2.2, dy, 4.4, length, 2.2);
      blob.moveTo(dx + 2.9, dy + length);
      blob.arc(dx, dy + length, 2.9, 0, TAU);
    });
    ctx.lineJoin = "round";
    // Dark enough to be ink on paper, light enough to show on the black page.
    ctx.strokeStyle = "#8a7d97";
    ctx.lineWidth = 2;
    ctx.stroke(blob);
    ctx.fillStyle = "#30273a";
    ctx.fill(blob);
    ctx.globalAlpha = 1;
    const spark = seg(t, 0.02, 0.4);
    if (spark < 1) {
      const long = 34 * hump(spark);
      ctx.fillStyle = "#ff3b4f";
      ctx.beginPath();
      polygon(ctx, [[-long, 0], [-3, -3], [0, -long], [3, -3], [long, 0], [3, 3], [0, long], [-3, 3]]);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-2, -2, 4, 4);
    }
  },
  gate(ctx, t, { pieces, bolts }) {
    const beat = Math.floor(t * 14);
    drawGlow(ctx, "255,146,56", 0, 0, 62 * (1 - t));
    if (t < 0.6) {
      ctx.globalAlpha = 1 - seg(t, 0.4, 0.6);
      for (let i = 0; i < 4; i++) {
        strokeBolt(ctx, bolts[(beat * 2 + i * 2) % bolts.length], 8, i % 2 ? ["#1f6b55", "#8fd6b8", "#f4fffb"] : ["#a84700", "#ff9238", "#fff0d2"]);
      }
      ctx.globalAlpha = 1;
    }
    around(pieces, 7).forEach((p, i) => {
      const u = outCubic(t);
      ctx.globalAlpha = 1 - seg(t, 0.65, 1);
      const value = Math.floor(hash(i, Math.floor(t * 9)) * 10);
      stamp(ctx, digit(value, i % 3 ? "amber" : "teal"), Math.cos(p.angle) * 76 * p.far * u, Math.sin(p.angle) * 66 * p.far * u + 26 * t * t, 0.3 * p.size, p.spin * 0.05 * t);
    });
    ctx.globalAlpha = 1;
  },
  sword(ctx, t, { pieces }) {
    const sweep = outExpo(seg(t, 0, 0.42));
    const gone = seg(t, 0.2, 0.8);
    if (gone < 1) {
      // Crescent built from straight facets, so it stays angular.
      for (const [radius, thick, colour] of [[60, 21, "#0a5f96"], [60, 15, "#29c4f2"], [61, 7, "#ffffff"]] as const) {
        const from = -2.5 + 2.7 * inCubic(gone), to = -2.5 + 3.5 * sweep;
        if (to <= from) break;
        const arc = (r: (u: number) => number) => Array.from({ length: 9 }, (_, i) => {
          const a = lerp(from, to, i / 8);
          return [Math.cos(a) * r(i / 8), Math.sin(a) * r(i / 8) * 0.82] as const;
        });
        ctx.fillStyle = colour;
        ctx.beginPath();
        polygon(ctx, [...arc(() => radius), ...arc((u) => radius - thick * hump(u * 0.92 + 0.04) * (1 - gone * 0.5)).reverse()]);
        ctx.fill();
      }
    }
    const hex = seg(t, 0, 0.5);
    if (hex < 1) {
      ctx.strokeStyle = `rgba(240,138,0,${1 - hex})`;
      ctx.lineWidth = 4 * (1 - hex) + 0.5;
      ctx.beginPath();
      polygon(ctx, Array.from({ length: 6 }, (_, i) => [Math.cos((i / 6) * TAU) * 46 * outCubic(hex), Math.sin((i / 6) * TAU) * 46 * outCubic(hex)] as const));
      ctx.stroke();
    }
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "#0a5f96";
    pieces.forEach((p, i) => {
      const r = 86 * p.far * outCubic(t);
      const s = 11 * p.size * (1 - t);
      const a = p.spin * t;
      ctx.fillStyle = ["#ffffff", "#9adcff", "#29c4f2"][i % 3];
      ctx.beginPath();
      polygon(ctx, [0, 1, 2].map((c) => [Math.cos(p.angle) * r + Math.cos(a + c * 2.1) * s, Math.sin(p.angle) * r - 20 * t + Math.sin(a + c * 2.1) * s * 0.8] as const));
      ctx.fill();
      ctx.stroke();
    });
  },
  ninja(ctx, t, { pieces, k }) {
    around(pieces, 7).forEach((p, i) => {
      const u = seg(t, p.luck * 0.08, 0.7 + p.luck * 0.3);
      if (u < 1) drawPuff(ctx, "smoke", i, Math.cos(p.angle) * 30 * p.far * outCubic(u), Math.sin(p.angle) * 24 * p.far * outCubic(u) - 24 * u, 20 * p.size * outBack(Math.min(1, u * 5)) * (1 - inCubic(u)), p.spin * 0.05);
    });
    around(pieces, 6).forEach((p, i) => {
      const u = outCubic(t);
      ctx.globalAlpha = 1 - seg(t, 0.8, 1);
      stamp(ctx, leaf(i), Math.cos(p.angle + t) * 84 * p.far * u, Math.sin(p.angle + t) * 66 * p.far * u + 30 * t * t, 0.32 * p.size, p.spin * t * 0.6, Math.cos(p.spin * t) * 0.7 + 0.3);
    });
    const stars = k > 1.5 ? 3 : 1;
    for (let i = 0; i < stars; i++) {
      const a = -0.6 + i * 2.1;
      const d = 112 * outCubic(t);
      ctx.globalAlpha = 1 - seg(t, 0.75, 1);
      stamp(ctx, shuriken(), Math.cos(a) * d, Math.sin(a) * d, 0.42, t * 16);
    }
    ctx.globalAlpha = 1;
  },
  saiyan(ctx, t, { pieces }) {
    const pop = outExpo(seg(t, 0, 0.45));
    const gone = seg(t, 0.25, 0.85);
    const beat = Math.floor(t * 12);
    for (const [colour, grow] of [["#0c1838", 1], ["#ffd62e", 0]] as const) {
      ctx.fillStyle = colour;
      ctx.beginPath();
      for (const p of pieces) {
        const edge = grow * (1 - gone);
        const from = lerp(20, 84, gone) * p.far - edge * 2;
        const to = 84 * p.far * pop + edge * 6;
        if (to <= from) continue;
        const half = 0.075 * p.size * (1 - gone) + edge * 0.03;
        ctx.moveTo(Math.cos(p.angle - half) * from, Math.sin(p.angle - half) * from);
        ctx.lineTo(Math.cos(p.angle) * to, Math.sin(p.angle) * to);
        ctx.lineTo(Math.cos(p.angle + half) * from, Math.sin(p.angle + half) * from);
        ctx.closePath();
      }
      ctx.fill();
    }
    const r = 31 * outBack(seg(t, 0, 0.14)) * (1 - inCubic(seg(t, 0.12, 0.6)));
    if (r > 0.5) {
      for (const [scale, colour] of [[1.13, "#0c1838"], [1, "#ff7a14"], [0.8, "#ffd62e"], [0.55, "#ffffff"]] as const) {
        ctx.fillStyle = colour;
        ctx.beginPath();
        polygon(ctx, Array.from({ length: 20 }, (_, i) => {
          const d = r * scale * (i % 2 ? 0.78 : 1 + 0.25 * hash(i, beat));
          return [Math.cos((i / 20) * TAU) * d, Math.sin((i / 20) * TAU) * d] as const;
        }));
        ctx.fill();
      }
    }
    const ring = seg(t, 0.04, 0.7);
    if (ring < 1) {
      for (const [extra, colour] of [[4, "#0c1838"], [0, "#ffffff"]] as const) {
        ctx.strokeStyle = colour;
        ctx.lineWidth = 7 * (1 - ring) + extra * (1 - ring);
        ctx.beginPath();
        ctx.arc(0, 0, lerp(30, 74, outCubic(ring)), 0, TAU);
        ctx.stroke();
      }
    }
  },
  element(ctx, t, { pieces, k }) {
    const u = outCubic(t);
    ctx.globalAlpha = 1 - t * t;
    pieces.forEach((p, i) => {
      const angle = p.angle + u * 1.6;
      const far = 78 * p.far * u;
      ctx.fillStyle = ["#fffaf0", "#e2683a", "#7d9a4a", "#4fa6c4"][i % 4];
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * far, Math.sin(angle) * far, (11 * p.size * (1 - t * 0.7)) / Math.sqrt(k), 0, TAU);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  },
  pirate(ctx, t, { pieces }) {
    // A splash: rings on the water, drops, and a few coins.
    for (const [wait, width] of [[0, 8], [0.14, 5]] as const) {
      const ring = seg(t, wait, 0.62 + wait);
      if (ring <= 0 || ring >= 1) continue;
      ctx.strokeStyle = wait ? "#8adbd2" : "#ffffff";
      ctx.lineWidth = width * (1 - ring);
      ctx.beginPath();
      ctx.ellipse(0, 16, 74 * outCubic(ring), 26 * outCubic(ring), 0, 0, TAU);
      ctx.stroke();
    }
    pieces.forEach((p, i) => {
      const x = Math.cos(p.angle) * 58 * p.far * outCubic(t);
      const y = 12 - hump(Math.min(1, t * 1.12)) * 66 * p.far * p.size + 34 * t * t;
      const s = 7 * p.size * (1 - inCubic(t));
      ctx.lineWidth = 2;
      if (i % 3 === 0) {
        ctx.fillStyle = "#e8b23a";
        ctx.strokeStyle = "#6a4408";
        ctx.beginPath();
        ctx.ellipse(x, y, s * Math.max(0.2, Math.abs(Math.cos(p.spin * t))), s, 0, 0, TAU);
      } else {
        ctx.fillStyle = i % 2 ? "#e8fffb" : "#4fb4b4";
        ctx.strokeStyle = "#0d3442";
        ctx.beginPath();
        ctx.moveTo(x, y - s * 1.5);
        ctx.quadraticCurveTo(x + s, y, x, y + s * 0.7);
        ctx.quadraticCurveTo(x - s, y, x, y - s * 1.5);
      }
      ctx.fill();
      ctx.stroke();
    });
  },
};

export function drawHit(ctx: Ctx, hit: Hit) {
  const t = Math.min(1, hit.age / hit.life);
  ctx.save();
  ctx.translate(hit.x, hit.y);
  ctx.rotate(hit.turn);
  ctx.scale(hit.k, hit.k);
  EFFECTS[hit.theme](ctx, t, hit);
  ctx.restore();
}

/** Quiet version for visitors who asked for less motion: one ring that only fades. */
function drawQuiet(ctx: Ctx, hit: Hit, colour: string) {
  ctx.globalAlpha = 1 - hit.age / hit.life;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(hit.x, hit.y, 22 * hit.k, 0, TAU);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

const MAX_HITS = 10;

/**
 * Draws one effect out of sight, so its sprites and brushes are ready before the first click needs them.
 * Reading the canvas back is what makes the graphics card do the work now.
 */
export function warmBurst(theme: ThemeId) {
  const scrap = makeCanvas(420, 420, (ctx) => {
    for (const power of [1, 2]) {
      const hit = makeHit(theme, { x: 210, y: 210, power }, 7919);
      for (const part of [0.1, 0.35, 0.7]) {
        hit.age = hit.life * part;
        drawHit(ctx, hit);
      }
    }
  });
  if ("createImageBitmap" in window) void createImageBitmap(scrap).then((image) => image.close(), () => undefined);
}

/** Click effects. The loop runs only while something is on screen. */
export function createBursts(canvas: HTMLCanvasElement, theme: () => ThemeId, quiet: () => boolean) {
  const ctx = canvas.getContext("2d");
  let hits: Hit[] = [];
  let raf = 0, last = 0, scale = 1, seed = 1;

  function resize() {
    scale = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
  }

  function tick(now: number) {
    if (!ctx) return;
    // The first frame can be stamped slightly before the click that started it.
    const elapsed = Math.max(0, Math.min(50, now - last));
    last = now;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    for (const hit of hits) hit.age += elapsed;
    hits = hits.filter((hit) => hit.age < hit.life);
    const calm = quiet();
    const colour = calm ? getComputedStyle(document.body).getPropertyValue("--accent") || "#888" : "";
    for (const hit of hits) {
      if (calm) drawQuiet(ctx, hit, colour);
      else drawHit(ctx, hit);
    }
    raf = hits.length ? requestAnimationFrame(tick) : 0;
  }

  resize();
  addEventListener("resize", resize);
  return {
    add(burst: Burst) {
      if (document.hidden) return;
      hits.push(makeHit(theme(), burst, seed++ * 7919));
      if (hits.length > MAX_HITS) hits.shift();
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    },
    dispose() {
      cancelAnimationFrame(raf);
      raf = 0;
      hits = [];
      removeEventListener("resize", resize);
    },
  };
}
