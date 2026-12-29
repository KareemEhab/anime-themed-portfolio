import { describe, expect, it } from "vitest";
import {
  MAX_THROW,
  bounce,
  flightBounds,
  groundY,
  homeX,
  integrate,
  pushSample,
  record,
  rewindAt,
  sampleVelocity,
  spring,
  type Body,
  type Layout,
  type PathPoint,
  type Sample,
} from "../../src/components/companion/physics";

const still: Body = { x: 100, y: 100, vx: 0, vy: 0, rot: 0, spin: 0 };
const box = { left: 0, top: 0, right: 500, bottom: 400 };
const desktop: Layout = { width: 1280, height: 800, size: 92, phone: false, dock: { left: 480, right: 800, top: 720 } };
const phone: Layout = { width: 390, height: 844, size: 68, phone: true, dock: { left: 35, right: 355, top: 764 } };

describe("integrate", () => {
  it("falls faster over time and turns with its spin", () => {
    const next = integrate({ ...still, spin: 90 }, 0.1, 1000, 0);
    expect(next.vy).toBeCloseTo(100);
    expect(next.y).toBeCloseTo(105);
    expect(next.rot).toBeCloseTo(9);
  });
  it("lands in about the same place at 30 and 120 frames per second", () => {
    const run = (fps: number) => {
      let body = { ...still, vx: 400, vy: -600 };
      for (let i = 0; i < fps; i += 1) body = integrate(body, 1 / fps);
      return body;
    };
    expect(Math.abs(run(30).y - run(120).y)).toBeLessThan(8);
    expect(Math.abs(run(30).x - run(120).x)).toBeLessThan(4);
  });
});

describe("bounce", () => {
  it("does nothing inside the box", () => {
    expect(bounce(still, box)).toEqual({ body: still, impact: 0, side: null });
  });
  it("reflects off each side with less speed", () => {
    const wall = bounce({ ...still, x: 510, vx: 1000 }, box, 0.5);
    expect(wall).toMatchObject({ impact: 1000, side: "wall", body: { x: 500, vx: -500 } });
    const floor = bounce({ ...still, y: 410, vy: 800 }, box, 0.5);
    expect(floor).toMatchObject({ impact: 800, side: "floor", body: { y: 400, vy: -400 } });
    const ceiling = bounce({ ...still, y: -5, vy: -800 }, box, 0.5);
    expect(ceiling).toMatchObject({ impact: 800, side: "ceiling", body: { y: 0, vy: 400 } });
  });
  it("does not turn a body that is already leaving the wall", () => {
    expect(bounce({ ...still, x: -4, vx: 300 }, box).body.vx).toBe(300);
  });
  it("comes to rest instead of trembling on the floor", () => {
    let body: Body = { ...still, vy: 900, vx: 500 };
    for (let i = 0; i < 60 * 6; i += 1) body = bounce(integrate(body, 1 / 60), box).body;
    expect(body.y).toBeCloseTo(400, 0);
    expect(Math.abs(body.vy)).toBeLessThan(90);
    expect(Math.abs(body.vx)).toBeLessThan(5);
  });
});

describe("sampleVelocity", () => {
  it("uses only the last 80 ms", () => {
    const samples: Sample[] = [
      { x: -900, y: 0, t: 0 },
      { x: 0, y: 0, t: 100 },
      { x: 40, y: -20, t: 140 },
    ];
    expect(sampleVelocity(samples, 140)).toEqual({ vx: 1000, vy: -500 });
  });
  it("is zero when the pointer was held still", () => {
    expect(sampleVelocity([{ x: 0, y: 0, t: 0 }, { x: 90, y: 0, t: 16 }], 400)).toEqual({ vx: 0, vy: 0 });
  });
  it("caps wild throws and keeps their direction", () => {
    const { vx, vy } = sampleVelocity([{ x: 0, y: 0, t: 0 }, { x: 900, y: 900, t: 16 }], 16);
    expect(Math.hypot(vx, vy)).toBeCloseTo(MAX_THROW);
    expect(vx).toBeCloseTo(vy);
  });
  it("forgets old samples", () => {
    const samples: Sample[] = [];
    for (let t = 0; t < 1000; t += 10) pushSample(samples, { x: t, y: 0, t });
    expect(samples.length).toBeLessThan(20);
  });
});

describe("rewind", () => {
  const path: PathPoint[] = [];
  record(path, { x: 0, y: 0, rot: 0 });
  record(path, { x: 100, y: -50, rot: 90 });
  record(path, { x: 100.2, y: -50, rot: 90 });
  record(path, { x: 200, y: 0, rot: 180 });
  it("skips points that did not move", () => expect(path).toHaveLength(3));
  it("walks the same path from end to start", () => {
    expect(rewindAt(path, 0)).toEqual({ x: 200, y: 0, rot: 180 });
    expect(rewindAt(path, 0.5)).toEqual({ x: 100, y: -50, rot: 90 });
    expect(rewindAt(path, 0.75)).toEqual({ x: 50, y: -25, rot: 45 });
    expect(rewindAt(path, 1)).toEqual({ x: 0, y: 0, rot: 0 });
  });
  it("keeps a bounded history and survives an empty one", () => {
    const long: PathPoint[] = [];
    for (let i = 0; i < 50; i += 1) record(long, { x: i * 5, y: 0, rot: 0 }, 20);
    expect(long).toHaveLength(20);
    expect(long[19].x).toBe(245);
    expect(rewindAt([], 0.4)).toEqual({ x: 0, y: 0, rot: 0 });
  });
});

describe("home", () => {
  it("goes from the left margin to the right margin", () => {
    expect(homeX(desktop, 0)).toBe(24 + 46);
    expect(homeX(desktop, 1)).toBe(1280 - 24 - 46);
    expect(homeX(desktop, 5)).toBe(1280 - 24 - 46);
    expect(homeX(desktop, Number.NaN)).toBe(24 + 46);
  });
  it("leaves the corner free on phones", () => {
    expect(homeX(phone, 1) + phone.size / 2).toBe(390 - 84);
  });
  it("stands on the dock while over it and on the floor elsewhere", () => {
    expect(groundY(desktop, 70)).toBe(800 - 46 - 4);
    expect(groundY(desktop, 640)).toBe(720 - 46 + 1);
    expect(groundY(phone, 60)).toBe(764 - 34 + 1);
    expect(groundY(phone, 300)).toBe(groundY(phone, 60));
  });
  it("never rests in mid hop", () => {
    const floor = groundY(desktop, 70);
    const dock = groundY(desktop, 640);
    for (let p = 0; p <= 1; p += 0.01) {
      const y = groundY(desktop, homeX(desktop, p));
      expect([floor, dock].some((level) => Math.abs(level - y) < 0.01)).toBe(true);
    }
  });
  it("hops without a jump in height", () => {
    for (let x = 300; x < 980; x += 1) {
      expect(Math.abs(groundY(desktop, x + 1) - groundY(desktop, x))).toBeLessThan(5);
    }
  });
  it("lands on the resting height", () => {
    expect(flightBounds(desktop).bottom).toBe(groundY(desktop, 70));
    expect(flightBounds(phone).bottom).toBe(groundY(phone, 70));
  });
});

describe("spring", () => {
  it("settles on its target", () => {
    let state = { value: 0.5, speed: 0 };
    for (let i = 0; i < 120; i += 1) state = spring(state.value, state.speed, 1, 1 / 60, 420, 14);
    expect(state.value).toBeCloseTo(1, 2);
  });
});
