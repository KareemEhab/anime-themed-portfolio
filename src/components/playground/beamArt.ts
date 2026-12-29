import { GAUGE_LIMIT, POWER_MAX, targetFor, type TargetName } from "./logic";

/** Everything the beam canvas needs to draw one frame. */
export interface BeamScene {
  width: number;
  height: number;
  /** Total time in ms. Drives all the wobble. */
  time: number;
  power: number;
  mode: "idle" | "charge" | "fire" | "after";
  /** Ms since the current mode started. */
  since: number;
  target: TargetName;
  calm: boolean;
}

export const FIRE_MS = 1000;
export const IMPACT_MS = 260;

type Ctx = CanvasRenderingContext2D;

const wave = (n: number, seed: number) => Math.sin(n * 1.7 + seed * 12.9) * 0.6 + Math.sin(n * 3.1 + seed * 4.1) * 0.4;
const rand = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};

function layout(width: number, height: number) {
  const unit = Math.min(1.15, Math.max(0.62, width / 760));
  const ground = height - 46;
  const x = Math.max(70, width * 0.17);
  return {
    unit,
    ground,
    x,
    hands: { x: x + 50 * unit, y: ground - 70 * unit },
    rock: { x: width * 0.62, y: ground - 20 * unit, r: 30 * unit },
    mountain: { x: width * 0.79, y: ground - 70 * unit, r: 74 * unit },
    moon: { x: width * 0.88, y: Math.max(52, height * 0.26), r: 30 * unit },
  };
}

function poly(ctx: Ctx, points: readonly (readonly [number, number])[], fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.closePath();
  ctx.fill();
}

function backdrop(ctx: Ctx, s: BeamScene, ground: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, ground);
  sky.addColorStop(0, "#2f86d6");
  sky.addColorStop(1, "#bfeafb");
  ctx.fillStyle = sky;
  ctx.fillRect(-20, -20, s.width + 40, s.height + 40);
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 3; i++) {
    const cx = s.width * (0.4 + i * 0.17);
    const cy = 60 + (i % 2) * 34;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 44, 9, 0, 0, 7);
    ctx.ellipse(cx + 22, cy - 8, 24, 10, 0, 0, 7);
    ctx.fill();
  }
  poly(ctx, [[-20, ground - 24], [s.width * 0.1, ground - 58], [s.width * 0.24, ground - 58], [s.width * 0.3, ground - 20], [s.width * 0.48, ground - 34], [s.width * 0.6, ground - 14], [s.width + 20, ground - 30], [s.width + 20, ground + 10], [-20, ground + 10]], "#8fb77c");
  ctx.fillStyle = "#e2b45c";
  ctx.fillRect(-20, ground, s.width + 40, s.height - ground + 20);
  ctx.fillStyle = "#b9853a";
  ctx.fillRect(-20, ground + 14, s.width + 40, s.height - ground + 20);
  ctx.fillStyle = "#f3cf82";
  ctx.fillRect(-20, ground, s.width + 40, 5);
}

function targets(ctx: Ctx, s: BeamScene, spots: ReturnType<typeof layout>) {
  const gone = (name: TargetName) => s.target === name && (s.mode === "after" || (s.mode === "fire" && s.since > IMPACT_MS));
  const { moon, mountain, rock } = spots;
  if (!gone("moon")) {
    ctx.fillStyle = "#fff8d6";
    ctx.beginPath();
    ctx.arc(moon.x, moon.y, moon.r, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#e6d8a4";
    for (const [dx, dy, r] of [[-0.35, -0.2, 0.22], [0.3, 0.25, 0.28], [0.2, -0.45, 0.14]]) {
      ctx.beginPath();
      ctx.arc(moon.x + dx * moon.r, moon.y + dy * moon.r, r * moon.r, 0, 7);
      ctx.fill();
    }
  }
  if (!gone("mountain")) {
    const { x, r } = mountain;
    const g = spots.ground;
    poly(ctx, [[x - r * 1.3, g], [x - r * 0.5, g - r * 1.1], [x - r * 0.2, g - r * 0.95], [x + r * 0.1, g - r * 1.7], [x + r * 0.6, g - r * 0.8], [x + r * 1.3, g]], "#a8653c");
    poly(ctx, [[x + r * 0.1, g - r * 1.7], [x + r * 0.6, g - r * 0.8], [x + r * 1.3, g], [x + r * 0.3, g], [x + r * 0.22, g - r * 0.8]], "#7f4527");
    poly(ctx, [[x - r * 0.08, g - r * 1.38], [x + r * 0.1, g - r * 1.7], [x + r * 0.3, g - r * 1.34], [x + r * 0.12, g - r * 1.22]], "#fff8e6");
  }
  if (!gone("rock")) {
    const { x, y, r } = rock;
    poly(ctx, [[x - r, y + 20], [x - r * 0.9, y - r * 0.3], [x - r * 0.2, y - r], [x + r * 0.7, y - r * 0.6], [x + r * 1.1, y + 20]], "#8b93a6");
    poly(ctx, [[x - r * 0.2, y - r], [x + r * 0.7, y - r * 0.6], [x + r * 1.1, y + 20], [x + r * 0.2, y + 20]], "#626b82");
  }
}

function aura(ctx: Ctx, s: BeamScene, x: number, ground: number, unit: number, level: number) {
  const time = s.calm ? 0 : s.time;
  for (const [size, color] of [[1, "#ff7a14"], [0.8, "#ffd62e"], [0.55, "#fffbe6"]] as const) {
    const w = (46 + level * 52) * size * unit;
    const h = (104 + level * 128) * size * unit;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - w, ground + 4);
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const across = Math.cos(Math.PI * (1 - t));
      const lift = Math.pow(Math.sin(Math.PI * t), 0.75);
      const spike = i % 2 ? 0.82 : 1.06 + wave(time / 90 + i * 2, i) * 0.13;
      const sway = wave(time / 130, i) * 5 * level;
      ctx.lineTo(x + across * w * (1.05 - lift * 0.35) + sway, ground - lift * h * spike);
    }
    ctx.lineTo(x + w, ground + 4);
    ctx.closePath();
    ctx.fill();
  }
}

