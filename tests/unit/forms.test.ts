import { describe, expect, it } from "vitest";
import { parseForms } from "@/lib/found-forms";

describe("found forms", () => {
  it("reads a stored list and drops anything unknown or repeated", () => {
    expect(parseForms("saiyan,titan,titan,bleach")).toEqual(["titan", "saiyan"]);
    expect(parseForms(null)).toEqual([]);
    expect(parseForms("")).toEqual([]);
  });
});
