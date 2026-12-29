import { TAU, makeCanvas, polygon, rng, type Ctx } from "./kit";

/** Drawings made once on small canvases, then stamped many times per frame. */
const cache = new Map<string, HTMLCanvasElement>();
function once(key: string, width: number, height: number, paint: (ctx: Ctx) => void) {
  let image = cache.get(key);
  if (!image) {
    image = makeCanvas(width, height, paint);
    cache.set(key, image);
  }
  return image;
}

export function stamp(ctx: Ctx, image: HTMLCanvasElement, x: number, y: number, scale: number, angle = 0, flip = 1) {
  const cos = Math.cos(angle) * scale;
  const sin = Math.sin(angle) * scale;
  ctx.save();
  ctx.transform(cos, sin, -sin * flip, cos * flip, x, y);
  ctx.drawImage(image, -image.width / 2, -image.height / 2);
  ctx.restore();
}

interface PuffColours {
  ink: string;
  shade: string;
  base: string;
  light: string;
  line: number;
}
const PUFFS = {
  steam: { ink: "#5d6256", shade: "#a9ad9c", base: "#dcdfd2", light: "#fbfbf4", line: 5 },
  gloom: { ink: "#4b4a3c", shade: "#77776a", base: "#a7a899", light: "#c6c8b9", line: 4 },
  smoke: { ink: "#3a2210", shade: "#e2b987", base: "#fff0cf", light: "#fffdf3", line: 9 },
  cloud: { ink: "#0c1838", shade: "#bfe2f5", base: "#ffffff", light: "#ffffff", line: 11 },
} satisfies Record<string, PuffColours>;
export type PuffKind = keyof typeof PUFFS;
export const PUFF_VARIANTS = 4;

/** Cel-shaded cloud. Its solid part reaches 36% of the sprite width from the middle. */
export function puff(kind: PuffKind, variant: number, size = 512) {
  const v = variant % PUFF_VARIANTS;
  return once(`puff-${kind}-${v}-${size}`, size, size, (ctx) => {
    const { ink, shade, base, light, line } = PUFFS[kind];
    const rand = rng(91 + v * 17);
    ctx.scale(size / 512, size / 512);
    ctx.translate(256, 256);
    const count = 9 + (v % 3);
    const lobes = Array.from({ length: count }, (_, i) => {
      const a = (i / count) * TAU + rand() * 0.35;
      const r = 66 + rand() * 30;
      const d = 208 - r - rand() * 16;
      return { x: Math.cos(a) * d, y: Math.sin(a) * d, r };
    }).sort((a, b) => a.y - b.y);
    const disc = (x: number, y: number, r: number, colour: string) => {
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    };
    lobes.forEach((l) => disc(l.x, l.y, l.r + line, ink));
    disc(0, 0, 150, shade);
    for (const l of lobes) {
      disc(l.x, l.y, l.r, shade);
      ctx.save();
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r, 0, TAU);
      ctx.clip();
      disc(l.x - l.r * 0.16, l.y - l.r * 0.24, l.r * 0.95, base);
      if (l.y < 40) disc(l.x - l.r * 0.3, l.y - l.r * 0.42, l.r * 0.72, light);
      ctx.restore();
    }
    disc(-8, -14, 122, base);
    disc(-26, -40, 84, light);
    // A few curled ink lines give the volume a drawn look.
    ctx.strokeStyle = kind === "steam" || kind === "gloom" ? shade : ink;
    ctx.lineCap = "round";
    ctx.lineWidth = line * 0.75;
    for (let i = 0; i < 4; i++) {
      const a = 0.3 + i * 0.85 + rand() * 0.4;
      const r = 26 + rand() * 24;
      const x = Math.cos(a) * 112;
      const y = Math.sin(a) * 104;
      ctx.beginPath();
      ctx.arc(x, y, r, a - 1.1, a + 1);
      ctx.stroke();
    }
  });
}

/** Stamps a puff so that its solid part has radius r. */
export function drawPuff(ctx: Ctx, kind: PuffKind, variant: number, x: number, y: number, r: number, angle = 0) {
  if (r < 1) return;
  const image = puff(kind, variant, r < 70 ? 128 : 512);
  stamp(ctx, image, x, y, r / (image.width * 0.36), angle);
}

