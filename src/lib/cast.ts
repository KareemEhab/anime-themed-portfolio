"use client";
import type { ThemeId } from "@/themes/registry";
import { setPref, usePref } from "./prefs";
import { markGamePlayed, usePlayedGames } from "./progress";
import { play } from "./sound";
import { hasAllSix } from "./world-list";

let entrance = false;

/** True once after a swap, so the new character can introduce itself. */
export function takeEntrance(): boolean {
  const now = entrance;
  entrance = false;
  return now;
}

export function switchCast(second: boolean) {
  entrance = true;
  setPref("kh-cast", second);
  setPref("kh-buddy", true);
}

/** Called when a game gives its first real result. The sixth one brings in the second characters. */
export function gamePlayed(theme: ThemeId) {
  if (!markGamePlayed(theme)) return;
  switchCast(true);
  play("success");
}

export function useCast() {
  const open = hasAllSix(usePlayedGames());
  const wanted = usePref("kh-cast");
  return { open, second: open && wanted };
}
