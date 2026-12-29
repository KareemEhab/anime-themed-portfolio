import { describe, expect, it } from "vitest";
import { DIGS, MAP_SIZE, digDistance } from "@/components/playground/logic";

const cells = Array.from({ length: MAP_SIZE * MAP_SIZE }, (_, i) => i);

describe("treasure map", () => {
  it("counts steps, with a diagonal as one", () => {
    expect(digDistance(0, 0)).toBe(0);
    expect(digDistance(0, 6)).toBe(1);
    expect(digDistance(0, 24)).toBe(4);
    expect(digDistance(4, 5)).toBe(4);
  });

  it("can always be won by someone who reads the clues", () => {
    // Always digs where the biggest group of leftover squares is smallest.
    const solve = (left: number[], digs: number): boolean => {
      if (left.length <= digs) return true;
      if (digs <= 1) return false;
      const split = (cell: number) => {
        const groups = new Map<number, number[]>();
        for (const spot of left) {
          const steps = digDistance(cell, spot);
          if (steps) groups.set(steps, [...(groups.get(steps) ?? []), spot]);
        }
        return [...groups.values()];
      };
      const worst = (cell: number) => Math.max(0, ...split(cell).map((group) => group.length));
      return [...cells].sort((a, b) => worst(a) - worst(b)).slice(0, 6).some((cell) => split(cell).every((group) => solve(group, digs - 1)));
    };
    expect(solve(cells, DIGS)).toBe(true);
  });
});
