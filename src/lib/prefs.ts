"use client";
import { useSyncExternalStore } from "react";

type Key = "kh-sound" | "kh-buddy" | "kh-cast";
const defaults: Record<Key, boolean> = { "kh-sound": false, "kh-buddy": true, "kh-cast": false };
const memory = new Map<Key, boolean>();
const listeners = new Set<() => void>();

export function getPref(key: Key): boolean {
  const known = memory.get(key);
  if (known !== undefined) return known;
  let value = defaults[key];
  try {
    const stored = localStorage.getItem(key);
    if (stored === "on" || stored === "off") value = stored === "on";
  } catch {
    // Storage can be blocked. Keep the default.
  }
  memory.set(key, value);
  return value;
}

export function setPref(key: Key, value: boolean) {
  memory.set(key, value);
  try {
    localStorage.setItem(key, value ? "on" : "off");
  } catch {
    // Keep the choice for this visit only.
  }
  listeners.forEach((listener) => listener());
}

export function usePref(key: Key): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    () => getPref(key),
    () => defaults[key],
  );
}