/** Small cartoon cloud with a flat bottom. */
export function cloudlet() {
  return once("cloudlet", 160, 96, (ctx) => {
    const lobes = [[38, 58, 22], [66, 42, 30], [102, 46, 26], [126, 62, 18]] as const;
    const shape = (grow: number, dx = 0, dy = 0) => {
      ctx.beginPath();
      for (const [x, y, r] of lobes) {
        ctx.moveTo(x + dx + r + grow, y + dy);
        ctx.arc(x + dx, y + dy, r + grow, 0, TAU);
      }
      ctx.roundRect(24 - grow + dx, 56 - grow + dy, 114 + grow * 2, 24 + grow * 2, 12 + grow);
      ctx.fill();
    };
    ctx.beginPath();
    ctx.rect(0, 0, 160, 84);
    ctx.clip();
    ctx.fillStyle = "#0c1838";
    shape(4);
    ctx.fillStyle = "#bfe2f5";
    shape(0);
    ctx.globalCompositeOperation = "source-atop";
    ctx.beginPath();
    ctx.rect(0, 0, 160, 80);
    ctx.clip();
    ctx.fillStyle = "#ffffff";
    shape(-3, -2, -7);
  });
}

/** A long soft streak of steam, built from many faint strokes. */
export function wisp(variant: number) {
  const v = variant % 3;
  return once(`wisp-${v}`, 360, 150, (ctx) => {
    ctx.lineCap = "round";
    const rand = rng(5 + v * 31);
    for (let i = 0; i < 4; i++) {
      const y = 45 + i * 20 + rand() * 8;
      const from = 50 + rand() * 70;
      const to = 230 + rand() * 80;
      const bend = 18 + rand() * 26;
      for (let width = 34; width > 3; width -= 5) {
        ctx.strokeStyle = "rgba(255,255,250,.11)";
        ctx.lineWidth = width * (1 - i * 0.13);
        ctx.beginPath();
        ctx.moveTo(from + width, y);
        ctx.bezierCurveTo(from + 70, y - bend, to - 80, y + bend, to - width, y - 6);
        ctx.stroke();
      }
    }
  });
}

/**
 * A thin triangle from a point at r1 to its full width at r2, along an angle.
 * Stamping one picture is far cheaper than filling hundreds of slim shapes.
 */
export function drawWedge(ctx: Ctx, colour: string, x: number, y: number, angle: number, r1: number, r2: number, half: number) {
  if (r2 <= r1) return;
  const image = once(`wedge-${colour}`, 512, 64, (c) => {
    c.fillStyle = colour;
    c.beginPath();
    polygon(c, [[0, 32], [510, 2], [510, 62]]);
    c.fill();
  });
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  ctx.save();
  ctx.transform(cos, sin, -sin, cos, x + cos * r1, y + sin * r1);
  ctx.drawImage(image, 0, -half, r2 - r1, half * 2);
  ctx.restore();
}

/** A tiny spark with its own halo, small enough to stamp by the dozen. */
export function ember() {
  return once("ember", 32, 32, (ctx) => {
    drawGlow(ctx, "255,120,40", 16, 16, 16);
    ctx.fillStyle = "#ffe2a6";
    ctx.beginPath();
    ctx.arc(16, 16, 3, 0, TAU);
    ctx.fill();
  });
}

