"use client";
import { useEffect, useEffectEvent, useMemo, useRef } from "react";
import type { ReactNode, RefObject } from "react";

/** Timeouts that are all cancelled when the toy goes away. */
export function useTimers() {
  const ids = useRef<Set<number>>(null);

  useEffect(() => {
    const set = new Set<number>();
    ids.current = set;
    return () => set.forEach((id) => clearTimeout(id));
  }, []);

  return useMemo(
    () => ({
      after(ms: number, run: () => void) {
        const id = window.setTimeout(() => {
          ids.current?.delete(id);
          run();
        }, ms);
        ids.current?.add(id);
      },
      clear() {
        ids.current?.forEach((id) => clearTimeout(id));
        ids.current?.clear();
      },
    }),
    [],
  );
}

/** Runs a frame loop only while it is wanted, on screen and in a visible tab. */
export function useLoop(target: RefObject<Element | null>, running: boolean, step: (dt: number) => void) {
  const onStep = useEffectEvent(step);

  useEffect(() => {
    const element = target.current;
    if (!running || !element) return;
    let frame = 0;
    let last = 0;
    let onScreen = true;

    const tick = (time: number) => {
      const dt = last ? Math.min(50, time - last) : 16;
      last = time;
      onStep(dt);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      const go = onScreen && !document.hidden;
      if (go && !frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      } else if (!go && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [target, running]);
}

/** Clock reading for event handlers. */
export const now = () => performance.now();

/**
 * A game button that reacts on the way down instead of on release.
 * Clicks from assistive tech still work: those arrive with a detail of 0.
 */
export function PressButton({ onPress, waiting, children }: { onPress: () => void; waiting?: boolean; children: ReactNode }) {
  return (
    <button
      className="toy-button toy-button-big"
      type="button"
      aria-disabled={waiting || undefined}
      onPointerDown={(event) => {
        if (event.button === 0) onPress();
      }}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        if (!event.repeat) onPress();
      }}
      onKeyUp={(event) => {
        if (event.key === " ") event.preventDefault();
      }}
      onClick={(event) => {
        if (event.detail === 0) onPress();
      }}
    >
      {children}
    </button>
  );
}

/** The only live region in a toy. Keep the text short. */
export function Status({ children }: { children: ReactNode }) {
  return (
    <p className="toy-status" role="status" aria-live="polite">
      {children}
    </p>
  );
}
