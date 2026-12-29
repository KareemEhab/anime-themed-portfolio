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

const cheerers = new Set<() => void>();

/** Tells the companion that Kareem's photo has just transformed. */
export function cheer() {
  cheerers.forEach((handler) => handler());
}

export function onCheer(handler: () => void) {
  cheerers.add(handler);
  return () => {
    cheerers.delete(handler);
  };
}

const finales = new Set<() => void>();

/** Opens the screen with all six forms. */
export function showFinale() {
  finales.forEach((handler) => handler());
}

export function onFinale(handler: () => void) {
  finales.add(handler);
  return () => {
    finales.delete(handler);
  };
}
