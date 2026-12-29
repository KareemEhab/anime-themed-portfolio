import { TAU, inOut, lerp, outBack, seg, type Ctx } from "../kit";
import { define, type Stage } from "./types";

/** Four colours sweep in from the four sides, turn once around the middle and leave the way they came. */
const SIDES = [["#f2e6b8", "#fffaf0"], ["#e2683a", "#ffd27a"], ["#7d9a4a", "#c8de8a"], ["#4fa6c4", "#d2f3fb"]] as const;

function draw(ctx: Ctx, w: number, h: number, t: number, stage: Stage) {
  const close = t < 0.5 ? inOut(seg(t, 0, 0.42)) : 1 - inOut(seg(t, 0.58, 1));
  const reach = Math.hypot(w, h);
  const x = lerp(stage.x, w / 2, close);
  const y = lerp(stage.y, h / 2, close);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(inOut(t) * TAU * 0.5);
  SIDES.forEach(([fill, light], i) => {
    ctx.save();
    ctx.rotate((i / 4) * TAU);
    // A quarter each. The tip starts outside the screen and ends in the middle.
    const tip = (1 - close) * reach * 1.1;
    ctx.beginPath();
    ctx.moveTo(tip, tip);
    ctx.lineTo(tip + reach * 2, tip);
    ctx.lineTo(tip + reach * 2, tip + reach * 2);
    ctx.lineTo(tip, tip + reach * 2);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = light;
    ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
  const show = seg(t, 0.3, 0.46) * (1 - seg(t, 0.56, 0.68));
  if (show <= 0) return;
  const size = Math.min(w, h) * 0.13 * outBack(show);
  SIDES.forEach(([fill, light], i) => {
    const angle = (i / 4) * TAU + t * 9;
    ctx.beginPath();
    ctx.arc(w / 2 + Math.cos(angle) * size, h / 2 + Math.sin(angle) * size, size * 0.42, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = light;
    ctx.stroke();
  });
}

export const element = define<Stage>({ duration: 1500, cover: "#7d9a4a", init: (stage) => stage, draw });
