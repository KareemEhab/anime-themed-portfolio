import { existsSync, readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { hash, rng, seg } from "../../src/components/fx/kit";
import { makeMotes, moteCount } from "../../src/components/fx/ambient";
import { createSequencer } from "../../src/components/fx/sequencer";

const pref = vi.hoisted(() => ({ on: false }));
vi.mock("../../src/lib/prefs", () => ({ getPref: () => pref.on }));
vi.mock("../../src/lib/theme-store", () => ({ getTheme: () => "ninja" }));

const setup = () => {
  const commit = vi.fn<(to: string) => void>();
  const end = vi.fn();
  const draw = vi.fn();
  const sequencer = createSequencer<string>({ duration: () => 1000, commit, end });
  const run = (frames: number, step = 20) => {
    for (let i = 0; i < frames; i++) sequencer.frame(step, draw);
  };
  return { commit, end, draw, sequencer, run };
};

describe("transition sequencer", () => {
  it("commits once, on a covering frame that was drawn first", () => {
    const { commit, end, draw, sequencer, run } = setup();
    commit.mockImplementation(() => {
      expect(draw).toHaveBeenLastCalledWith("gate", 0.5, true);
    });
    sequencer.request("gate");
    run(80);
    expect(commit.mock.calls).toEqual([["gate"]]);
    expect(end).toHaveBeenCalledTimes(1);
    expect(sequencer.running).toBe(false);
    expect(draw.mock.calls.filter((call) => call[2])).toHaveLength(1);
  });

  it("never skips the covered frame, even when frames are very slow", () => {
    const { commit, draw, sequencer, run } = setup();
    sequencer.request("gate");
    run(40, 5000);
    expect(commit).toHaveBeenCalledTimes(1);
    expect(draw).toHaveBeenCalledWith("gate", 0.5, true);
  });

  it("swaps the target when a new request arrives before the cover", () => {
    const { commit, end, sequencer, run } = setup();
    sequencer.request("gate");
    run(10);
    sequencer.request("note");
    sequencer.request("ninja");
    run(80);
    expect(commit.mock.calls).toEqual([["ninja"]]);
    expect(end).toHaveBeenCalledTimes(1);
  });

  it("queues only the latest request after the cover", () => {
    const { commit, end, sequencer, run } = setup();
    sequencer.request("gate");
    run(30);
    sequencer.request("note");
    sequencer.request("sword");
    run(120);
    expect(commit.mock.calls).toEqual([["gate"], ["sword"]]);
    expect(end).toHaveBeenCalledTimes(1);
  });

  it("drops the queue when the current target is picked again", () => {
    const commit = vi.fn();
    const sequencer = createSequencer<string>({ duration: () => 1000, commit, end: vi.fn(), same: (a, b) => a === b });
    sequencer.request("gate");
    for (let i = 0; i < 30; i++) sequencer.frame(20, () => {});
    sequencer.request("note");
    sequencer.request("gate");
    for (let i = 0; i < 120; i++) sequencer.frame(20, () => {});
    expect(commit.mock.calls).toEqual([["gate"]]);
  });

  it("still commits and ends when drawing throws", () => {
    const { commit, end, sequencer } = setup();
    sequencer.request("gate");
    sequencer.frame(20, () => {
      throw new Error("broken");
    });
    expect(commit.mock.calls).toEqual([["gate"]]);
    expect(end).toHaveBeenCalledTimes(1);
    expect(sequencer.running).toBe(false);
  });

  it("does not commit twice when drawing throws after the cover", () => {
    const { commit, end, sequencer, run } = setup();
    sequencer.request("gate");
    run(30);
    sequencer.frame(20, () => {
      throw new Error("broken");
    });
    expect(commit).toHaveBeenCalledTimes(1);
    expect(end).toHaveBeenCalledTimes(1);
  });

  it("jumps to the newest target when flushed, and flushing again does nothing", () => {
    const { commit, end, sequencer, run } = setup();
    sequencer.request("gate");
    run(30);
    sequencer.request("note");
    sequencer.flush();
    sequencer.flush();
    expect(commit.mock.calls).toEqual([["gate"], ["note"]]);
    expect(end).toHaveBeenCalledTimes(1);
  });
});

describe("helpers", () => {
  it("gives the same random numbers for the same seed", () => {
    const a = rng(42), b = rng(42);
    const values = Array.from({ length: 50 }, () => a());
    expect(values).toEqual(Array.from({ length: 50 }, () => b()));
    expect(values.every((v) => v >= 0 && v < 1)).toBe(true);
    expect(hash(3, 4)).toBe(hash(3, 4));
  });

  it("clamps progress windows", () => {
    expect([seg(0, 0.2, 0.4), seg(0.3, 0.2, 0.4), seg(1, 0.2, 0.4)].map((v) => Number(v.toFixed(3)))).toEqual([0, 0.5, 1]);
  });

  it("limits particles by screen size", () => {
    expect(moteCount(2560, 1440)).toBe(46);
    expect(moteCount(390, 844)).toBeLessThanOrEqual(20);
    expect(makeMotes(rng(1), 390, 844)).toHaveLength(moteCount(390, 844));
  });
});

describe("cursors", () => {
  it("has a file for every cursor in the stylesheet", () => {
    const css = readFileSync("src/components/fx/cursors.css", "utf8");
    const files = [...css.matchAll(/url\((\/cursors\/[^)]+)\)/g)].map((match) => match[1]);
    expect(new Set(files).size).toBe(16);
    for (const file of files) expect(existsSync(`public${file}`), file).toBe(true);
  });
});

