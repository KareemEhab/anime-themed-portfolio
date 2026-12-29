import type { ThemeId } from "@/themes/registry";
import { TAU, clamp, lerp, rng, type Ctx, type Random } from "./kit";
import { cloudlet, digit, drawGlow, feather, leaf, stamp, wisp } from "./sprites";

interface Mote {
  x: number;
  y: number;
  /** 0.3 far away, 1 close. */
  depth: number;
  size: number;
  angle: number;
  spin: number;
  phase: number;
  kind: number;
  /** Push from the pointer and the scroll, fading out. */
  px: number;
  py: number;
}

interface World {
  /** Base speed in pixels per second. */
  vx: number;
  vy: number;
  sway: number;
  spin: number;
  draw: (ctx: Ctx, m: Mote, time: number) => void;
}

function flyingBird(ctx: Ctx, m: Mote, time: number) {
  const flap = Math.sin(time * 7 + m.phase);
  const s = 9 + 9 * m.depth;
  ctx.strokeStyle = "#2b352d";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(m.x - s, m.y - s * 0.5 * flap);
  ctx.quadraticCurveTo(m.x - s * 0.4, m.y - s * 0.35, m.x, m.y);
  ctx.quadraticCurveTo(m.x + s * 0.4, m.y - s * 0.35, m.x + s, m.y - s * 0.5 * flap);
  ctx.stroke();
}

