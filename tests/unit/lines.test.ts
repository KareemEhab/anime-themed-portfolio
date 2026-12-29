import { describe, expect, it } from "vitest";
import { createPicker, LINES } from "@/components/companion/lines";
import { THEME_IDS } from "@/themes/registry";

describe("what the characters say", () => {
  it("never says the same line twice in a row", () => {
    const pick = createPicker();
    const lines = ["a", "b", "c"];
    const seen = new Set<string>();
    let last = "";
    for (let i = 0; i < 500; i += 1) {
      const line = pick(lines);
      expect(line).not.toBe(last);
      last = line;
      seen.add(line);
    }
    expect(seen.size).toBe(3);
  });

  it.each(THEME_IDS)("%s has several different lines for every moment, for both characters", (id) => {
    for (const character of LINES[id]) {
      const all = Object.values(character).flat();
      expect(new Set(all).size).toBe(all.length);
      for (const lines of Object.values(character)) expect(lines.length).toBeGreaterThanOrEqual(4);
    }
  });
});