function lightning(ctx: Ctx, s: BeamScene, x: number, ground: number, unit: number, level: number) {
  if (s.calm || level < 0.3) return;
  const beat = Math.floor(s.time / 70);
  const bolts = Math.floor(level * 6);
  ctx.lineJoin = "bevel";
  for (let b = 0; b < bolts; b++) {
    if (rand(beat + b * 17) < 0.35) continue;
    let px = x + (rand(beat * 3 + b) - 0.5) * 150 * unit * level;
    let py = ground - rand(beat * 5 + b) * 170 * unit;
    ctx.beginPath();
    ctx.moveTo(px, py);
    for (let i = 0; i < 5; i++) {
      px += (rand(beat + b * 7 + i) - 0.5) * 74 * unit;
      py += (rand(beat * 2 + b * 9 + i) - 0.35) * 58 * unit;
      ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#0c1838";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.strokeStyle = "#e9fbff";
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
}

/* An original fighter: long plait, short jacket, wide trousers. */
function fighter(ctx: Ctx, s: BeamScene, x: number, ground: number, unit: number, level: number) {
  const firing = s.mode === "fire";
  const swing = s.calm ? 0 : wave(s.time / 120, 2) * (2 + level * 6);
  ctx.save();
  ctx.translate(x, ground);
  ctx.scale(unit, unit);
  if (firing) ctx.translate(-4, 0);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const limb = (points: readonly (readonly [number, number])[], width: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.stroke();
  };
  const dark = "#0c1838";
  // Plait, lifted by the aura.
  ctx.strokeStyle = dark;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-6, -98);
  ctx.quadraticCurveTo(-34, -100 - level * 26, -46 - level * 8, -70 - level * 56 + swing);
  ctx.stroke();
  ctx.fillStyle = "#ff7a14";
  ctx.beginPath();
  ctx.arc(-46 - level * 8, -70 - level * 56 + swing, 5.5, 0, 7);
  ctx.fill();
  // Legs in a wide stance.
  limb([[-4, -44], [-24, -26], [-32, -4]], 17, dark);
  limb([[4, -44], [26, -28], [28, -4]], 17, dark);
  limb([[-36, -3], [-24, -3]], 9, "#ff7a14");
  limb([[26, -3], [40, -3]], 9, "#ff7a14");
  // Body and jacket tail.
  poly(ctx, [[-15, -86], [15, -86], [12, -42], [-14, -42]], dark);
  poly(ctx, [[-14, -52], [-14, -40], [-34 - level * 8, -34 - level * 14 + swing], [-28, -48]], "#1d3f8a");
  limb([[-13, -50], [12, -50]], 6, "#ff7a14");
  // Head.
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.arc(5, -100, 13, 0, 7);
  ctx.fill();
  poly(ctx, [[-8, -104], [-2, -117], [14, -115], [21, -106], [6, -108]], dark);
  limb([[-7, -104], [17, -104]], 4, "#ff7a14");
  // Arms draw a bow made of light, then let the string go.
  const pull = s.mode === "charge" ? Math.min(1, 0.25 + level * 1.4) : 0;
  const string = 34 - pull * 48;
  if (s.mode === "charge" || firing) {
    const bend = 46 + level * 34;
    const stroke = (color: string, width: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(24 - pull * 8, -70 - bend);
      ctx.quadraticCurveTo(66, -70 - bend * 0.4, 46, -70);
      ctx.quadraticCurveTo(66, -70 + bend * 0.4, 24 - pull * 8, -70 + bend * 0.72);
      ctx.lineTo(firing ? 30 : string, -70);
      ctx.closePath();
      ctx.stroke();
    };
    stroke("#ff7a14", 7 + level * 4);
    stroke("#fffbe6", 3 + level * 2);
  }
  if (s.mode === "charge") {
    limb([[-6, -78], [string - 24, -78], [string - 2, -70]], 11, "#1a2b57");
    limb([[4, -78], [26, -72], [46, -70]], 11, dark);
    const size = (4 + level * 13) * (s.calm ? 1 : 1 + Math.sin(s.time / 45) * 0.14);
    for (const [k, color] of [[1.7, "rgba(255,122,20,.75)"], [1.2, "#ffd62e"], [0.75, "#ffffff"]] as const) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(54, -70, size * k, 0, 7);
      ctx.fill();
    }
  } else if (firing) {
    limb([[-6, -78], [-26, -76], [-40, -84]], 11, "#1a2b57");
    limb([[4, -78], [26, -72], [46, -70]], 11, dark);
  } else {
    limb([[-6, -78], [-22, -62], [-14, -48]], 11, "#1a2b57");
    limb([[4, -78], [20, -62], [13, -48]], 11, dark);
  }
  ctx.restore();
}

