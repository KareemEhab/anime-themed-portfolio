import "./scenes.css";

const r = (n: number) => Math.round(n * 10) / 10;
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const BOX = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice" } as const;
type P = [number, number];

/** Muscle fibres: n curved strokes running from edge a0-a1 to edge b0-b1. */
function fibres(a0: P, a1: P, b0: P, b1: P, n: number, bend = 0) {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x1 = a0[0] + (a1[0] - a0[0]) * t, y1 = a0[1] + (a1[1] - a0[1]) * t;
    const x2 = b0[0] + (b1[0] - b0[0]) * t, y2 = b0[1] + (b1[1] - b0[1]) * t;
    d += `M${r(x1)} ${r(y1)}Q${r((x1 + x2) / 2 + bend)} ${r((y1 + y2) / 2 - bend / 3)} ${r(x2)} ${r(y2)}`;
  }
  return d;
}

const wallTop = (x: number) => 655 - x * 0.07;
const course = (k: number, x: number) => wallTop(x) + 20 + k * (25 + x * 0.011);

function wallArt() {
  const rand = rng(77);
  let lines = "", dark = "", light = "";
  for (let k = 0; k < 15; k++) {
    lines += `M-100 ${r(course(k, -100))}L1700 ${r(course(k, 1700))}`;
    for (let x = -90 + (k % 2) * 34; x < 1700; x += 58 + x * 0.024 + rand() * 14) {
      const w = 56 + x * 0.022, y = course(k, x), y2 = course(k + 1, x);
      lines += `M${r(x)} ${r(y)}V${r(y2)}`;
      const roll = rand();
      const block = `M${r(x)} ${r(y)}L${r(x + w)} ${r(course(k, x + w))}V${r(course(k + 1, x + w))}L${r(x)} ${r(y2)}Z`;
      if (roll < 0.16) dark += block;
      else if (roll > 0.88) light += block;
    }
  }
  return { lines, dark, light };
}
const WALL = wallArt();

interface HouseProps { x: number; y: number; w: number; h: number; rh: number; roof: string; tone: readonly [string, string, string]; flip?: boolean; lit?: boolean }
/** Half-timbered house seen from the corner: gable front, long roof side. */
function House({ x, y, w, h, rh, roof, tone, flip, lit }: HouseProps) {
  const g = r(w * 0.44), m = r(g / 2), far = r(w - g * 0.28);
  const [plaster, side, timber] = tone;
  let tiles = "";
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    tiles += `M${r(m + (g + 8 - m) * t)} ${r(-h - rh + (rh + 8) * t)}L${r(far + (w + 8 - far) * t)} ${r(-h - rh + (rh + 8) * t)}`;
  }
  const pane = lit ? "#f3d58a" : "#4b4f45";
  return (
    <g transform={`translate(${r(flip ? x + w : x)} ${y})${flip ? " scale(-1 1)" : ""}`}>
      <path d={`M${r(w * 0.68)} ${r(-h - rh * 0.6)}v${r(-rh * 0.7)}h${r(w * 0.09)}v${r(rh * 0.7)}z`} fill={timber} />
      <path d={`M${g} ${-h}H${w}V300H${g}z`} fill={side} />
      <path d={`M0 300V${-h}L${m} ${-h - rh}L${g} ${-h}V300z`} fill={plaster} />
      <path d={`M2 ${-h}H${w}M2 ${r(-h * 0.48)}H${w}M2 ${-h}V300M${g} ${-h}V300M${m} ${-h - rh}V${-h}M${r(g * 0.2)} ${r(-h - rh * 0.4)}H${r(g * 0.8)}M3 ${r(-h * 0.48)}L${m} ${-h}L${g} ${r(-h * 0.48)}M${r((g + w) / 2)} ${-h}V0M${w - 2} ${-h}V300M${g} 0L${r((g + w) / 2)} ${r(-h * 0.48)}`} fill="none" stroke={timber} strokeWidth={r(w * 0.026)} />
      <path d={`M${r(g + w * 0.08)} ${r(-h * 0.88)}h${r(w * 0.12)}v${r(h * 0.28)}h${r(-w * 0.12)}zM${r(w * 0.8)} ${r(-h * 0.88)}h${r(w * 0.12)}v${r(h * 0.28)}h${r(-w * 0.12)}zM${r(m - w * 0.05)} ${r(-h * 0.38)}h${r(w * 0.1)}v${r(h * 0.26)}h${r(-w * 0.1)}z`} fill={pane} stroke={timber} strokeWidth="1.5" />
      <path d={`M${m} ${-h - rh}H${far}L${w + 8} ${-h + 8}H${g + 8}z`} fill={roof} />
      <path d={tiles} stroke="#1c1a14" strokeOpacity=".22" strokeWidth="1.6" fill="none" />
      <path d={`M-9 ${-h + 9}L${m} ${-h - rh}L${g + 9} ${-h + 9}`} fill="none" stroke={roof} strokeWidth={r(w * 0.065)} strokeLinejoin="round" />
      <path d={`M-9 ${-h + 5}L${m} ${-h - rh - 4}H${far}`} fill="none" stroke="#fff3d6" strokeOpacity=".28" strokeWidth="2" />
    </g>
  );
}

