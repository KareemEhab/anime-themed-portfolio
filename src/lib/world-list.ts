"use client";
import { useSyncExternalStore } from "react";
import { OPEN_THEMES, THEME_IDS, type ThemeId } from "@/themes/registry";

const NONE: readonly ThemeId[] = [];

/** Reads a stored list. Drops unknown ids and repeats. */
export function parseWorlds(value: string | null): readonly ThemeId[] {
  const names = new Set((value ?? "").split(","));
  return THEME_IDS.filter((id) => names.has(id));
}

/** True once all six open worlds are in the list. The hidden one doesn't count. */
export function hasAllSix(list: readonly ThemeId[]): boolean {
  return OPEN_THEMES.every((id) => list.includes(id));
}

export function countOpen(list: readonly ThemeId[]): number {
  return OPEN_THEMES.filter((id) => list.includes(id)).length;
}

/** A list of worlds that the browser remembers, such as the ones whose game was played. */
export function createWorldList(key: string) {
  const listeners = new Set<() => void>();
  let known: readonly ThemeId[] | null = null;

  function get(): readonly ThemeId[] {
    if (known) return known;
    try {
      known = parseWorlds(localStorage.getItem(key));
    } catch {
      // Storage can be blocked. Start from none.
      known = NONE;
    }
    return known;
  }

  /** Returns true only for the world that completes the six. */
  function add(id: ThemeId): boolean {
    const current = get();
    if (current.includes(id)) return false;
    known = parseWorlds([...current, id].join(","));
    try {
      localStorage.setItem(key, known.join(","));
    } catch {
      // Keep it for this visit only.
    }
    listeners.forEach((listener) => listener());
    return !hasAllSix(current) && hasAllSix(known);
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  const useList = () => useSyncExternalStore(subscribe, get, () => NONE);
  return { get, add, useList };
}
