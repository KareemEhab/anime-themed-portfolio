import type { Ctx } from "../kit";

export interface Stage {
  w: number;
  h: number;
  /** Where the visitor clicked. */
  x: number;
  y: number;
  seed: number;
  /** Canvas pixels per CSS pixel. */
  scale: number;
  /** Name to write in the Death Note transition, and the font to write it in. */
  title: string;
  hand: string;
}

export interface Transition<S> {
  duration: number;
  /** Fills anything still see-through at the moment the theme changes. */
  cover: string;
  init: (stage: Stage) => S;
  draw: (ctx: Ctx, w: number, h: number, t: number, state: S) => void;
}

export interface Scene {
  duration: number;
  cover: string;
  draw: (ctx: Ctx, t: number) => void;
}

/** Hides the state type, so all six transitions fit in one table. */
export function define<S>(transition: Transition<S>) {
  return (stage: Stage): Scene => {
    const state = transition.init(stage);
    return {
      duration: transition.duration,
      cover: transition.cover,
      draw: (ctx, t) => transition.draw(ctx, stage.w, stage.h, t, state),
    };
  };
}