/** Soft round light. Meant for the "lighter" blend mode or as a halo. */
export function glow(rgb: string) {
  return once(`glow-${rgb}`, 256, 256, (ctx) => {
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, `rgba(${rgb},1)`);
    g.addColorStop(0.25, `rgba(${rgb},.62)`);
    g.addColorStop(0.6, `rgba(${rgb},.16)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  });
}

export function drawGlow(ctx: Ctx, rgb: string, x: number, y: number, r: number) {
  if (r > 0) ctx.drawImage(glow(rgb), x - r, y - r, r * 2, r * 2);
}

export function feather(tone: "black" | "grey") {
  return once(`feather-${tone}`, 60, 176, (ctx) => {
    const [body, vein, rim] = tone === "black" ? ["#0b090d", "#4b4452", "#8d8496"] : ["#6e6777", "#a9a1b3", "#c9c2d1"];
    ctx.translate(30, 0);
    ctx.beginPath();
    ctx.moveTo(4, 6);
    ctx.bezierCurveTo(30, 34, 26, 92, 10, 132);
    ctx.lineTo(13, 118);
    ctx.lineTo(3, 142);
    ctx.lineTo(-7, 128);
    ctx.lineTo(-9, 134);
    ctx.bezierCurveTo(-28, 96, -20, 44, 4, 6);
    ctx.closePath();
    ctx.fillStyle = body;
    ctx.fill();
    ctx.strokeStyle = rim;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = vein;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let y = 34; y < 124; y += 9) {
      ctx.moveTo(1, y + 8);
      ctx.lineTo(17 - Math.abs(y - 74) * 0.06, y - 5);
      ctx.moveTo(1, y + 8);
      ctx.lineTo(-15 + Math.abs(y - 74) * 0.06, y - 3);
    }
    ctx.stroke();
    ctx.strokeStyle = rim;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(4, 8);
    ctx.quadraticCurveTo(-2, 90, 3, 172);
    ctx.stroke();
  });
}

const LEAVES = [["#3f7a2c", "#8dbb4a"], ["#2d5a2a", "#6fa03c"], ["#a83413", "#e8762c"]] as const;
export function leaf(variant: number) {
  const v = variant % LEAVES.length;
  return once(`leaf-${v}`, 96, 60, (ctx) => {
    const [dark, light] = LEAVES[v];
    ctx.translate(48, 30);
    const half = (sign: number) => {
      ctx.beginPath();
      ctx.moveTo(-32, 0);
      ctx.bezierCurveTo(-14, 26 * sign, 16, 26 * sign, 42, 0);
      ctx.closePath();
    };
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#23150a";
    ctx.lineWidth = 5;
    for (const sign of [1, -1]) {
      half(sign);
      ctx.stroke();
    }
    ctx.fillStyle = dark;
    half(1);
    ctx.fill();
    ctx.fillStyle = light;
    half(-1);
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-45, 3);
    ctx.quadraticCurveTo(-30, 0, 30, 0);
    for (const x of [-14, 0, 14]) {
      ctx.moveTo(x - 6, 0);
      ctx.lineTo(x + 4, -9);
      ctx.moveTo(x - 6, 0);
      ctx.lineTo(x + 4, 9);
    }
    ctx.stroke();
  });
}

export function shuriken() {
  return once("shuriken", 96, 96, (ctx) => {
    ctx.translate(48, 48);
    const star = Array.from({ length: 8 }, (_, i): [number, number] => {
      const r = i % 2 ? 14 : 43;
      const a = (i / 8) * TAU + (i % 2 ? 0.12 : 0);
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    ctx.beginPath();
    polygon(ctx, star);
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#fff4d8";
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.fillStyle = "#39424d";
    ctx.strokeStyle = "#14181d";
    ctx.lineWidth = 3;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#8d9aa8";
    for (let i = 0; i < 8; i += 2) {
      ctx.beginPath();
      polygon(ctx, [[0, 0], star[i], star[i + 1]]);
      ctx.fill();
    }
    ctx.fillStyle = "#14181d";
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "#fff4d8";
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, TAU);
    ctx.fill();
  });
}

/** Digits drawn as thin tube wires in a 60 x 100 box. */
const DIGITS = [
  "M30 8C52 8 54 30 54 50C54 70 52 92 30 92C8 92 6 70 6 50C6 30 8 8 30 8Z",
  "M17 24L32 8L32 92",
  "M8 30C8 1 52 1 52 30C52 52 8 70 8 92L53 92",
  "M9 22C16 2 52 4 50 28C49 46 34 47 24 47C38 47 54 52 53 70C52 98 12 98 7 76",
  "M42 92L42 8L6 66L55 66",
  "M49 8L14 8L10 46C24 34 53 38 53 64C53 98 14 98 7 78",
  "M46 9C22 18 7 44 7 66C7 100 53 100 53 66C53 38 14 36 8 62",
  "M7 8L53 8C38 36 26 62 24 92",
  "M30 46C4 42 6 8 30 8C54 8 56 42 30 46C0 50 0 92 30 92C60 92 60 50 30 46Z",
  "M52 36C52 4 7 4 7 36C7 64 46 64 52 38C52 60 38 84 16 91",
];

/** A lit wire digit. 10 is the decimal point. */
export function digit(n: number, tone: "amber" | "teal" = "amber") {
  return once(`digit-${tone}-${n}`, 120, 160, (ctx) => {
    const [halo, wire, core] = tone === "amber" ? ["#ff6a00", "#ff9238", "#fff0d2"] : ["#2fae88", "#8fd6b8", "#f0fff8"];
    const path = n === 10 ? new Path2D("M28 90L32 90") : new Path2D(DIGITS[n]);
    ctx.translate(30, 30);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = halo;
    ctx.strokeStyle = wire;
    ctx.lineWidth = n === 10 ? 11 : 6;
    for (const blur of [26, 12]) {
      ctx.shadowBlur = blur;
      ctx.stroke(path);
    }
    ctx.shadowBlur = 0;
    ctx.strokeStyle = core;
    ctx.lineWidth = n === 10 ? 6 : 2.6;
    ctx.stroke(path);
  });
}

/** Glass tube with its mesh and the unlit digits behind each other. */
export function tube() {
  return once("tube", 120, 220, (ctx) => {
    const glass = new Path2D("M14 188L14 56C14 22 34 10 56 8L60 1L64 8C86 10 106 22 106 56L106 188Z");
    const g = ctx.createLinearGradient(14, 0, 106, 0);
    g.addColorStop(0, "#4a2f1c");
    g.addColorStop(0.2, "#160d07");
    g.addColorStop(0.8, "#160d07");
    g.addColorStop(1, "#5b3a22");
    ctx.fillStyle = g;
    ctx.fill(glass);
    ctx.save();
    ctx.clip(glass);
    ctx.strokeStyle = "rgba(190,130,80,.2)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = -14; i < 26; i++) {
      ctx.moveTo(i * 11, 30);
      ctx.lineTo(i * 11 + 100, 190);
      ctx.moveTo(i * 11, 30);
      ctx.lineTo(i * 11 - 100, 190);
    }
    ctx.stroke();
    ctx.translate(30, 62);
    ctx.strokeStyle = "rgba(214,160,112,.17)";
    ctx.lineWidth = 2;
    for (const d of [8, 3, 5]) ctx.stroke(new Path2D(DIGITS[d]));
    ctx.restore();
    ctx.strokeStyle = "#a8784f";
    ctx.lineWidth = 3;
    ctx.stroke(glass);
    ctx.strokeStyle = "rgba(255,236,210,.5)";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(25, 150);
    ctx.lineTo(25, 60);
    ctx.quadraticCurveTo(26, 36, 42, 26);
    ctx.stroke();
    ctx.fillStyle = "#0e0805";
    ctx.strokeStyle = "#a8784f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(8, 184, 104, 32, 6);
    ctx.fill();
    ctx.stroke();
  });
}

export interface Rock {
  outline: Path2D;
  lit: Path2D;
}
export function makeRock(rand: () => number, r: number): Rock {
  const n = 7;
  const points = Array.from({ length: n }, (_, i): [number, number] => {
    const a = (i / n) * TAU + rand() * 0.5;
    const d = r * (0.7 + rand() * 0.4);
    return [Math.cos(a) * d, Math.sin(a) * d * 0.85];
  });
  const outline = new Path2D();
  polygon(outline, points);
  const lit = new Path2D();
  polygon(lit, [points[3], points[4], points[5], points[6], [r * 0.1, -r * 0.05]]);
  return { outline, lit };
}
export function drawRock(ctx: Ctx, rock: Rock, x: number, y: number, scale: number, angle: number) {
  if (scale <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#8a4a22";
  ctx.fill(rock.outline);
  ctx.fillStyle = "#f0a95a";
  ctx.fill(rock.lit);
  ctx.strokeStyle = "#0c1838";
  ctx.lineJoin = "round";
  ctx.lineWidth = 3.5;
  ctx.stroke(rock.outline);
  ctx.restore();
}
