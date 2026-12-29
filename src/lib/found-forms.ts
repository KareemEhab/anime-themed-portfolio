"use client";
import { useSyncExternalStore } from "react";
import { THEME_IDS, type ThemeId } from "@/themes/registry";

const KEY = "kh-forms";
const NONE: readonly ThemeId[] = [];
const listeners = new Set<() => void>();
let found: readonly ThemeId[] | null = null;

/** Reads a stored list. Drops unknown ids and repeats. */
export function parseForms(value: string | null): readonly ThemeId[] {
  const names = new Set((value ?? "").split(","));
  return THEME_IDS.filter((id) => names.has(id));
}

export function getFoundForms(): readonly ThemeId[] {
  if (found) return found;
  try {
    found = parseForms(localStorage.getItem(KEY));
  } catch {
    // Storage can be blocked. Start from none.
    found = NONE;
  }
  return found;
}

/** Remembers that the visitor has seen this world's form. Returns true when it was the last one missing. */
export function markFormFound(id: ThemeId): boolean {
  const current = getFoundForms();
  if (current.includes(id)) return false;
  found = parseForms([...current, id].join(","));
  try {
    localStorage.setItem(KEY, found.join(","));
  } catch {
    // Keep it for this visit only.
  }
  listeners.forEach((listener) => listener());
  return found.length === THEME_IDS.length;
}

export function useFoundForms(): readonly ThemeId[] {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getFoundForms,
    () => NONE,
  );
}