describe("sound", () => {
  const made = vi.fn();
  const sources: { onended?: () => void }[] = [];
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers({ toFake: ["performance"] });
    made.mockClear();
    sources.length = 0;
    const param = () => ({ value: 0, setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() });
    const node = () => {
      const self: { onended?: () => void } & Record<string, unknown> = { gain: param(), frequency: param(), Q: param(), threshold: param(), ratio: param(), start: vi.fn(), stop: vi.fn(), connect: (next: unknown) => next };
      return self;
    };
    const source = () => {
      const self = node();
      sources.push(self);
      return self;
    };
    vi.stubGlobal("window", {});
    vi.stubGlobal("AudioContext", class {
      state = "running";
      sampleRate = 100;
      currentTime = 0;
      constructor() { made(); }
      createGain = node;
      createDynamicsCompressor = node;
      createBiquadFilter = node;
      createOscillator = source;
      createBufferSource = source;
      createBuffer = () => ({ getChannelData: () => new Float32Array(100) });
    });
  });
  afterEach(() => {
    pref.on = false;
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("creates nothing while sound is off", async () => {
    const { play } = await import("../../src/lib/sound");
    play("tap");
    expect(made).not.toHaveBeenCalled();
  });

  it("does nothing without Web Audio", async () => {
    pref.on = true;
    vi.stubGlobal("AudioContext", undefined);
    const { play } = await import("../../src/lib/sound");
    expect(() => play("tap")).not.toThrow();
  });

  it("limits repeats and how many sounds overlap", async () => {
    pref.on = true;
    const { play } = await import("../../src/lib/sound");
    play("tap");
    const perTap = sources.length;
    play("tap");
    expect(sources).toHaveLength(perTap);
    for (let i = 0; i < 20; i++) {
      vi.advanceTimersByTime(50);
      play("tap");
    }
    expect(made).toHaveBeenCalledTimes(1);
    expect(sources).toHaveLength(perTap * 8);
    sources.forEach((s) => s.onended?.());
    vi.advanceTimersByTime(50);
    play("tap");
    expect(sources).toHaveLength(perTap * 9);
  });
});

describe("animations", () => {
  it.each(["src/components/companion/companion.css", "src/themes/portrait.css", "src/components/scenes/scenes.css", "src/components/playground/playground.css"])(
    "%s never uses the same name for two animations",
    (file) => {
      const names = [...readFileSync(file, "utf8").matchAll(/@keyframes ([\w-]+)/g)].map((match) => match[1]);
      expect(names.filter((name, i) => names.indexOf(name) !== i)).toEqual([]);
    },
  );
});
