import { describe, expect, it } from "vitest";
import { hasAllSix as isSecretOpen, parseWorlds as parseForms } from "@/lib/world-list";

describe("found forms", () => {
  it("reads a stored list and drops anything unknown or repeated", () => {
    expect(parseForms("saiyan,titan,titan,bleach")).toEqual(["titan", "saiyan"]);
    expect(parseForms(null)).toEqual([]);
    expect(parseForms("")).toEqual([]);
  });
  it("opens the hidden world once any six open worlds are found", () => {
    expect(isSecretOpen(parseForms("titan,note,gate,sword,ninja"))).toBe(false);
    expect(isSecretOpen(parseForms("titan,note,gate,sword,ninja,pirate"))).toBe(false);
    expect(isSecretOpen(parseForms("titan,note,gate,sword,ninja,saiyan"))).toBe(true);
    expect(isSecretOpen(parseForms("note,gate,sword,ninja,saiyan,element"))).toBe(true);
    expect(isSecretOpen(parseForms("titan,note,gate,sword,ninja,saiyan,element"))).toBe(true);
  });
});
