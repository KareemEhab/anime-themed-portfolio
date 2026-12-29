import "./scenes.css";

const r = (n: number) => Math.round(n * 10) / 10;
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const BOX = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice" } as const;

type P = [number, number];
/** Smooth line through the midpoints of pts. */
function smooth(pts: P[], join = "M") {
  let d = `${join}${r(pts[0][0])} ${r(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) d += `Q${r(pts[i][0])} ${r(pts[i][1])} ${r((pts[i][0] + pts[i + 1][0]) / 2)} ${r((pts[i][1] + pts[i + 1][1]) / 2)}`;
  const e = pts[pts.length - 1];
  return `${d}L${r(e[0])} ${r(e[1])}`;
}

/** Tapered tail with an S-bend, rooted at 0,0: outline, shaded half, dark tip. */
function tail(angle: number, len: number, bend: number, width: number) {
  const L: P[] = [], R: P[] = [], M: P[] = [];
  let x = 0, y = 0;
  const n = 22;
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = angle + bend * Math.sin(t * 5.4 + 0.4);
    const w = width * (0.34 + 0.9 * Math.sin(Math.pow(t, 1.35) * Math.PI)) * (t > 0.96 ? 0 : 1) * (1 - t * 0.25);
    const nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
    L.push([x + nx, y + ny]); R.push([x - nx, y - ny]); M.push([x + nx * 0.1, y + ny * 0.1]);
    x += (Math.cos(a) * len) / n; y += (Math.sin(a) * len) / n;
  }
  const shape = (p: P[], q: P[]) => `${smooth(p)}${smooth([...q].reverse(), "L")}z`;
  const c = 15, tuft: P[] = [L[c], [(L[c][0] + M[c + 2][0]) / 2, (L[c][1] + M[c + 2][1]) / 2], M[c - 2], [(R[c][0] + M[c + 2][0]) / 2, (R[c][1] + M[c + 2][1]) / 2], R[c]];
  return { d: shape(L, R), shade: shape(angle < -1.5 ? L : M, angle < -1.5 ? M : R), rim: smooth(angle < -1.5 ? R : L), tip: `${smooth(L.slice(c))}${smooth(R.slice(c).reverse(), "L")}L${tuft.map((p) => `${r(p[0])} ${r(p[1])}`).reverse().join("L")}z` };
}
const TAILS = [
  [-2.95, 560, 0.5, 34], [-2.68, 600, 0.46, 36], [-2.4, 590, 0.42, 36], [-2.12, 570, 0.38, 36], [-1.84, 540, 0.34, 36],
  [-1.52, 520, -0.34, 36], [-1.2, 540, -0.38, 36], [-0.88, 520, -0.42, 34], [-0.54, 480, -0.46, 34],
].map(([a, l, c, w]) => tail(a, l, c, w));

function Fox() {
  return (
    <g transform="translate(1370 510)">
      {[[0, 2, 4], [1, 5], [8, 6], [7, 3]].map((set, k) => (
        <g key={k} className="ninja-an-tail" style={{ animationDelay: `${-k * 2.3}s`, animationDuration: `${8 + k * 1.3}s` }}>
          {set.map((i) => <g key={i}><path d={TAILS[i].d} fill="#bd3f14" stroke="#5e1407" strokeWidth="5" strokeLinejoin="round" /><path d={TAILS[i].shade} fill="#8a240b" /><path d={TAILS[i].tip} fill="#4a0f05" /><path d={TAILS[i].rim} fill="none" stroke="#ff9a45" strokeWidth="4" /></g>)}
        </g>
      ))}
      <g className="surge-fox-head"><g transform="translate(128 -268) scale(.94)">
        <path d="M-170 460C-160 160 -110 40 0 20C120 40 170 150 190 460z" fill="#8f260c" /><path d="M-170 460C-160 160 -110 40 0 20C-70 70 -120 180 -126 460z" fill="#c4471a" />
        <path d="M-84 10L-134 -166C-96 -150 -56 -112 -36 -62L36 -62C56 -112 96 -150 134 -166L84 10L112 40L82 48L96 84L58 82L22 142L0 158L-22 142L-58 82L-96 84L-82 48L-112 40z" fill="#a83210" />
        <path d="M0 -62H36C56 -112 96 -150 134 -166L84 10L112 40L82 48L96 84L58 82L22 142L0 158z" fill="#7a1d0a" /><path d="M-84 10L-134 -166C-96 -150 -56 -112 -36 -62" fill="none" stroke="#ff8a35" strokeWidth="5" />
        <path d="M-76 -30L-116 -134C-92 -112 -70 -88 -56 -56zM76 -30L116 -134C92 -112 70 -88 56 -56z" fill="#3d0d05" />
        <path d="M-74 14C-52 4 -28 16 -16 38C-38 42 -62 36 -74 14zM74 14C52 4 28 16 16 38C38 42 62 36 74 14z" fill="#2a0803" />
        <g className="ninja-an-eyes"><path d="M-66 18C-50 12 -32 20 -23 34C-40 36 -58 32 -66 18zM66 18C50 12 32 20 23 34C40 36 58 32 66 18z" fill="#ffd23c" /><path d="M-44 17l5 9 -3 8 -5 -8zM44 17l-5 9 3 8 5 -8z" fill="#5a0f04" /></g>
        <path d="M-14 122L0 112L14 122L0 136z" fill="#240602" /><path d="M-60 88C-40 128 -20 146 0 148C20 146 40 128 60 88" fill="none" stroke="#2a0803" strokeWidth="4" /><path d="M-44 112l5 17 7 -7zM44 112l-5 17 -7 -7zM-25 130l4 14 7 -6zM25 130l-4 14 -7 -6z" fill="#fff0cf" />
        <path d="M-20 -40L0 6L20 -40M-8 60L0 92L8 60" fill="none" stroke="#5e1407" strokeWidth="5" />
      </g></g>
    </g>
  );
}

/** One carved head: h picks the hair, brow and chin shape. */
function Face({ x, y, s, h }: { x: number; y: number; s: number; h: number }) {
  const hair = [
    "M-74 -10C-84 -70 -60 -112 0 -116C60 -112 84 -70 74 -10L62 -48L40 -62L20 -44L0 -66L-22 -44L-42 -62L-62 -48z",
    "M-72 40L-86 -30L-78 -80L-52 -70L-44 -116L-14 -86L10 -124L28 -84L62 -108L64 -66L88 -56L72 40L64 -40C30 -58 -30 -58 -64 -40z",
    "M-76 96C-92 10 -84 -90 -8 -112C66 -118 94 -30 76 96L62 60V-20C40 -44 4 -56 -20 -58C-34 -44 -54 -34 -62 -20V60z",
    "M-78 20L-104 -14L-76 -30L-96 -76L-56 -72L-54 -118L-18 -92L8 -130L26 -90L66 -112L62 -70L100 -66L78 -30L100 0L74 20L60 -36L24 -50L0 -34L-28 -52L-60 -36z",
  ][h];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-66 -60H66V40C64 84 34 112 0 122C-34 112 -64 84 -66 40z" fill="#d98b48" /><path d="M10 -60H66V40C64 84 34 112 0 122C24 90 30 40 10 -60z" fill="#a55d2b" />
      <path d="M-60 -22L-14 -12V2C-32 -4 -48 -4 -60 2zM60 -22L14 -12V2C32 -4 48 -4 60 2z" fill="#7a3d1b" /><path d="M-52 4C-40 -4 -24 -2 -18 8C-28 14 -44 14 -52 4zM52 4C40 -4 24 -2 18 8C28 14 44 14 52 4z" fill="#f0ae68" /><path d="M-52 4C-40 -4 -24 -2 -18 8M52 4C40 -4 24 -2 18 8" stroke="#5e2c12" strokeWidth="4" fill="none" />
      <path d="M-8 -8L-14 46L0 54L14 46L8 -8z" fill="#eaa35c" /><path d="M2 -8L4 52L18 46L8 -8z" fill="#854620" /><path d="M-28 76Q0 68 28 76L20 82Q0 78 -20 82z" fill="#6e3516" /><path d="M-16 92Q0 98 16 92" stroke="#7a3d1b" strokeWidth="4" fill="none" />
      {h === 0 && <path d="M-20 104L0 150L20 104Q0 116 -20 104z" fill="#b96a32" />}{h === 1 && <path d="M-64 -44H64V-24H-64z" fill="#f0ae68" stroke="#7a3d1b" strokeWidth="4" />}{h === 2 && <path d="M-46 -40L0 -22L46 -40L0 -32z" fill="#7a3d1b" />}
      <path d={hair} fill="#b56a32" /><path d={hair} fill="none" stroke="#7a3d1b" strokeWidth="4" strokeLinejoin="round" /><path d="M20 -110C70 -104 88 -40 74 20L62 -40L40 -60z" fill="#8a4a22" fillOpacity=".6" /><path d="M-66 -40C-70 -76 -50 -98 -18 -104" stroke="#f6bd7c" strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  );
}

interface TowerProps { x: number; y: number; w: number; h: number; k: number; c: readonly [string, string]; tone: readonly [string, string, string]; lit?: boolean }
/** Village building: drum with a round roof (k 0-1), a stacked pair (2) or a water tank on stilts (3). */
function Tower({ x, y, w, h, k, c, tone, lit }: TowerProps) {
  const [wall, shade, dark] = tone, a = r(w / 2), e = r(w * 0.09);
  const win = lit ? "#ffd977" : dark;
  if (k === 3) return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-a + 6} 400L${-a * 0.7} ${-h * 0.5}M${a - 6} 400L${a * 0.7} ${-h * 0.5}M${-a} 40L${a * 0.8} ${-h * 0.3}M${a} 40L${-a * 0.8} ${-h * 0.3}M${-a} 40H${a}`} stroke={dark} strokeWidth="6" />
      <path d={`M${-a} ${-h}V${-h * 0.45}A${a} ${e} 0 0 0 ${a} ${-h * 0.45}V${-h}z`} fill={c[0]} /><path d={`M${a * 0.2} ${-h}V${-h * 0.45 + e}A${a} ${e} 0 0 0 ${a} ${-h * 0.45}V${-h}z`} fill={c[1]} /><path d={`M${-a} ${-h * 0.85}A${a} ${e} 0 0 0 ${a} ${-h * 0.85}M${-a} ${-h * 0.6}A${a} ${e} 0 0 0 ${a} ${-h * 0.6}`} fill="none" stroke={dark} strokeOpacity=".6" strokeWidth="3" />
      <path d={`M${-a - 5} ${-h}L0 ${-h - w * 0.34}L${a + 5} ${-h}A${a + 5} ${e} 0 0 1 ${-a - 5} ${-h}z`} fill={shade} /><path d={`M0 ${-h - w * 0.34}L${a + 5} ${-h}L${a * 0.2} ${-h + e}z`} fill={dark} />
    </g>
  );
  const roof = k === 1 ? `M${-a - 12} ${-h}C${-a} ${-h - w * 0.2} ${-a * 0.3} ${-h - w * 0.3} 0 ${-h - w * 0.62}C${a * 0.3} ${-h - w * 0.3} ${a} ${-h - w * 0.2} ${a + 12} ${-h}A${a + 12} ${e} 0 0 1 ${-a - 12} ${-h}z` : `M${-a - 9} ${-h}C${-a - 6} ${-h - w * 0.56} ${a + 6} ${-h - w * 0.56} ${a + 9} ${-h}A${a + 9} ${e} 0 0 1 ${-a - 9} ${-h}z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {k === 2 && <g transform={`translate(${r(-a * 0.15)} ${r(-h - w * 0.3)}) scale(.56)`}><path d={`M${-a} ${-h * 0.6}V20H${a}V${-h * 0.6}z`} fill={wall} /><path d={`M${a * 0.3} ${-h * 0.6}V20H${a}V${-h * 0.6}z`} fill={shade} /><path d={roof} transform={`translate(0 ${r(h * 0.4)})`} fill={c[0]} /><path d={`M${-a * 0.5} ${-h * 0.36}h${a * 0.5}v${h * 0.2}h${-a * 0.5}z`} fill={win} /></g>}
      <path d={`M${-a} ${-h}V400H${a}V${-h}z`} fill={wall} /><path d={`M${a * 0.34} ${-h}V400H${a}V${-h}z`} fill={shade} /><path d={`M${-a} ${-h}A${a} ${e * 1.6} 0 0 0 ${a} ${-h}v${e * 1.4}A${a} ${e * 1.6} 0 0 1 ${-a} ${-h + e * 1.4}z`} fill={dark} fillOpacity=".4" />
      <path d={`M${-a} ${-h * 0.34}A${a} ${e} 0 0 0 ${a} ${-h * 0.34}v9A${a} ${e} 0 0 1 ${-a} ${-h * 0.34 + 9}z`} fill={c[1]} />
      <path d={`M${r(-a * 0.66)} ${r(-h * 0.76)}h${r(a * 0.42)}v${r(h * 0.22)}h${r(-a * 0.42)}zM${r(a * 0.02)} ${r(-h * 0.74)}h${r(a * 0.42)}v${r(h * 0.22)}h${r(-a * 0.42)}zM${r(-a * 0.3)} ${r(-h * 0.12)}a14 14 0 0 1 28 0v${r(h * 0.3)}h-28z`} fill={win} stroke={dark} strokeWidth="3" />
      <path d={roof} fill={c[0]} /><path d={roof} fill="none" stroke={dark} strokeOpacity=".55" strokeWidth="2.5" />
      <path d={k === 1 ? `M0 ${-h - w * 0.62}C${a * 0.3} ${-h - w * 0.3} ${a} ${-h - w * 0.2} ${a + 12} ${-h}L${a * 0.3} ${-h + e}z` : `M${a * 0.3} ${-h - w * 0.4}C${a * 0.8} ${-h - w * 0.36} ${a + 8} ${-h - w * 0.2} ${a + 9} ${-h}L${a * 0.36} ${-h + e}z`} fill={c[1]} />
      <path d={`M0 ${-h - w * (k === 1 ? 0.6 : 0.42)}v-20`} stroke={dark} strokeWidth="4" /><circle cy={r(-h - w * (k === 1 ? 0.6 : 0.42) - 22)} r="5" fill={dark} />
    </g>
  );
}

function village(seed: number, base: number, size: number, roofs: readonly (readonly [string, string])[], tone: TowerProps["tone"], litRate: number) {
  const rand = rng(seed), out: TowerProps[] = [];
  for (let x = -60; x < 1680; ) {
    const w = Math.round(size * (0.7 + rand() * 0.6));
    out.push({ x: Math.round(x + w / 2), y: Math.round(base + rand() * size * 0.3), w, h: Math.round(size * (0.55 + rand() * 0.6)), k: Math.floor(rand() * 4), c: roofs[Math.floor(rand() * roofs.length)], tone, lit: rand() < litRate });
    x += w * 0.98;
  }
  return out.map((t, i) => <Tower key={i} {...t} />);
}

/** Wind spiral. */
function spiral(turns: number, R: number) {
  const n = Math.round(turns * 16);
  return smooth(Array.from({ length: n }, (_, i): P => { const a = (i / 16) * Math.PI * 2, q = (R * i) / n; return [Math.cos(a) * q, Math.sin(a) * q]; }));
}
const LEAF = "M0 -26C20 -16 22 12 0 28C-22 12 -20 -16 0 -26z";
const LEAVES = [[420, 170, 1.1, 40, 0], [690, 770, 1.3, -50, 5], [960, 150, 0.9, 110, 9], [1140, 740, 1.6, 20, 2.5], [180, 740, 1, -20, 12]];

export default function NinjaScene() {
  return (
    <>
      <div className="layer" data-depth="0.05">
        <svg {...BOX}>
          <defs>
            <linearGradient id="ninja-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f77a22" /><stop offset=".3" stopColor="#ff9733" /><stop offset=".62" stopColor="#ffb14e" /><stop offset="1" stopColor="#ffd27c" /></linearGradient>
            <radialGradient id="ninja-sun"><stop offset="0" stopColor="#fffbe0" /><stop offset=".7" stopColor="#ffeeb0" /><stop offset="1" stopColor="#ffdf8c" /></radialGradient><radialGradient id="ninja-glow"><stop offset=".45" stopColor="#ffe08e" stopOpacity=".8" /><stop offset="1" stopColor="#ffc45c" stopOpacity="0" /></radialGradient>
          </defs>
          <rect x="-100" y="-120" width="1800" height="1300" fill="url(#ninja-sky)" />
          <g className="ninja-sunpos"><circle cx="1170" cy="300" r="560" fill="url(#ninja-glow)" /><circle cx="1170" cy="300" r="318" fill="url(#ninja-sun)" /></g>
          <g transform="translate(330 420)" fill="none" stroke="#ffb556" strokeLinecap="round"><g className="ninja-an-swirl"><path d={spiral(3.2, 300)} strokeWidth="13" />{[0, 122, 236].map((q) => <path key={q} transform={`rotate(${q}) translate(330 0) rotate(20) scale(3)`} d={LEAF} fill="#ffb556" stroke="none" />)}<path d="M-190 -230C-110 -330 10 -340 90 -300M-250 200C-180 290 -70 330 60 310" strokeWidth="9" /></g></g>
          <path d="M-100 140C60 110 200 150 360 128C480 112 600 140 700 130C600 160 480 152 380 168C220 186 60 160 -100 184zM760 90C880 60 1000 96 1140 72C1300 50 1440 90 1700 60V104C1500 124 1340 96 1200 112C1040 130 880 106 760 90z" fill="#ffc169" /><path d="M-100 158C60 134 200 168 360 146C300 176 60 164 -100 184zM900 98C1040 84 1160 100 1300 84C1180 116 1040 120 900 98z" fill="#ffe0a0" />
          <path d="M-100 660C120 620 260 668 420 640C600 610 700 650 900 640V760H-100z" fill="#ffc068" />
        </svg>
      </div>
      <div className="layer" data-depth="0.15"><svg {...BOX}><g className="ninja-fox"><g className="surge-fox"><Fox /></g></g></svg></div>
      <div className="layer" data-depth="0.28">
        <svg {...BOX}>
          <g className="ninja-cliff">
            <path d="M430 1000L520 760L596 716L640 640L706 604L734 508L790 470L822 424L930 404L1010 418L1090 392L1210 404L1300 386L1420 410L1520 392L1720 420V1260H430z" fill="#c87a3c" />
            <path d="M430 1000L520 760L596 716L640 640L706 604L734 508L790 470L822 424L842 520L800 600L812 700L760 1000z" fill="#ef9f55" /><path d="M822 424L930 404L1010 418L1090 392L1210 404L1300 386L1420 410L1520 392L1720 420V440L1520 414L1420 432L1300 408L1210 426L1090 414L1010 440L930 426L826 446z" fill="#f7bd76" />
            <path d="M620 700L650 760L640 860M720 600L742 680L728 780M556 760L566 860M1562 470L1580 600L1560 760M1016 440L1008 600L1022 760M1210 430L1216 560M1404 440L1396 620" stroke="#8a4a22" strokeWidth="5" fill="none" strokeOpacity=".6" />
            <Face x={918} y={560} s={1.06} h={0} /><Face x={1112} y={552} s={1.08} h={1} /><Face x={1306} y={552} s={1.06} h={2} /><Face x={1492} y={560} s={1.08} h={3} />
            <path d="M700 760C860 700 1000 740 1180 716C1380 700 1500 736 1720 706V1260H700z" fill="#8d4f26" />
            <path d={[...Array(30)].map((_, i) => { const x = 440 + i * 43, y = 790 - Math.sin(i * 1.7) * 14 - Math.min(60, i * 6); return `M${r(x - 34)} ${r(y)}a34 34 0 1 1 68 0V1000H${r(x - 34)}z`; }).join("")} fill="#5d6b2c" /><path d={[...Array(30)].map((_, i) => { const x = 434 + i * 43, y = 784 - Math.sin(i * 1.7) * 14 - Math.min(60, i * 6); return `M${r(x - 22)} ${r(y)}a22 22 0 1 1 44 0z`; }).join("")} fill="#8c9a3e" />
          </g>
        </svg>
      </div>
      <div className="layer" data-depth="0.5">
        <svg {...BOX}>{village(52, 850, 96, [["#d9622a", "#a9421a"], ["#5f8f7a", "#3f6a5c"], ["#e0a03a", "#ac7220"], ["#c44a2c", "#8e2f1c"]], ["#f6d193", "#d99f5c", "#7a4524"], 0)}</svg>
      </div>
      <div className="layer" data-depth="0.8">
        <svg {...BOX}>
          {village(9, 985, 172, [["#b3361a", "#7d2010"], ["#2f6a72", "#1d474f"], ["#cf7a1f", "#96500f"], ["#3f7a4a", "#285434"]], ["#e9b877", "#b87a42", "#4a2412"], 0.5)}
          <path d="M-100 700C200 780 420 770 640 716C860 780 1100 780 1330 706C1460 750 1580 750 1700 720" fill="none" stroke="#4a2412" strokeWidth="3" />
          {village(31, 1260, 240, [["#5a1c10", "#3b1009"], ["#1b3f4a", "#112a33"]], ["#8a5530", "#5f371d", "#2a1409"], 0.7)}
        </svg>
      </div>
      <div className="layer" data-depth="0.95">
        <svg {...BOX}>
          {LEAVES.map(([x, y, s, rot, d], i) => <g key={i} transform={`translate(${x} ${y})`}><g className="ninja-an-leaf" style={{ animationDelay: `${-d}s`, animationDuration: `${13 + i * 1.7}s` }}><g transform={`rotate(${rot}) scale(${s})`}><path d={LEAF} fill={i % 2 ? "#b9cc55" : "#ffd25a"} /><path d="M0 -26C20 -16 22 12 0 28z" fill={i % 2 ? "#98b03c" : "#f5ae35"} /><path d="M0 -26V40M0 -8l9 -7M0 4l11 -8M0 -6l-9 -7M0 8l-11 -8" stroke="#fff6d0" strokeOpacity=".9" strokeWidth="1.8" fill="none" /></g></g></g>)}
        </svg>
      </div>
    </>
  );
}
