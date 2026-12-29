import { describe, expect, it } from "vitest";
import {
  balances, nextElement, BOSS_HP, BUG_CAUSES, GAUGE_LIMIT, POWER_MAX, RECOVER_AFTER, WORLD_LINES,
  advancePhase, bandFor, cleanText, fixedLine, hash, healed, hitDamage, hpLevel, isSkill, judgeCut, markerAt,
  nextCombo, powerAt, seconds, signSequence, signsInRound, sweepMs, targetFor, techniqueFor, worldLine, writingPlan,
  TECHNIQUES, CHARGE_MS,
} from "../../src/components/playground/logic";

describe("text helpers", () => {
  it("hashes the same text to the same unsigned number", () => {
    expect(hash("bug")).toBe(hash("bug"));
    expect(hash("bug")).not.toBe(hash("bugs"));
    expect(hash("")).toBeGreaterThanOrEqual(0);
  });
  it("cleans input and keeps the limit", () => {
    expect(cleanText("  a \n b  ", 40)).toBe("a b");
    expect(cleanText("x".repeat(60), 40)).toHaveLength(40);
    expect(cleanText("   ", 40)).toBe("");
  });
  it("formats time", () => {
    expect(seconds(6420)).toBe("6.4");
    expect(seconds(-5)).toBe("0.0");
  });
});

describe("notebook", () => {
  it("gives each bug a fixed cause, ignoring case", () => {
    expect(fixedLine("Login loop")).toBe(fixedLine("login loop"));
    expect(BUG_CAUSES.some((cause) => fixedLine("Login loop").endsWith(`Cause: ${cause}.`))).toBe(true);
  });
  it("reaches every cause", () => {
    const seen = new Set(Array.from({ length: 400 }, (_, i) => fixedLine(`bug ${i}`)));
    expect(seen.size).toBe(BUG_CAUSES.length);
  });
  it("writes letters in order, with a pause between words", () => {
    const plan = writingPlan("one bug", 80);
    expect(plan).toEqual(writingPlan("one bug", 80));
    expect(plan.words.map((word) => word.map((g) => g.char).join(""))).toEqual(["one", "bug"]);
    const [first, second] = plan.words;
    const end = first[2].start + first[2].duration;
    expect(second[0].start - end).toBeGreaterThan(80);
    expect(plan.total).toBeGreaterThan(second[2].start);
    for (const glyph of plan.words.flat()) {
      expect(Math.abs(glyph.dy)).toBeLessThan(0.05);
      expect(Math.abs(glyph.rotate)).toBeLessThanOrEqual(4);
    }
  });
  it("keeps emoji in one piece", () => {
    expect(writingPlan("a😀", 80).words[0]).toHaveLength(2);
  });
});

describe("world lines", () => {
  it("always gives six digits and does not change", () => {
    for (let i = 0; i < 500; i++) expect(worldLine(`message ${i}`).digits).toMatch(/^\d{6}$/);
    expect(worldLine("buy milk")).toEqual(worldLine(" Buy milk "));
  });
  it("reaches every description", () => {
    expect(new Set(Array.from({ length: 400 }, (_, i) => worldLine(`m${i}`).text)).size).toBe(WORLD_LINES.length);
  });
});

describe("timing cuts", () => {
  it("sweeps right and then back", () => {
    expect(markerAt(0)).toBe(0);
    expect(markerAt(1)).toBe(1);
    expect(markerAt(1.5)).toBeCloseTo(0.5);
    expect(advancePhase(1.9, 200, 1000)).toBeCloseTo(0.1);
  });
  it("judges centre, edge and outside", () => {
    const band = { left: 0.4, width: 0.2 };
    expect(judgeCut(0.5, band)).toBe("perfect");
    expect(judgeCut(0.41, band)).toBe("clean");
    expect(judgeCut(0.61, band)).toBe("miss");
    expect(judgeCut(0.1, band)).toBe("miss");
  });
  it("gets harder with each cut and miss, up to a limit", () => {
    expect(bandFor(1).width).toBeLessThan(bandFor(0).width);
    expect(bandFor(2).width).toBeLessThan(bandFor(1).width);
    expect(sweepMs(0, 1)).toBeLessThan(sweepMs(0, 0));
    expect(sweepMs(2, 50)).toBe(620);
  });
});

describe("boss fight", () => {
  it("counts hits until the boss recovers", () => {
    expect(nextCombo(4, 300)).toBe(5);
    expect(nextCombo(4, RECOVER_AFTER + 1)).toBe(1);
  });
  it("turns every tenth hit into a skill", () => {
    expect([0, 9, 10, 20].map(isSkill)).toEqual([false, false, true, true]);
    expect(hitDamage(10)).toBeGreaterThan(hitDamage(9) * 3);
  });
  it("never heals past full and changes colour by level", () => {
    expect(healed(BOSS_HP - 1, 5000)).toBe(BOSS_HP);
    expect([1, 0.4, 0.1].map((share) => hpLevel(BOSS_HP * share))).toEqual(["high", "mid", "low"]);
  });
  it("can be won in a fair number of hits", () => {
    let hp = BOSS_HP;
    let hits = 0;
    while (hp > 0) hp -= hitDamage(++hits);
    expect(hits).toBeGreaterThan(20);
    expect(hits).toBeLessThan(40);
  });
});

describe("hand signs", () => {
  it("keeps the start of the sequence when a round adds a sign", () => {
    expect(signSequence(42, 6).slice(0, 5)).toEqual(signSequence(42, 5));
    expect(signsInRound(2)).toBe(signsInRound(1) + 1);
  });
  it("never repeats a sign back to back", () => {
    for (let seed = 0; seed < 50; seed++) {
      const list = signSequence(seed, 20);
      list.forEach((sign, i) => {
        expect(sign).toBeGreaterThanOrEqual(0);
        expect(sign).toBeLessThan(5);
        if (i) expect(sign).not.toBe(list[i - 1]);
      });
    }
  });
  it("has a technique for any round", () => {
    for (let round = 1; round < 30; round++) expect(TECHNIQUES[techniqueFor(round)]).toBeDefined();
  });
});

describe("beam", () => {
  it("only climbs and stops at the top", () => {
    let last = -1;
    for (let ms = 0; ms <= CHARGE_MS; ms += 100) {
      const power = powerAt(ms);
      expect(power).toBeGreaterThan(last);
      last = power;
    }
    expect(powerAt(CHARGE_MS * 3)).toBe(POWER_MAX);
  });
  it("picks bigger targets for bigger charges", () => {
    expect([200, 5000, GAUGE_LIMIT, GAUGE_LIMIT + 1].map(targetFor)).toEqual(["rock", "mountain", "mountain", "moon"]);
  });
});

describe("balance the elements", () => {
  const all = [0, 1, 2, 3] as const;
  it("gives every element exactly one that balances it", () => {
    for (const asked of all) expect(all.filter((answer) => balances(answer, asked))).toHaveLength(1);
    expect(new Set(all.map((asked) => all.find((answer) => balances(answer, asked)))).size).toBe(4);
  });
  it("never asks the same element twice in a row", () => {
    for (const last of all) for (const luck of [0, 0.4, 0.99, 1]) expect(nextElement(last, luck)).not.toBe(last);
  });
});