function rocks(ctx: Ctx, s: BeamScene, x: number, ground: number, unit: number, level: number) {
  if (s.calm) return;
  const count = Math.round(4 + level * 12);
  for (let i = 0; i < count; i++) {
    const life = (s.since / (1500 - level * 500) + rand(i + 3)) % 1;
    const px = x + (rand(i * 7 + 1) - 0.5) * 250 * unit;
    const py = ground - life * (50 + level * 150) * (0.5 + rand(i));
    const size = (3 + rand(i * 5) * 7) * unit * (1 - life * 0.5) * Math.min(1, level * 3);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(life * 5 + i);
    poly(ctx, [[-size, -size * 0.6], [size * 0.4, -size], [size, size * 0.5], [-size * 0.5, size]], i % 2 ? "#8a5a26" : "#5e3b17");
    ctx.restore();
  }
}

function beam(ctx: Ctx, s: BeamScene, spots: ReturnType<typeof layout>, level: number) {
  const aim = spots[s.target];
  const from = spots.hands;
  const reach = s.calm ? 1 : Math.min(1, s.since / IMPACT_MS);
  const fade = s.since > FIRE_MS * 0.7 ? 1 - (s.since - FIRE_MS * 0.7) / (FIRE_MS * 0.3) : 1;
  const angle = Math.atan2(aim.y - from.y, aim.x - from.x);
  const through = s.target === "moon" ? 1.4 : 1.08;
  const length = Math.hypot(aim.x - from.x, aim.y - from.y) * reach * (reach === 1 ? through : 1);
  const thick = (10 + level * 34) * spots.unit * Math.max(0, fade);
  ctx.save();
  ctx.translate(from.x, from.y);
  ctx.rotate(angle);
  for (const [k, color] of [[1.5, "#ff7a14"], [1.1, "#ffd62e"], [0.62, "#ffffff"]] as const) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    const steps = 18;
    const edge = (i: number, side: number) => {
      const t = i / steps;
      const open = Math.min(1, 0.45 + t * 2);
      const wobble = s.calm ? 0 : wave(i * 1.3 - s.time / 24, side + 2) * 0.13;
      ctx.lineTo(t * length, side * thick * k * open * (1 + wobble));
    };
    for (let i = 0; i <= steps; i++) edge(i, -1);
    ctx.arc(length, 0, thick * k, -Math.PI / 2, Math.PI / 2);
    for (let i = steps; i >= 0; i--) edge(i, 1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(0, 0, thick * 0.95, 0, 7);
  ctx.fill();
  ctx.restore();
}

const DEBRIS: Record<TargetName, readonly string[]> = {
  rock: ["#8b93a6", "#626b82"],
  mountain: ["#a8653c", "#7f4527", "#fff8e6"],
  moon: ["#fff8d6", "#e6d8a4"],
};

function blast(ctx: Ctx, s: BeamScene, spots: ReturnType<typeof layout>) {
  const since = s.mode === "fire" ? s.since - IMPACT_MS : s.since + FIRE_MS - IMPACT_MS;
  if (since < 0) return;
  const aim = spots[s.target];
  const t = Math.min(1, since / 1500);
  const grow = 1 - Math.pow(1 - Math.min(1, since / 420), 3);
  const flash = Math.max(0, 1 - since / 900);
  if (flash > 0) {
    for (const [k, color] of [[1.9, "#ff7a14"], [1.45, "#ffd62e"], [0.95, "#ffffff"]] as const) {
      ctx.globalAlpha = Math.min(1, flash * 1.6);
      ctx.fillStyle = color;
      ctx.beginPath();
      const points = 22;
      for (let i = 0; i <= points; i++) {
        const a = (i / points) * Math.PI * 2;
        const r = aim.r * k * grow * (i % 2 ? 0.76 : 1.05 + rand(i) * 0.25);
        ctx.lineTo(aim.x + Math.cos(a) * r, aim.y + Math.sin(a) * r);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  if (s.calm) return;
  const colors = DEBRIS[s.target];
  ctx.globalAlpha = 1 - t * t;
  for (let i = 0; i < 26; i++) {
    const a = rand(i + 11) * Math.PI * 2;
    const speed = aim.r * (1.4 + rand(i * 3) * 2.6);
    const px = aim.x + Math.cos(a) * speed * t;
    const py = Math.min(spots.ground + 6, aim.y + Math.sin(a) * speed * t - 30 * t + 170 * t * t);
    const size = aim.r * (0.08 + rand(i * 9) * 0.17);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(t * 7 + i);
    poly(ctx, [[-size, -size * 0.7], [size * 0.5, -size], [size, size * 0.6], [-size * 0.4, size]], colors[i % colors.length]);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function gauge(ctx: Ctx, s: BeamScene) {
  const x = 46;
  const y = 50;
  const broken = s.power > GAUGE_LIMIT;
  ctx.fillStyle = "#0c1838";
  ctx.beginPath();
  ctx.arc(x, y, 35, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#fffbe6";
  ctx.beginPath();
  ctx.arc(x, y, 29, 0, 7);
  ctx.fill();
  const from = Math.PI * 0.8;
  const span = Math.PI * 1.4;
  ctx.lineCap = "butt";
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#f2d9a0";
  ctx.beginPath();
  ctx.arc(x, y, 22, from, from + span);
  ctx.stroke();
  ctx.strokeStyle = "#d8430a";
  ctx.beginPath();
  ctx.arc(x, y, 22, from + span * 0.78, from + span);
  ctx.stroke();
  const share = Math.min(1, s.power / GAUGE_LIMIT);
  const jitter = broken && !s.calm ? wave(s.time / 30, 5) * 0.25 : 0;
  const a = from + span * share + jitter;
  ctx.strokeStyle = "#0c1838";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(a) * 21, y + Math.sin(a) * 21);
  ctx.stroke();
  if (broken) {
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 7; i++) {
      const angle = i * 0.9 + 0.3;
      ctx.moveTo(x + 5, y - 6);
      ctx.lineTo(x + 5 + Math.cos(angle) * 13, y - 6 + Math.sin(angle + 0.35) * 12);
      ctx.lineTo(x + Math.cos(angle + 0.12) * 29, y + Math.sin(angle + 0.12) * 29);
    }
    ctx.stroke();
  }
}

export function drawBeam(ctx: Ctx, s: BeamScene) {
  const spots = layout(s.width, s.height);
  const { unit, ground, x } = spots;
  const level = s.power / POWER_MAX;
  ctx.save();
  if (!s.calm && (s.mode === "charge" || s.mode === "fire")) {
    const shake = (s.mode === "fire" ? 7 : 4.5) * level;
    ctx.translate(wave(s.time / 16, 1) * shake, wave(s.time / 19, 2) * shake);
  }
  backdrop(ctx, s, ground);
  targets(ctx, s, spots);
  if (s.mode === "charge") {
    const aim = spots[targetFor(s.power)];
    ctx.strokeStyle = "#0c1838";
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(aim.x, aim.y, aim.r * 1.2 + 8, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
    aura(ctx, s, x, ground, unit, level);
    rocks(ctx, s, x, ground, unit, level);
  }
  if (s.mode === "fire") aura(ctx, s, x, ground, unit, level * 0.6);
  fighter(ctx, s, x, ground, unit, s.mode === "after" || s.mode === "idle" ? 0 : level);
  if (s.mode === "charge") lightning(ctx, s, x, ground, unit, level);
  if (s.mode === "fire") beam(ctx, s, spots, level);
  if (s.mode === "fire" || s.mode === "after") blast(ctx, s, spots);
  ctx.restore();
  gauge(ctx, s);
}