function row(seed: number, base: number, size: number, roofs: string[], tone: HouseProps["tone"], step: number, litRate: number) {
  const rand = rng(seed);
  const out: HouseProps[] = [];
  for (let x = -70; x < 1640;) {
    const w = size * (0.8 + rand() * 0.5);
    out.push({ x: r(x), y: r(base + rand() * size * 0.22), w: r(w), h: r(size * (0.55 + rand() * 0.25)), rh: r(size * (0.5 + rand() * 0.22)), roof: roofs[Math.floor(rand() * roofs.length)], tone, flip: rand() > 0.5, lit: rand() < litRate });
    x += w * step;
  }
  return out.map((h, i) => <House key={i} {...h} />);
}

/** Half of the skinless face; the other half is mirrored. x=0 is the centre line. */
function HalfFace() {
  const teeth: string[] = [], low: string[] = [];
  for (let i = 0; i < 8; i++) {
    const x = i * 18.5 - i * i * 0.65, w = 17.5 - i * 1.15, up = i * i * 0.22;
    teeth.push(`M${r(x + 0.8)} ${r(378 - up)}q${r(w / 2)} -7 ${r(w)} 0l-1 ${r(37 - i * 1.9)}q${r(-w / 2 + 1)} 5 ${r(-w + 2)} 0z`);
    low.push(`M${r(x + 1.5)} ${r(421 - i * 2.1)}q${r(w / 2)} -4 ${r(w - 1)} 0l-1 ${r(30 - i * 1.4)}q${r(-w / 2 + 1)} 6 ${r(-w + 3)} 0z`);
  }
  return (
    <>
      <path d="M0 0C96 0 176 44 204 134C218 184 214 232 203 266C214 296 212 338 196 362C192 432 158 512 112 548L96 640H0z" fill="#7c2d22" />
      <path d="M0 14C44 8 72 30 76 66C82 120 104 160 112 200C76 176 32 184 0 212z" fill="#ad5038" />
      <path d="M84 26C140 40 188 96 194 176C196 206 190 232 178 246C156 240 138 226 126 204C112 160 88 110 84 26z" fill="#98402d" />
      <path d={fibres([4, 20], [70, 40], [6, 202], [106, 190], 9, 6)} className="titan-fib" />
      <path d={fibres([90, 40], [190, 160], [140, 218], [178, 238], 11, 14)} className="titan-fib" />
      <path d="M8 232C30 188 112 182 146 232C140 292 40 304 8 262z" fill="#b95f43" />
      <path d="M14 236C38 200 104 196 134 236C124 280 44 290 14 256zM8 226C36 178 118 178 152 226" className="titan-fib" />
      <path d="M24 240C46 212 98 210 122 240C110 268 48 276 24 252z" fill="#1d0807" />
      <path d="M0 190C20 196 26 226 34 240C62 228 104 212 152 214C162 214 168 206 160 198C120 176 60 176 30 190C18 196 10 186 0 180z" fill="#7a2a1f" />
      <path d="M30 238C62 224 104 210 150 214C112 216 70 232 40 250z" fill="#2a0c0a" />
      <path d={fibres([20, 190], [130, 184], [34, 232], [150, 212], 9, 0)} className="titan-fib" />
      <path d="M186 258C160 268 132 276 108 298C82 330 66 344 52 362C84 372 104 362 118 370C150 352 188 318 196 284z" fill="#b2573d" />
      <path d={fibres([190, 264], [188, 300], [56, 356], [112, 366], 8, -10)} className="titan-fib" />
      <path d="M200 296C208 380 184 456 138 498C120 462 118 402 134 362C160 350 184 326 200 296z" fill="#93392a" />
      <path d={fibres([146, 356], [198, 306], [130, 470], [164, 470], 7, 10)} className="titan-fib" />
      <path d="M0 356C48 352 92 344 124 338C136 372 130 424 112 452C80 468 40 474 0 474z" fill="#2a0c0a" />
      <path d="M0 360C46 358 92 352 120 346C126 356 128 366 128 374C90 372 44 384 0 384z" fill="#8a3529" />
      <path d={teeth.join("")} fill="#e2d6b2" />
      <path d={low.join("")} fill="#c9ba92" />
      <path d="M0 446C44 448 84 442 120 426C116 444 110 454 104 460C70 476 34 480 0 480z" fill="#80301f" />
      <path d="M112 334C120 372 120 420 100 466M126 334C136 380 132 424 114 462M98 340C108 366 108 384 104 396" fill="none" stroke="#a84a35" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 478C40 480 76 474 106 460C112 500 96 540 70 562H0z" fill="#a34a34" />
      <path d={fibres([4, 484], [100, 470], [6, 552], [68, 552], 7, 4)} className="titan-fib" />
      <path d="M0 196C12 204 16 240 18 276L38 312C36 332 20 340 0 336z" fill="#c97a58" />
      <path d="M4 300L28 316C24 332 14 334 4 330z" fill="#240a09" />
      <path d="M140 222C164 238 184 250 200 256C188 270 160 272 134 288" fill="none" stroke="#e0a581" strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

function Finger({ x, w, len }: { x: number; w: number; len: number }) {
  const h = w / 2;
  return (
    <g transform={`translate(${x} ${r(wallTop(x))})`}>
      <path d={`M${-h + 6} 6h${w + 8}l-4 ${len + 14}q${-h} 16 ${-w + 4} 0z`} fill="#3f4739" fillOpacity=".45" />
      <path d={`M${-h} 14C${-h - 5} -46 ${h + 5} -46 ${h} 14L${r(h * 0.8)} ${r(len * 0.34)}L${r(h * 0.9)} ${r(len * 0.46)}L${r(h * 0.5)} ${len - 8}C${r(h * 0.3)} ${len + 9} ${r(-h * 0.3)} ${len + 9} ${r(-h * 0.5)} ${len - 8}L${r(-h * 0.9)} ${r(len * 0.5)}z`} fill="#762b20" />
      <path d={`M${-h} 14C${-h - 5} -40 ${r(h * 0.1)} -42 ${r(h * 0.1)} 0L0 ${len - 4}C${r(-h * 0.3)} ${len + 2} ${r(-h * 0.45)} ${len - 4} ${r(-h * 0.5)} ${len - 8}L${r(-h * 0.9)} ${r(len * 0.5)}z`} fill="#a34c36" />
      <path d={fibres([-h + 4, 8], [h - 4, 8], [-h * 0.36, len - 8], [h * 0.36, len - 8], 6, 2)} className="titan-fib" />
      <path d={`M${r(-h * 0.7)} -14q${r(h * 0.7)} -14 ${r(h * 1.4)} 0M${r(-h * 0.66)} ${r(len * 0.5)}q${r(h * 0.66)} -10 ${r(h * 1.3)} 0`} fill="none" stroke="#d08c69" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

const STEAM = [[1080, 440, 120, 0], [1210, 90, 150, -4], [1480, 330, 140, -8], [1330, 480, 130, -11]];
const BIRDS = [[0, 0, 1], [54, 22, 0.8], [96, -14, 1.1], [150, 18, 0.7], [-40, 34, 0.75], [190, -8, 0.6]];

export default function TitanScene() {
  return (
    <>
      <div className="layer" data-depth="0.05">
        <svg {...BOX}>
          <defs>
            <linearGradient id="titan-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#aab6ac" /><stop offset=".3" stopColor="#cbd3c5" /><stop offset=".62" stopColor="#dcdfcd" /><stop offset="1" stopColor="#d8d6bd" /></linearGradient>
            <radialGradient id="titan-sun"><stop offset="0" stopColor="#fff6d9" /><stop offset=".45" stopColor="#f4e6c0" stopOpacity=".7" /><stop offset="1" stopColor="#e6dfc3" stopOpacity="0" /></radialGradient>
          </defs>
          <rect x="-100" y="-120" width="1800" height="1100" fill="url(#titan-sky)" />
          <circle cx="1230" cy="250" r="560" fill="url(#titan-sun)" />
          <path d="M-100 90C60 60 120 120 250 96C330 40 450 60 520 104C640 84 700 130 830 112C900 130 700 158 560 150C420 176 300 150 180 168C60 160 0 176 -100 168z" fill="#b9c3b8" />
          <path d="M-100 70C80 30 160 86 290 66C400 14 520 50 600 76C520 92 420 84 330 104C200 96 60 128 -100 110z" fill="#a3afa5" />
          <path d="M900 -40C1000 40 1140 10 1230 44C1340 10 1480 50 1700 20V-140H900z" fill="#a9b4a9" />
          <path d="M-100 560C40 520 140 556 260 530C380 500 470 548 600 536C760 512 840 560 1000 540C1200 520 1400 560 1700 530V700H-100z" fill="#d2d6c4" />
        </svg>
      </div>
      <div className="layer" data-depth="0.15">
        <svg {...BOX}>
          <defs>
            <linearGradient id="titan-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dcd9c2" stopOpacity="0" /><stop offset="1" stopColor="#d9d6bf" stopOpacity=".75" /></linearGradient>
            <radialGradient id="titan-steam"><stop offset="0" stopColor="#fffdf2" stopOpacity=".85" /><stop offset=".5" stopColor="#f6f3e4" stopOpacity=".45" /><stop offset="1" stopColor="#f0eddc" stopOpacity="0" /></radialGradient>
            <clipPath id="titan-skull"><path d="M0 0C96 0 176 44 204 134C218 184 214 232 203 266C214 296 212 338 196 362C192 432 158 512 112 548L96 640H-96L-112 548C-158 512 -192 432 -196 362C-212 338 -214 296 -203 266C-214 232 -218 184 -204 134C-176 44 -96 0 0 0z" /></clipPath>
          </defs>
          <g className="titan-shift titan-peek">
            <g transform="translate(1290 24) scale(1.22 1.08)">
              <g className="surge-head"><g className="titan-an-head">
                <path d="M-330 640C-300 520 -200 480 -110 470H110C200 480 300 520 330 640z" fill="#762b20" />
                <path d={fibres([-300, 560], [-120, 480], [-180, 640], [-60, 640], 12, 12) + fibres([300, 560], [120, 480], [180, 640], [60, 640], 12, -12)} className="titan-fib" />
                <HalfFace />
                <g transform="translate(1.2 0) scale(-1 1)"><HalfFace /></g>
                <g clipPath="url(#titan-skull)">
                  <path d="M60 -10C120 120 60 220 130 300C150 400 100 480 90 650H240V-10z" fill="#33100d" fillOpacity=".34" />
                  <path d="M-206 130C-180 50 -100 6 -10 4C-90 24 -160 70 -184 150C-196 200 -190 240 -190 262C-204 236 -214 180 -206 130z" fill="#efb48c" fillOpacity=".55" />
                  <rect x="-340" y="330" width="680" height="320" fill="url(#titan-haze)" />
                </g>
                <g className="surge-mouth">
                  <path d="M-104 392C-70 372 70 372 104 392C112 450 72 520 0 522C-72 520 -112 450 -104 392z" fill="#210706" stroke="#4c1511" strokeWidth="5" />
                  <path d="M-58 486C-30 456 30 456 58 486C36 512 -36 512 -58 486z" fill="#a8392c" />
                  <path d="M-92 390l6 30 18 -36 6 42 20 -46 6 48 18 -50 4 50 18 -50 14 48 16 -46 14 40 14 -34 14 24V386C60 372 -60 372 -92 384z" fill="#f4ecd0" />
                </g>
                <g className="titan-an-eye">
                  <circle cx="-72" cy="241" r="15" fill="#f4ecd0" /><circle cx="72" cy="241" r="15" fill="#dccfac" />
                  <circle cx="-74" cy="242" r="5.5" fill="#1d0807" /><circle cx="70" cy="242" r="5.5" fill="#1d0807" />
                  <g className="surge-eyes" fill="#7dffb0"><circle cx="-72" cy="241" r="17" /><circle cx="72" cy="241" r="17" /><circle cx="-72" cy="241" r="34" fillOpacity=".35" /><circle cx="72" cy="241" r="34" fillOpacity=".35" /></g>
                </g>
              </g></g>
            </g>
            {STEAM.map(([x, y, s, d]) => (
              <g key={x} transform={`translate(${x} ${y})`}><g className="titan-an-steam" style={{ animationDelay: `${d}s` }}><ellipse rx={s} ry={s * 0.62} fill="url(#titan-steam)" /><ellipse cx={s * 0.5} cy={-s * 0.4} rx={s * 0.7} ry={s * 0.5} fill="url(#titan-steam)" /></g></g>
            ))}
          </g>
          <g transform="translate(900 150)"><g className="titan-an-birds">
            {BIRDS.map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-22 -8C-14 -14 -6 -8 0 0C6 -8 14 -14 24 -6C14 -8 6 -2 1 7C-4 0 -12 -8 -22 -8z" fill="#2c352c" />)}
          </g></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.35">
        <svg {...BOX} className="titan-low">
          <defs>
            <linearGradient id="titan-wall" x1="0" x2="1"><stop offset="0" stopColor="#c2c8b8" /><stop offset=".5" stopColor="#b4bba9" /><stop offset="1" stopColor="#959d8a" /></linearGradient>
          </defs>
          <g className="titan-shift">
            <path d={`M950 640C940 560 960 512 1000 506C1050 488 1120 500 1146 540L1160 640zM1420 640C1420 540 1460 506 1510 500C1570 496 1640 520 1650 640z`} fill="#7f2f23" />
            <path d={fibres([970, 540], [1130, 526], [970, 620], [1140, 620], 10, 0) + fibres([1440, 540], [1630, 526], [1430, 620], [1640, 620], 10, 0)} className="titan-fib" />
          </g>
          <path d={`M-100 ${wallTop(-100)}L1700 ${wallTop(1700)}V1260H-100z`} fill="url(#titan-wall)" />
          <path d={WALL.dark} fill="#747d6a" fillOpacity=".2" /><path d={WALL.light} fill="#eef0e2" fillOpacity=".3" />
          <path d={WALL.lines} stroke="#6f7865" strokeOpacity=".42" strokeWidth="1.6" fill="none" />
          {[180, 520, 880, 1250, 1590].map((x) => (
            <g key={x}><path d={`M${x} ${r(wallTop(x) + 4)}h34l12 640h-58z`} fill="#c3c9b8" /><path d={`M${x + 34} ${r(wallTop(x) + 4)}l12 640h34l-26 -636z`} fill="#6b7461" fillOpacity=".55" /><path d={`M${x - 4} ${r(wallTop(x) + 60)}h42M${x - 6} ${r(wallTop(x) + 130)}h48`} stroke="#8a937e" strokeWidth="3" /></g>
          ))}
          <path d={`M-100 ${wallTop(-100) - 8}L1700 ${wallTop(1700) - 14}V${wallTop(1700) + 16}L-100 ${wallTop(-100) + 10}z`} fill="#d5dacb" />
          <path d={`M-100 ${wallTop(-100) + 10}L1700 ${wallTop(1700) + 16}v14L-100 ${wallTop(-100) + 17}z`} fill="#6b7461" fillOpacity=".5" />
          <g className="titan-shift">
            <path d="M1010 640l-14 34 18 26-10 40M1100 640l16 30-12 34M1500 620l-12 40 20 30M1580 620l14 50" stroke="#3f4739" strokeWidth="3" fill="none" />
            {[[960, 56, 118], [1016, 64, 158], [1078, 64, 150], [1134, 54, 112], [1440, 58, 120], [1500, 66, 160], [1564, 66, 150]].map(([x, w, l]) => <Finger key={x} x={x} w={w} len={l} />)}
          </g>
        </svg>
      </div>
      <div className="layer" data-depth="0.5">
        <svg {...BOX} className="titan-low">
          {row(41, 838, 92, ["#93705d", "#7f7a68", "#8c6151", "#86806c"], ["#cfccb6", "#b3b29c", "#77705d"], 0.82, 0)}
          <g transform="translate(858 860)">
            <path d="M0 300V-150H54V300z" fill="#c4c2ab" /><path d="M32 300V-150H54V300z" fill="#9c9c86" />
            <path d="M-7 -148L27 -262L61 -148z" fill="#6d5546" /><path d="M27 -262L61 -148H34z" fill="#4e3d33" />
            <path d="M27 -262v-26M20 -278h14" stroke="#4e3d33" strokeWidth="3" /><path d="M17 -100v-22q10 -16 20 0v22zM12 -60h30M12 -20h30" fill="#4a4a3e" stroke="#847f69" strokeWidth="3" />
          </g>
        </svg>
      </div>
      <div className="layer" data-depth="0.6">
        <svg {...BOX}>
          <g transform="translate(930 -260)"><g className="titan-an-scout">
            <path d="M-34 0L-3 858M46 0L5 858" stroke="#2c352c" strokeWidth="1.4" />
            <g transform="translate(0 866) rotate(24) scale(1.25)">
              <path d="M-4 -6C-30 -14 -46 0 -58 -8C-48 14 -26 18 -4 14z" fill="#2f4b36" /><path d="M-4 -6C-26 -10 -40 4 -58 -8C-46 4 -24 8 -4 4z" fill="#47684c" />
              <path d="M-6 -8h13l3 20-6 18 4 14-6 2-8 -18-10 12-5 -4 10-18z" fill="#3a2f25" /><circle cx="2" cy="-14" r="6.5" fill="#e0b592" /><path d="M-6 -14C-6 -26 10 -26 9 -15L2 -18z" fill="#2b2018" />
              <path d="M6 -4L30 -16M4 2L26 12" stroke="#3a2f25" strokeWidth="4" /><path d="M28 -16L58 -30M25 12L56 14" stroke="#eef2ee" strokeWidth="2.6" />
            </g>
          </g></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.8">
        <svg {...BOX}>
          {row(97, 960, 168, ["#7a3f31", "#55503f", "#6a4a38", "#4b5243"], ["#d6c7a4", "#a89a7a", "#4a3a2b"], 0.9, 0.3)}
          {row(23, 1230, 230, ["#2b3329", "#3a2a22", "#313a30"], ["#5c5a48", "#434535", "#23251d"], 0.86, 0.6)}
        </svg>
      </div>
    </>
  );
}
