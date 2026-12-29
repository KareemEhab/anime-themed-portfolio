/** Pure motion maths for the companion. No DOM in here. Positions are the centre of the character. */

export interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Degrees. */
  rot: number;
  /** Degrees per second. */
  spin: number;
}

export interface Bounds {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface Sample {
  x: number;
  y: number;
  /** Milliseconds. */
  t: number;
}

export interface PathPoint {
  x: number;
  y: number;
  rot: number;
}

export interface Dock {
  left: number;
  right: number;
  top: number;
}

export interface Layout {
  width: number;
  height: number;
  size: number;
  phone: boolean;
  dock: Dock | null;
}

export type Side = "floor" | "ceiling" | "wall";

export const GRAVITY = 2300;
export const MAX_THROW = 2600;
export const MARGIN = 24;
/** Room kept free in the bottom right corner on phones. */
export const PHONE_CORNER = 84;
const FEET_GAP = 4;
const PATH_LIMIT = 900;

export const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 3;
/** Moves a value toward a target at the same speed on every frame rate. */
export const follow = (value: number, target: number, rate: number, dt: number) =>
  target + (value - target) * Math.exp(-rate * dt);

export function integrate(body: Body, dt: number, gravity = GRAVITY, drag = 0.25): Body {
  const keep = Math.exp(-drag * dt);
  const vx = body.vx * keep;
  const vy = (body.vy + gravity * dt) * keep;
  return {
    x: body.x + vx * dt,
    y: body.y + ((body.vy + vy) / 2) * dt,
    vx,
    vy,
    rot: body.rot + body.spin * dt,
    spin: body.spin * Math.exp(-0.6 * dt),
  };
}

/** Keeps the body inside the box and reflects its speed. `impact` is the speed into the surface. */
export function bounce(body: Body, box: Bounds, restitution = 0.62, friction = 0.8) {
  const next = { ...body };
  let impact = 0;
  let side: Side | null = null;

  if (next.x < box.left || next.x > box.right) {
    const outward = next.x < box.left ? -next.vx : next.vx;
    next.x = clamp(next.x, box.left, box.right);
    if (outward > 0) {
      impact = outward;
      side = "wall";
      next.vx = -next.vx * restitution;
      next.spin = -next.spin * 0.7;
    }
  }
  if (next.y < box.top || next.y > box.bottom) {
    const onFloor = next.y > box.bottom;
    const outward = onFloor ? next.vy : -next.vy;
    next.y = onFloor ? box.bottom : box.top;
    if (outward > 0) {
      if (outward > impact) {
        impact = outward;
        side = onFloor ? "floor" : "ceiling";
      }
      next.vy = outward < 90 ? 0 : -next.vy * restitution;
      next.vx *= friction;
      next.spin = onFloor ? next.vx * 1.1 : next.spin * 0.7;
    }
  }
  return { body: next, impact, side };
}

export function pushSample(samples: Sample[], sample: Sample, keepMs = 160) {
  samples.push(sample);
  while (samples.length > 2 && sample.t - samples[0].t > keepMs) samples.shift();
}

/** Pointer speed in px per second over the last moments before release. */
export function sampleVelocity(samples: readonly Sample[], now: number, windowMs = 80, max = MAX_THROW) {
  const recent = samples.filter((sample) => now - sample.t <= windowMs);
  if (recent.length < 2) return { vx: 0, vy: 0 };
  const first = recent[0];
  const last = recent[recent.length - 1];
  // Time since the last move counts too, so holding still before letting go is a drop.
  const seconds = Math.max(now - first.t, 8) / 1000;
  const vx = (last.x - first.x) / seconds;
  const vy = (last.y - first.y) / seconds;
  const speed = Math.hypot(vx, vy);
  const scale = speed > max ? max / speed : 1;
  return { vx: vx * scale, vy: vy * scale };
}

/** Adds a point, dropping ones that barely moved and the oldest when full. */
export function record(path: PathPoint[], point: PathPoint, limit = PATH_LIMIT) {
  const last = path[path.length - 1];
  if (last && Math.abs(last.x - point.x) + Math.abs(last.y - point.y) < 1) return;
  path.push(point);
  if (path.length > limit) path.shift();
}

/** Where the character was. `back` runs from 0 (the end of the path) to 1 (its start). */
export function rewindAt(path: readonly PathPoint[], back: number): PathPoint {
  if (path.length === 0) return { x: 0, y: 0, rot: 0 };
  const at = (1 - clamp(back, 0, 1)) * (path.length - 1);
  const a = path[Math.floor(at)];
  const b = path[Math.ceil(at)];
  const t = at % 1;
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), rot: lerp(a.rot, b.rot, t) };
}

/** The horizontal zone where the character is in the air between the floor and the dock. */
function ramp(layout: Layout) {
  const { dock, size } = layout;
  if (!dock || layout.phone) return null;
  return {
    outerLeft: dock.left - size * 0.62,
    innerLeft: dock.left + size * 0.12,
    innerRight: dock.right - size * 0.12,
    outerRight: dock.right + size * 0.62,
  };
}

/** Height of the centre when standing at x. Hops onto the dock while passing it. */
export function groundY(layout: Layout, x: number): number {
  const half = layout.size / 2;
  const floor = layout.height - half - FEET_GAP;
  if (!layout.dock) return floor;
  const onDock = Math.min(floor, layout.dock.top - half + 1);
  if (layout.phone) return onDock;
  const zone = ramp(layout);
  if (!zone || x <= zone.outerLeft || x >= zone.outerRight) return floor;
  if (x >= zone.innerLeft && x <= zone.innerRight) return onDock;
  const t =
    x < zone.innerLeft
      ? (x - zone.outerLeft) / (zone.innerLeft - zone.outerLeft)
      : (zone.outerRight - x) / (zone.outerRight - zone.innerRight);
  return lerp(floor, onDock, t) - Math.sin(Math.PI * t) * layout.size * 0.32;
}

/** Resting x for a scroll progress of 0 to 1. Never stops in mid hop. */
export function homeX(layout: Layout, progress: number): number {
  const half = layout.size / 2;
  const left = MARGIN + half;
  const right = Math.max(left, layout.width - half - (layout.phone ? PHONE_CORNER : MARGIN));
  const x = lerp(left, right, clamp(Number.isFinite(progress) ? progress : 0, 0, 1));
  const zone = ramp(layout);
  if (!zone) return x;
  if (x > zone.outerLeft && x < zone.innerLeft) {
    return x - zone.outerLeft < zone.innerLeft - x && zone.outerLeft >= left ? zone.outerLeft : zone.innerLeft;
  }
  if (x > zone.innerRight && x < zone.outerRight) {
    return zone.outerRight - x < x - zone.innerRight && zone.outerRight <= right ? zone.outerRight : zone.innerRight;
  }
  return x;
}

export function flightBounds(layout: Layout): Bounds {
  const half = layout.size / 2;
  return {
    left: half * 0.7,
    top: half,
    right: layout.width - half * 0.7,
    bottom: layout.phone ? groundY(layout, 0) : layout.height - half - FEET_GAP,
  };
}

/** One step of a damped spring, used for squash and for the swinging tilt. */
export function spring(value: number, speed: number, target: number, dt: number, stiffness: number, damping: number) {
  const nextSpeed = (speed + (target - value) * stiffness * dt) * Math.exp(-damping * dt);
  return { value: value + nextSpeed * dt, speed: nextSpeed };
}
