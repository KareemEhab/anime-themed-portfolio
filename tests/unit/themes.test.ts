import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { THEMES, THEME_IDS, isThemeId } from "@/themes/registry";

const css = readFileSync("src/themes/themes.css", "utf8");

function tokens(id: string) {
  const block = css.split(`[data-theme="${id}"] {`)[1]?.split("}")[0] ?? "";
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]!]));
}
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const v = parseInt(hex.slice(at, at + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

describe("themes", () => {
  it("rejects unknown ids", () => {
    expect(isThemeId("titan")).toBe(true);
    expect(isThemeId("bleach")).toBe(false);
    expect(isThemeId(null)).toBe(false);
  });

  it.each(THEME_IDS)("%s has readable text everywhere", (id) => {
    const t = tokens(id);
    const pairs = [
      ["ink", "bg"], ["muted", "bg"], ["panel-ink", "panel"], ["panel-muted", "panel"],
      ["panel-accent", "panel"], ["accent-ink", "accent"], ["panel-ink", "field"],
    ] as const;
    for (const [text, back] of pairs) {
      expect(contrast(t[text]!, t[back]!), `${text} on ${back}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it.each(THEME_IDS)("%s uses its browser bar colour as the background", (id) => {
    expect(THEMES[id].bar).toBe(tokens(id).bg);
  });
});