const WORLDS: Record<ThemeId, World> = {
  titan: {
    vx: 16, vy: -9, sway: 14, spin: 0.15,
    draw(ctx, m, time) {
      if (m.kind < 0.05) flyingBird(ctx, m, time);
      else if (m.kind < 0.4) {
        ctx.globalAlpha = 0.6 + 0.3 * Math.sin(m.phase + time * 0.5);
        stamp(ctx, wisp(Math.floor(m.kind * 40)), m.x, m.y, 0.5 + 0.7 * m.size * m.depth, Math.sin(m.phase + time * 0.2) * 0.25);
      } else {
        // Ash flake
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = m.kind < 0.75 ? "#4d5649" : "#f6f7f2";
        const s = 1.5 + 3 * m.size * m.depth;
        ctx.beginPath();
        ctx.ellipse(m.x, m.y, s, s * Math.abs(Math.cos(m.angle * 3)) + 0.5, m.angle, 0, TAU);
        ctx.fill();
      }
    },
  },
  note: {
    vx: -5, vy: 25, sway: 34, spin: 0.35,
    draw(ctx, m, time) {
      const tilt = Math.sin(time * 0.9 + m.phase);
      ctx.globalAlpha = 0.45 + 0.5 * m.depth;
      stamp(ctx, feather(m.kind < 0.5 ? "black" : "grey"), m.x, m.y, 0.22 + 0.36 * m.size * m.depth, m.angle + tilt * 0.8, 0.55 + 0.45 * Math.cos(time * 0.7 + m.phase));
    },
  },
  gate: {
    vx: 7, vy: -7, sway: 20, spin: 0,
    draw(ctx, m, time) {
      const blink = 0.55 + 0.45 * Math.sin(time * 1.7 + m.phase);
      if (m.kind < 0.16) {
        ctx.globalAlpha = 0.35 * blink + 0.15;
        stamp(ctx, digit(Math.floor(time * 0.8 + m.phase * 9) % 10), m.x, m.y, 0.2 + 0.2 * m.depth);
      } else if (m.kind < 0.27) {
        if (Math.sin(time * 9 + m.phase * 7) < 0.55) return;
        const s = 4 + 7 * m.depth;
        ctx.strokeStyle = "#8fd6b8";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(m.x - s, m.y);
        ctx.lineTo(m.x - s * 0.2, m.y - s * 0.5);
        ctx.lineTo(m.x + s * 0.1, m.y + s * 0.4);
        ctx.lineTo(m.x + s, m.y - s * 0.1);
        ctx.stroke();
      } else {
        ctx.globalAlpha = 0.8 * blink;
        const r = 5 + 8 * m.size * m.depth;
        drawGlow(ctx, "255,170,90", m.x, m.y, r);
        ctx.fillStyle = "#ffe0b8";
        ctx.fillRect(m.x - r * 0.09, m.y - r * 0.09, r * 0.18, r * 0.18);
      }
    },
  },
  sword: {
    vx: 4, vy: -21, sway: 9, spin: 0.5,
    draw(ctx, m, time) {
      const r = 7 + 19 * m.size * m.depth;
      const turn = Math.cos(time * 0.6 + m.phase);
      const sides = m.kind < 0.5 ? 3 : m.kind < 0.8 ? 6 : 4;
      ctx.beginPath();
      const wide = r * (0.35 + 0.65 * Math.abs(turn));
      for (let i = 0; i < sides; i++) {
        const a = m.angle + (i / sides) * TAU;
        ctx.lineTo(m.x + Math.cos(a) * wide, m.y + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.globalAlpha = 0.3 + 0.2 * m.depth;
      ctx.fillStyle = m.kind > 0.92 ? "#ffc266" : turn > 0 ? "#ffffff" : "#8ccff5";
      ctx.fill();
      ctx.globalAlpha = 0.6;
      ctx.strokeStyle = m.kind > 0.92 ? "#f08a00" : "#3d9bd6";
      ctx.lineWidth = 1.3;
      ctx.stroke();
    },
  },
  ninja: {
    vx: 32, vy: 28, sway: 26, spin: 1.1,
    draw(ctx, m, time) {
      const flip = Math.cos(time * 2.1 * (0.6 + m.size * 0.6) + m.phase);
      ctx.globalAlpha = 0.65 + 0.35 * m.depth;
      stamp(ctx, leaf(m.kind < 0.45 ? 0 : m.kind < 0.8 ? 1 : 2), m.x, m.y, 0.22 + 0.32 * m.size * m.depth, m.angle, Math.abs(flip) < 0.15 ? 0.15 : flip);
    },
  },
  saiyan: {
    vx: 2, vy: -46, sway: 6, spin: 0.2,
    draw(ctx, m, time) {
      if (m.kind < 0.2) {
        ctx.globalAlpha = 0.9;
        stamp(ctx, cloudlet(), m.x, m.y, 0.3 + 0.4 * m.size * m.depth, Math.sin(m.phase + time * 0.4) * 0.12);
        return;
      }
      // Rising energy spark: a flame-shaped drop
      const s = (4 + 7 * m.size * m.depth) * (0.8 + 0.2 * Math.sin(time * 8 + m.phase));
      for (const [k, colour] of [[1.45, "#ff7a14"], [1, "#ffd62e"], [0.5, "#ffffff"]] as const) {
        ctx.fillStyle = colour;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y - s * 2.1 * k);
        ctx.quadraticCurveTo(m.x + s * 0.95 * k, m.y, m.x, m.y + s * 0.8 * k);
        ctx.quadraticCurveTo(m.x - s * 0.95 * k, m.y, m.x, m.y - s * 2.1 * k);
        ctx.fill();
      }
    },
  },
  element: {
    vx: 14, vy: -12, sway: 26, spin: 0.6,
    draw(ctx, m, time) {
      const s = 4 + 6 * m.size * m.depth;
      ctx.globalAlpha = 0.5 + 0.35 * Math.sin(time * 1.4 + m.phase);
      if (m.kind < 0.35) {
        stamp(ctx, leaf(0), m.x, m.y, 0.2 + 0.24 * m.size * m.depth, m.angle, Math.cos(time * 1.6 + m.phase));
        return;
      }
      ctx.fillStyle = m.kind < 0.6 ? "#4fa6c4" : m.kind < 0.8 ? "#e2683a" : "#fffaf0";
      ctx.beginPath();
      ctx.arc(m.x, m.y, s * 0.7, 0, TAU);
      ctx.fill();
    },
  },
  pirate: {
    vx: 9, vy: -15, sway: 24, spin: 0.7,
    draw(ctx, m, time) {
      if (m.kind < 0.28) {
        // A gold coin turning over
        const s = 5 + 7 * m.size * m.depth;
        const turn = Math.abs(Math.cos(time * 1.8 + m.phase));
        for (const [k, colour] of [[1.22, "#6a4408"], [1, "#e8b23a"], [0.62, "#ffe58a"]] as const) {
          ctx.fillStyle = colour;
          ctx.beginPath();
          ctx.ellipse(m.x, m.y, s * k * Math.max(0.16, turn), s * k, m.angle * 0.3, 0, TAU);
          ctx.fill();
        }
        return;
      }
      const blink = 0.5 + 0.5 * Math.sin(time * 1.3 + m.phase);
      ctx.globalAlpha = 0.25 + 0.6 * blink;
      const r = 6 + 9 * m.size * m.depth;
      drawGlow(ctx, m.kind < 0.65 ? "255,224,138" : "150,240,228", m.x, m.y, r);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(m.x, m.y, r * 0.13, 0, TAU);
      ctx.fill();
    },
  },
};

const MARGIN = 110;
/** Shortest time between two drawings in ms: every frame of a 60 Hz screen, or every second one. */
const SMOOTH = 12;
const LIGHT = 28;
/** Average frame time that means the device is busy. */
const BUSY = 24;

export function moteCount(w: number, h: number) {
  const limit = w < 640 ? 12 : 46;
  return Math.round(clamp(9 + (w * h) / 42_000, 10, limit));
}

export function makeMotes(rand: Random, w: number, h: number): Mote[] {
  const count = moteCount(w, h);
  return Array.from({ length: count }, (_, i) => ({
    x: rand() * w,
    // One per band, so the first frame is already spread out.
    y: ((i + rand()) / count) * h,
    depth: lerp(0.3, 1, rand()),
    size: rand(),
    angle: rand() * TAU,
    spin: (rand() - 0.5) * 2,
    phase: rand() * TAU,
    // The first ones cover the rare kinds, so every world always has some of each.
    kind: i < 1 ? 0.02 : lerp(0.05, 1, rand()),
    px: 0,
    py: 0,
  }));
}

export function drawMotes(ctx: Ctx, theme: ThemeId, motes: readonly Mote[], time: number) {
  const world = WORLDS[theme];
  for (const m of motes) {
    ctx.globalAlpha = 1;
    world.draw(ctx, m, time);
  }
  ctx.globalAlpha = 1;
}

/** Floating things for one theme. Returns a cleanup function. */
export function startAmbient(canvas: HTMLCanvasElement, theme: ThemeId) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => undefined;
  const world = WORLDS[theme];
  const rand = rng(theme.length * 77 + theme.charCodeAt(0));
  let w = 0, h = 0, scale = 1;
  let motes: Mote[] = [];
  let raf = 0, last = 0, time = 0;
  // Reading scrollY inside a frame can force a layout, so the scroll event keeps it up to date.
  let scrolledTo = scrollY, scrollAt = scrolledTo, wind = 0;
  let gap = LIGHT, frameAt = 0, average = 1000 / 60;
  let mouseX = -9999, mouseY = -9999;

  function resize() {
    const changed = Math.abs(canvas.clientWidth - w) > 1;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    scale = w < 640 ? 1 : Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    // A phone's address bar changes only the height. Keep the particles then.
    if (changed || !motes.length) motes = makeMotes(rand, w, h);
    gap = w < 640 ? LIGHT : SMOOTH;
  }

  function tick(now: number) {
    raf = requestAnimationFrame(tick);
    // A device that cannot keep up draws every second frame from then on.
    average = lerp(average, Math.min(100, now - frameAt), 0.03);
    frameAt = now;
    if (average > BUSY) gap = LIGHT;
    if (now - last < gap) return;
    if (document.documentElement.hasAttribute("data-calm")) {
      last = now;
      scrollAt = scrolledTo;
      return;
    }
    const dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    time += dt;
    const scrolled = scrolledTo - scrollAt;
    scrollAt = scrolledTo;
    wind = lerp(wind, clamp(scrolled / dt, -2600, 2600), 0.22);
    for (const m of motes) {
      const speed = 0.4 + 0.8 * m.depth;
      const dx = m.x - mouseX, dy = m.y - mouseY;
      const near = dx * dx + dy * dy;
      if (near < 19_600) {
        const force = (1 - Math.sqrt(near) / 140) * 420 * dt;
        const length = Math.sqrt(near) || 1;
        m.px += (dx / length) * force;
        m.py += (dy / length) * force;
      }
      m.px *= 0.95;
      m.py *= 0.95;
      m.x += (world.vx * speed + Math.sin(time * 0.8 + m.phase) * world.sway + m.px) * dt;
      m.y += (world.vy * speed - wind * 0.13 * m.depth + m.py) * dt;
      m.angle += (m.spin * world.spin + wind * 0.0006 * m.spin) * dt;
      if (m.y < -MARGIN) { m.y = h + MARGIN * 0.9; m.x = rand() * w; }
      else if (m.y > h + MARGIN) { m.y = -MARGIN * 0.9; m.x = rand() * w; }
      if (m.x < -MARGIN) m.x = w + MARGIN * 0.9;
      else if (m.x > w + MARGIN) m.x = -MARGIN * 0.9;
    }
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    drawMotes(ctx, theme, motes, time);
  }

  function run() {
    cancelAnimationFrame(raf);
    if (document.hidden) return;
    last = frameAt = performance.now();
    scrollAt = scrolledTo;
    raf = requestAnimationFrame(tick);
  }
  function move(event: PointerEvent) {
    mouseX = event.clientX;
    mouseY = event.clientY;
  }

  function scroll() {
    scrolledTo = scrollY;
  }

  resize();
  run();
  addEventListener("scroll", scroll, { passive: true });
  addEventListener("resize", resize);
  addEventListener("pointermove", move, { passive: true });
  document.addEventListener("visibilitychange", run);
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", scroll);
    removeEventListener("resize", resize);
    removeEventListener("pointermove", move);
    document.removeEventListener("visibilitychange", run);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}
