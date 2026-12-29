/**
 * Timing and queue rules for theme transitions, with no drawing and no DOM.
 * Every run commits exactly once, while the screen is covered, and the latest request wins.
 */
export interface SequencerOptions<R> {
  duration: (request: R) => number;
  /** Progress (0..1) at which the screen is fully covered. */
  commitAt?: number;
  /** Longest step counted for one frame, so a slow theme change does not skip the reveal. */
  maxStep?: number;
  commit: (request: R) => void;
  end: () => void;
  /** True when both requests lead to the same place, so the second one needs no run. */
  same?: (a: R, b: R) => boolean;
}

export type DrawFrame<R> = (request: R, progress: number, covering: boolean) => void;

export function createSequencer<R>(options: SequencerOptions<R>) {
  const commitAt = options.commitAt ?? 0.5;
  const maxStep = options.maxStep ?? 50;
  let active: R | null = null;
  let queued: R | null = null;
  let progress = 0;
  let committed = false;

  function begin(request: R) {
    active = request;
    progress = 0;
    committed = false;
  }

  /** Jumps to the end state: the newest target is applied and nothing is left running. */
  function flush() {
    if (active === null) return;
    const target = queued ?? (committed ? null : active);
    active = null;
    queued = null;
    try {
      if (target !== null) options.commit(target);
    } finally {
      options.end();
    }
  }

  return {
    get running() {
      return active !== null;
    },
    request(request: R) {
      if (active === null) begin(request);
      else if (committed) queued = options.same?.(active, request) ? null : request;
      // Not covered yet: keep the clock and swap the target, so the cover never opens again.
      else active = request;
    },
    /** Advances the clock, draws, then commits if this frame covers the screen. */
    frame(elapsed: number, draw: DrawFrame<R>) {
      if (active === null) return;
      progress += Math.min(Math.max(elapsed, 0), maxStep) / options.duration(active);
      const covering = !committed && progress >= commitAt;
      if (covering) progress = commitAt;
      if (progress >= 1) {
        if (queued === null) {
          active = null;
          options.end();
          return;
        }
        const next = queued;
        queued = null;
        begin(next);
      }
      try {
        draw(active, progress, covering);
      } catch {
        flush();
        return;
      }
      if (covering) {
        committed = true;
        options.commit(active);
      }
    },
    flush,
  };
}
