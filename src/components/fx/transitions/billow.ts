import { lerp, type Random } from "../kit";

export interface Billow {
  x: number;
  y: number;
  r: number;
  angle: number;
  variant: number;
  /** 0..1, for staggering. */
  luck: number;
}

/** Puffs on a loose grid, big enough to hide the whole screen on their own. */
export function coverWithPuffs(rand: Random, w: number, h: number, amount = 48): Billow[] {
  const size = Math.sqrt((w * h) / amount);
  const cols = Math.ceil(w / size);
  const rows = Math.ceil(h / size);
  const list: Billow[] = [];
  for (let row = 0; row <= rows; row++) {
    for (let col = 0; col <= cols; col++) {
      list.push({
        x: (col + (row % 2 ? 0.25 : -0.25) + (rand() - 0.5) * 0.24) * (w / cols),
        y: (row + (rand() - 0.5) * 0.24) * (h / rows),
        r: size * lerp(0.92, 1.18, rand()),
        angle: (rand() - 0.5) * 0.7,
        variant: Math.floor(rand() * 4),
        luck: rand(),
      });
    }
  }
  return list;
}
