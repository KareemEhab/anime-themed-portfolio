export interface Burst {
  /** Viewport coordinates. */
  x: number;
  y: number;
  /** 1 is a normal click. Up to 3 for big moments. */
  power?: number;
}

const handlers = new Set<(burst: Burst) => void>();

/** Draws the active theme's hit effect at a point on screen. */
export function burst(detail: Burst) {
  handlers.forEach((handler) => handler(detail));
}

export function onBurst(handler: (burst: Burst) => void) {
  handlers.add(handler);
  return () => {
    handlers.delete(handler);
  };
}

export function burstFrom(element: Element, power = 1) {
  const box = element.getBoundingClientRect();
  burst({ x: box.left + box.width / 2, y: box.top + box.height / 2, power });
}
