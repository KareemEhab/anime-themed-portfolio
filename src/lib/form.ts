"use client";
import { useSyncExternalStore } from "react";
import type { ThemeId } from "@/themes/registry";

let changedIn: ThemeId | null = null;
const listeners = new Set<() => void>();

/** The world where Kareem's photo is transformed right now. A new world starts from the photo. */
export function setFormWorld(theme: ThemeId | null) {
  if (theme === changedIn) return;
  changedIn = theme;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const useFormWorld = () => useSyncExternalStore(subscribe, () => changedIn, () => null);
