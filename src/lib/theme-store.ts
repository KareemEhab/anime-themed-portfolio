"use client";
import { useSyncExternalStore } from "react";
import { DEFAULT_THEME, isThemeId, type ThemeId } from "@/themes/registry";

export interface ThemeRequest {
  from: ThemeId;
  to: ThemeId;
  origin: { x: number; y: number };
}

type RequestHandler = (request: ThemeRequest) => void;

const listeners = new Set<() => void>();
let handler: RequestHandler | null = null;

export function getTheme(): ThemeId {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const value = document.documentElement.dataset.theme;
  return isThemeId(value) ? value : DEFAULT_THEME;
}

/** Applies a theme at once. The transition layer calls this while the screen is covered. */
export function commitTheme(id: ThemeId) {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem("kh-theme", id);
  } catch {
    // Storage can be blocked. The theme still applies for this visit.
  }
  // A ?theme= link wins over the saved choice, so keep it in step or a reload would undo the change.
  const url = new URL(location.href);
  if (url.searchParams.has("theme")) {
    url.searchParams.set("theme", id);
    history.replaceState(history.state, "", url);
  }
  listeners.forEach((listener) => listener());
}

/** Asks for a theme. Plays the transition when the effects layer is mounted. */
export function requestTheme(to: ThemeId, origin?: { x: number; y: number }) {
  const from = getTheme();
  // The layer also hears about the current world, because that cancels a queued one.
  if (!handler) return from === to ? undefined : commitTheme(to);
  handler({ from, to, origin: origin ?? { x: innerWidth / 2, y: innerHeight / 2 } });
}

/** Registers the transition layer. Returns a cleanup function. */
export function onThemeRequest(next: RequestHandler) {
  handler = next;
  return () => {
    if (handler === next) handler = null;
  };
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useTheme(): ThemeId {
  return useSyncExternalStore(subscribe, getTheme, () => DEFAULT_THEME);
}
