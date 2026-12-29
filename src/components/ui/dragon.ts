/** A long dragon that winds up around Kareem's photo. Two canvases, one behind the frame and one in front. */
const LENGTH = 3500;
const POINTS = 54;
const BODY = 0.4;
const TAU = Math.PI * 2;
const INK = "#0c1838";

interface Spot { x: number; y: number; depth: number }

export function flyDragon(back: HTMLCanvasElement, front: HTMLCanvasElement) {
  const w = back.clientWidth, h = back.clientHeight;
  const scale = Math.min(devicePixelRatio || 1, 1.5);
  const sheets = [back, front].map((canvas) => {
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    return canvas.getContext("2d");
  });
  const thick = w * 0.043;
  const began = performance.now();
  let raf = 0;

  const at = (u: number): Spot => {
    const a = -2.4 + u * TAU * 2.25;
    return { x: w / 2 + Math.cos(a) * w * 0.4, y: h * (1.14 - 1.34 * u) + Math.sin(a) * h * 0.075, depth: Math.sin(a) };
  };

  function line(ctx: CanvasRenderingContext2D, body: Spot[], side: boolean, colour: string, width: (k: number) => number, drop = 0) {
    ctx.strokeStyle = colour;
    for (let i = 1; i < body.length; i++) {
      const p = body[i - 1], q = body[i];
      if ((p.depth + q.depth > 0) !== side) continue;
      const wide = width(i / body.length);
      ctx.lineWidth = wide;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y + drop * wide);
      ctx.lineTo(q.x, q.y + drop * wide);
      ctx.stroke();
    }
  }

  function head(ctx: CanvasRenderingContext2D, spot: Spot, next: Spot) {
    const s = thick / 15;
    ctx.save();
    ctx.translate(spot.x, spot.y);
    const left = next.x < spot.x;
    ctx.scale(left ? -s : s, s);
    ctx.rotate(Math.max(-0.7, Math.min(0.7, Math.atan2(next.y - spot.y, Math.abs(next.x - spot.x) + 0.01))));
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.strokeStyle = INK;
    const shape = (d: string, fill: string) => {
      const path = new Path2D(d);
      ctx.fillStyle = fill;
      ctx.fill(path);
      ctx.stroke(path);
    };
    shape("M-6 -14C-26 -34 -48 -34 -62 -28C-46 -22 -44 -14 -52 -4C-38 -4 -34 4 -40 16C-24 12 -14 14 -4 18z", "#c4421a");
    shape("M2 -16C-6 -34 -22 -44 -34 -58C-12 -56 8 -40 14 -18z", "#f3d9a0");
    shape("M-14 14C10 24 34 24 58 16L54 8L-10 4z", "#1f7a3a");
    shape("M-16 14C-26 -10 -8 -24 14 -22C30 -20 36 -12 50 -12C66 -12 72 -2 66 6C48 12 16 12 -16 14z", "#35a350");
    shape("M26 9l4 8 5 -9zM42 8l4 7 4 -8z", "#fff");
    shape("M10 -14C18 -18 28 -14 30 -6C22 -4 12 -6 10 -14z", "#ff3b28");
    ctx.beginPath();
    ctx.moveTo(60, -8);
    ctx.bezierCurveTo(88, -30, 74, -50, 104, -56);
    ctx.stroke();
    ctx.strokeStyle = "#ffe08a";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  function tick(now: number) {
    const t = Math.min(1, (now - began) / LENGTH);
    const lead = t * (1 + BODY);
    const body = Array.from({ length: POINTS }, (_, i) => at(lead - BODY * (1 - i / (POINTS - 1))));
    const wide = (k: number) => thick * 2 * Math.min(1, 0.12 + k * 1.7);
    sheets.forEach((ctx, index) => {
      if (!ctx) return;
      const side = index === 1;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (t >= 1) return;
      ctx.lineCap = "round";
      ctx.fillStyle = "#c4421a";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      for (let i = 6; i < body.length - 2; i += 2) {
        const p = body[i];
        if (p.depth > 0 !== side) continue;
        const r = wide(i / body.length) * 0.5;
        ctx.beginPath();
        ctx.moveTo(p.x - r * 0.7, p.y - r * 0.6);
        ctx.lineTo(p.x, p.y - r * 2);
        ctx.lineTo(p.x + r * 0.7, p.y - r * 0.6);
        ctx.fill();
        ctx.stroke();
      }
      line(ctx, body, side, INK, (k) => wide(k) + 6);
      line(ctx, body, side, "#2b8a44", wide);
      line(ctx, body, side, "#ffe08a", (k) => wide(k) * 0.42, 0.56);
      line(ctx, body, side, "#6fd06f", (k) => wide(k) * 0.16, -1.7);
      const tip = body[body.length - 1];
      if (tip.depth > 0 === side) head(ctx, tip, at(lead + 0.012));
    });
    if (t < 1) raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    sheets.forEach((ctx) => ctx?.clearRect(0, 0, w, h));
  };
}
