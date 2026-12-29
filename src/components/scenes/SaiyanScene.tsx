import "./scenes.css";

const r = (n: number) => Math.round(n * 10) / 10;
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const BOX = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice" } as const;
const LINE = "#0c1838";
type P = [number, number];

/** Fat rounded cloud: stacked lobes with an ink outline, blue belly and bright top. */
function Cloud({ x, y, s, flip, line = true }: { x: number; y: number; s: number; flip?: boolean; line?: boolean }) {
  const d = "M-190 40C-236 40 -240 -16 -196 -22C-206 -66 -150 -88 -122 -60C-112 -122 -28 -136 -2 -88C24 -118 92 -106 94 -56C136 -76 178 -44 162 -8C214 -8 214 40 170 40z";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={d} fill="#fff" stroke={line ? LINE : "none"} strokeOpacity=".85" strokeWidth={r(4 / s)} strokeLinejoin="round" />
      <path d="M-190 38C-230 38 -234 0 -206 -14C-200 14 -150 24 -120 6C-100 30 -40 34 -16 8C16 34 80 30 98 4C124 20 156 10 164 -6C206 -4 206 38 170 38z" fill="#bfe4f7" />
      <path d="M-122 -60C-116 -40 -100 -34 -88 -36M94 -56C92 -40 84 -30 70 -28M-2 -88C-6 -72 -18 -62 -32 -62" fill="none" stroke="#8ccbea" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

const cubic = (p: P[], t: number): P => { const u = 1 - t, k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [0, 1].map((j) => p.reduce((q, v, i) => q + v[j] * k[i], 0)) as P; };
const poly = (pts: P[]) => pts.map(([x, y]) => `${r(x)} ${r(y)}`).join("L");

/** One visible coil of the dragon, drawn along a cubic. w0-w1 is the half width; belly is the side the pale plates sit on. */
function Coil({ p, w0, w1, belly, n = 26 }: { p: P[]; w0: number; w1: number; belly: 1 | -1; n?: number }) {
  const back: P[] = [], under: P[] = [], mid: P[] = [], lit: P[] = [];
  let plates = "", spikes = "", scales = "";
  for (let i = 0; i <= n; i++) {
    const t = i / n, [x, y] = cubic(p, t), [x2, y2] = cubic(p, t + 0.01), l = Math.hypot(x2 - x, y2 - y);
    const w = w0 + (w1 - w0) * t, nx = (-(y2 - y) / l) * belly, ny = ((x2 - x) / l) * belly, tx = (x2 - x) / l, ty = (y2 - y) / l;
    const at = (k: number): P => [x + nx * w * k, y + ny * w * k];
    under.push(at(1)); back.push(at(-1)); mid.push(at(0.34)); lit.push(at(-0.62));
    plates += `M${poly([at(0.34), at(1)])}`;
    if (i < n) {
      const b = at(-0.94), h = w * (i % 2 ? 0.62 : 0.86);
      spikes += `M${r(b[0] - tx * w * 0.3)} ${r(b[1] - ty * w * 0.3)}L${r(b[0] - nx * h + tx * w * 0.34)} ${r(b[1] - ny * h + ty * w * 0.34)}L${r(b[0] + tx * w * 0.36)} ${r(b[1] + ty * w * 0.36)}z`;
      const c = at(i % 2 ? -0.35 : -0.02); scales += `M${r(c[0] - tx * w * 0.2 - nx * w * 0.14)} ${r(c[1] - ty * w * 0.2 - ny * w * 0.14)}Q${r(c[0] + tx * w * 0.24)} ${r(c[1] + ty * w * 0.24)} ${r(c[0] - tx * w * 0.2 + nx * w * 0.2)} ${r(c[1] - ty * w * 0.2 + ny * w * 0.2)}`;
    }
  }
  const body = `M${poly(back)}L${poly([...under].reverse())}z`;
  return (
    <>
      <path d={spikes} fill="#c4421a" stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d={body} fill="#2f9e4c" stroke={LINE} strokeWidth="7" strokeLinejoin="round" /><path d={`M${poly(back)}L${poly([...lit].reverse())}z`} fill="#6fd06a" />
      <path d={scales} fill="none" stroke="#17693a" strokeWidth="3" strokeLinecap="round" />
      <path d={`M${poly(mid)}L${poly([...under].reverse())}z`} fill="#ffe08a" /><path d={plates} stroke="#c98a2c" strokeWidth="3" /><path d={`M${poly(mid)}`} fill="none" stroke="#17693a" strokeWidth="4" />
    </>
  );
}

function Head() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M60 -44C110 -96 186 -104 236 -88C204 -78 190 -66 178 -50C214 -52 240 -40 256 -22C222 -24 200 -14 184 0C212 6 226 20 232 40C196 26 150 30 110 44z" fill="#2b7d3f" stroke={LINE} strokeWidth="5" />
      <path d="M44 -54C70 -120 130 -158 206 -166C196 -152 180 -146 168 -136C186 -134 196 -138 210 -134C160 -122 118 -90 84 -38zM8 -58C22 -116 66 -156 124 -176C118 -160 106 -150 98 -138C112 -140 122 -142 132 -140C92 -120 62 -92 46 -46z" fill="#e8c27a" stroke={LINE} strokeWidth="5" /><path d="M58 -56C84 -104 124 -136 168 -150M22 -62C36 -104 64 -136 98 -156" fill="none" stroke="#fff0c0" strokeWidth="5" />
      <path d="M-150 44C-120 66 -60 74 -10 66C30 72 76 64 104 40L88 -4L-20 6L-140 22z" fill="#2b8a44" stroke={LINE} strokeWidth="6" /><path d="M-140 40C-90 58 -30 60 20 52L10 30L-130 26z" fill="#8c1f24" /><path d="M-120 44C-100 30 -60 30 -40 48z" fill="#f0706a" />
      <path d="M-128 46l8 -20 9 22zM-96 52l8 -20 9 20zM-60 54l8 -18 9 18zM-26 54l8 -18 9 17z" fill="#fff" stroke={LINE} strokeWidth="2.5" />
      <path d="M-176 2C-190 -18 -176 -42 -150 -40C-124 -46 -96 -34 -70 -36C-56 -66 -24 -82 14 -76C64 -72 104 -44 108 0C108 30 88 44 62 40C40 28 18 26 -8 30C-54 34 -110 34 -156 26C-170 22 -178 14 -176 2z" fill="#37ab54" stroke={LINE} strokeWidth="6" />
      <path d="M-150 -38C-124 -44 -96 -32 -70 -34C-56 -62 -24 -78 14 -72C50 -70 80 -54 96 -30C60 -52 10 -54 -20 -38C-50 -20 -110 -22 -150 -38z" fill="#7ada72" />
      <path d="M-156 26l7 22 11 -19zM-124 30l7 24 11 -22zM-88 32l7 20 10 -19zM-52 32l6 18 10 -18z" fill="#fff" stroke={LINE} strokeWidth="2.5" />
      <path d="M-164 -14C-158 -24 -144 -22 -144 -12C-150 -16 -156 -14 -164 -14z" fill={LINE} /><path d="M-120 6C-90 14 -50 12 -20 4" fill="none" stroke="#17693a" strokeWidth="4" />
      <path d="M-46 -24C-30 -42 2 -42 14 -20C0 -6 -30 -4 -46 -24z" fill="#ff3b28" stroke={LINE} strokeWidth="4" /><circle cx="-16" cy="-24" r="4.5" fill="#fff3c8" /><path d="M-62 -36C-34 -62 10 -58 30 -26C4 -42 -30 -40 -62 -36z" fill="#17693a" stroke={LINE} strokeWidth="4" />
      <path d="M30 0C60 -8 92 6 96 34L84 28L82 46L66 32L54 48L46 26C34 20 28 10 30 0z" fill="#2b7d3f" stroke={LINE} strokeWidth="4" />
      <path d="M-30 66C-50 88 -40 112 -58 128C-24 120 -6 96 0 68zM16 68C10 92 22 108 14 128C42 112 50 88 46 64z" fill="#2b7d3f" stroke={LINE} strokeWidth="4" />
    </g>
  );
}

/** Bent foreleg with four clawed fingers, tucked behind the neck coil. */
function Arm() {
  const limb = "M1196 262C1226 330 1200 372 1128 372", hand = "M1134 372L1092 352M1130 372L1078 376M1130 374L1090 402M1136 376L1122 414";
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={limb} stroke={LINE} strokeWidth="54" /><path d={hand} stroke={LINE} strokeWidth="25" />
      <path d="M1096 344L1066 342L1088 362zM1080 366L1050 378L1080 388zM1084 392L1064 418L1098 410zM1112 410L1114 440L1132 414z" fill="#fff" stroke={LINE} strokeWidth="4" />
      <path d={limb} stroke="#2b8a44" strokeWidth="44" /><path d={hand} stroke="#2b8a44" strokeWidth="15" /><path d="M1186 262C1212 322 1190 358 1128 362" stroke="#5cc060" strokeWidth="14" />
    </g>
  );
}

/** Mushroom rock: tall pillar with an overhanging cap. */
function Rock({ x, y, w, h, haze }: { x: number; y: number; w: number; h: number; haze?: boolean }) {
  const c = haze ? ["#a7c9c4", "#8bb4b8", "#c9e2cf", "#b0d3a8"] : ["#d9985a", "#a5633a", "#f3c283", "#6bbf4b"];
  const o = haze ? "#5f93a6" : LINE, k = r(w * 0.3);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d={`M${-k * 1.25} 400C${-k * 1.1} ${-h * 0.2} ${-k * 0.7} ${-h * 0.5} ${-k * 0.86} ${-h * 0.74}H${k * 0.86}C${k * 0.7} ${-h * 0.5} ${k * 1.1} ${-h * 0.2} ${k * 1.25} 400z`} fill={c[0]} stroke={o} strokeWidth={haze ? 2 : 5} />
      <path d={`M${k * 0.2} 400C${k * 0.36} ${-h * 0.2} ${k * 0.02} ${-h * 0.5} ${k * 0.16} ${-h * 0.74}H${k * 0.8}C${k * 0.66} ${-h * 0.5} ${k * 1.04} ${-h * 0.2} ${k * 1.18} 400z`} fill={c[1]} />
      <path d={`M${-w / 2} ${-h * 0.84}C${-w * 0.56} ${-h * 0.98} ${-w * 0.36} ${-h} 0 ${-h}C${w * 0.38} ${-h} ${w * 0.56} ${-h * 0.98} ${w / 2} ${-h * 0.84}C${w * 0.4} ${-h * 0.72} ${w * 0.24} ${-h * 0.68} 0 ${-h * 0.68}C${-w * 0.24} ${-h * 0.68} ${-w * 0.4} ${-h * 0.72} ${-w / 2} ${-h * 0.84}z`} fill={c[0]} stroke={o} strokeWidth={haze ? 2 : 5} />
      <path d={`M${w * 0.49} ${-h * 0.84}C${w * 0.4} ${-h * 0.72} ${w * 0.24} ${-h * 0.69} 0 ${-h * 0.69}C${w * 0.14} ${-h * 0.74} ${w * 0.18} ${-h * 0.8} ${w * 0.16} ${-h * 0.88}z`} fill={c[1]} />
      <path d={`M${-w * 0.49} ${-h * 0.86}C${-w * 0.54} ${-h * 0.98} ${-w * 0.36} ${-h * 0.99} 0 ${-h * 0.99}C${w * 0.38} ${-h * 0.99} ${w * 0.54} ${-h * 0.98} ${w * 0.49} ${-h * 0.86}C${w * 0.36} ${-h * 0.92} ${w * 0.28} ${-h * 0.84} ${w * 0.14} ${-h * 0.9}C0 ${-h * 0.95} ${-w * 0.1} ${-h * 0.84} ${-w * 0.24} ${-h * 0.89}C${-w * 0.34} ${-h * 0.93} ${-w * 0.42} ${-h * 0.83} ${-w * 0.49} ${-h * 0.86}z`} fill={c[3]} />
      <path d={`M${-k * 0.6} ${-h * 0.6}C${-k * 0.4} ${-h * 0.4} ${-k * 0.8} ${-h * 0.2} ${-k * 0.7} 60M${-w * 0.36} ${-h * 0.8}q${w * 0.1} ${h * 0.05} ${w * 0.22} ${h * 0.05}`} fill="none" stroke={c[2]} strokeWidth={r(w * 0.04)} strokeLinecap="round" />
    </g>
  );
}

const star = (cx: number, cy: number, q: number) => "M" + Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, k = i % 2 ? q * 0.42 : q; return `${r(cx + Math.cos(a) * k)} ${r(cy + Math.sin(a) * k)}`; }).join("L") + "z";
const STARS: P[][] = [[[0, 0]], [[-7, -4], [7, 5]], [[0, -8], [-8, 5], [8, 5]], [[-7, -7], [7, -7], [-7, 7], [7, 7]], [[0, 0], [-10, -8], [10, -8], [-8, 9], [8, 9]], [[0, -11], [10, -4], [10, 7], [0, 12], [-10, 7], [-10, -4]], [[0, 0], [0, -13], [11, -6], [11, 6], [0, 13], [-11, 6], [-11, -6]]];
const ORBS = [[868, 838, 1], [926, 862, 1.12], [1000, 846, 1], [1068, 872, 1.2], [1146, 850, 1.05], [1216, 878, 1.18], [810, 872, 1.08]];

function tufts(seed: number, y: (x: number) => number, step: number, h: number) {
  const rand = rng(seed);
  let d = "";
  for (let x = -90; x < 1690; x += step * (0.5 + rand())) { const b = y(x) + 4, k = h * (0.7 + rand() * 0.6); d += `M${r(x - 11)} ${r(b)}Q${r(x - 9)} ${r(b - k * 0.5)} ${r(x - 14)} ${r(b - k * 0.8)}Q${r(x - 3)} ${r(b - k * 0.6)} ${r(x - 1)} ${r(b - k * 0.3)}Q${r(x + 1)} ${r(b - k * 0.8)} ${r(x + 3)} ${r(b - k)}Q${r(x + 6)} ${r(b - k * 0.6)} ${r(x + 6)} ${r(b - k * 0.25)}Q${r(x + 10)} ${r(b - k * 0.6)} ${r(x + 16)} ${r(b - k * 0.7)}Q${r(x + 12)} ${r(b - k * 0.3)} ${r(x + 12)} ${r(b)}z`; }
  return d;
}
const hill = (x: number) => 822 + Math.sin(x / 210 + 0.6) * 16;
const HILL = Array.from({ length: 44 }, (_, i) => `${r(-100 + i * 42)} ${r(hill(-100 + i * 42))}`).join("L");

export default function SaiyanScene() {
  return (
    <>
      <div className="layer" data-depth="0.05">
        <svg {...BOX}>
          <defs><linearGradient id="saiyan-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2fa6e6" /><stop offset=".35" stopColor="#5cc6f3" /><stop offset=".75" stopColor="#b4e8fb" /></linearGradient></defs>
          <rect x="-100" y="-120" width="1800" height="1300" fill="url(#saiyan-sky)" />
          <g className="saiyan-an-drift"><Cloud x={250} y={690} s={1.15} line={false} /><Cloud x={720} y={640} s={0.7} flip line={false} /><Cloud x={180} y={120} s={0.62} line={false} /></g>
          <path d="M-100 716H1700V1000H-100z" fill="#2f9fd6" /><path d="M-100 716H1700V728H-100z" fill="#8fdcf5" /><path d="M-40 752h180M260 744h120M520 762h220M880 748h160M1180 758h240M60 782h260M640 790h180" stroke="#8fdcf5" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="layer" data-depth="0.15">
        <svg {...BOX}>
          {[[470, 728, 1], [690, 734, 0.7], [1040, 730, 0.85]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-92 8C-84 -40 -44 -62 0 -62C46 -62 86 -40 92 8z" fill="#7cc659" stroke="#28704a" strokeWidth="3" /><path d="M10 -61C52 -58 86 -38 92 8H36C44 -18 34 -42 10 -61z" fill="#4f9c48" /><path d="M-104 6C-60 -4 60 -4 104 6C70 16 -70 16 -104 6z" fill="#f7dfa0" /><path d="M-10 -58C-14 -86 -6 -104 2 -118" stroke="#8a5a2c" strokeWidth="7" fill="none" /><path d="M2 -118C-20 -134 -38 -126 -46 -108C-28 -116 -14 -114 2 -118C-10 -142 6 -152 24 -148C14 -138 8 -130 2 -118C22 -130 42 -118 44 -100C30 -110 16 -114 2 -118z" fill="#3a9147" stroke="#28704a" strokeWidth="3" /></g>)}
          <Rock x={60} y={760} w={150} h={250} haze /><Rock x={300} y={760} w={96} h={150} haze /><Rock x={1130} y={760} w={150} h={330} haze />
        </svg>
      </div>
      <div className="layer" data-depth="0.3">
        <svg {...BOX}>
          <g className="surge-dragon"><g className="saiyan-dragon">
            <Cloud x={1360} y={96} s={1.15} flip />
            <g className="saiyan-an-coil" style={{ animationDelay: "-5.2s" }}><Coil p={[[1500, 640], [1360, 800], [1120, 720], [1010, 560]]} w0={40} w1={7} belly={1} n={24} /><path d="M1010 566C980 552 950 556 930 530C962 534 974 526 984 514C976 494 978 480 990 462C1000 492 1022 510 1024 552z" fill="#c4421a" stroke={LINE} strokeWidth="5" strokeLinejoin="round" /></g>
            <g className="saiyan-an-coil" style={{ animationDelay: "-3.6s" }}><Coil p={[[1440, 110], [1680, 150], [1690, 500], [1470, 670]]} w0={56} w1={42} belly={1} /></g>
            <Cloud x={1520} y={660} s={0.86} />
            <g className="saiyan-an-coil" style={{ animationDelay: "-1.8s" }}><Arm /><Coil p={[[1010, 190], [1120, 330], [1260, 300], [1400, 90]]} w0={50} w1={57} belly={1} n={22} /></g>
            <Cloud x={1436} y={104} s={1.06} />
            <g transform="translate(960 158) scale(.96)"><g className="saiyan-an-head">
              <g className="saiyan-an-whisker" fill="none" stroke={LINE} strokeWidth="9" strokeLinecap="round"><path d="M-150 -18C-210 -30 -232 24 -290 10C-320 2 -330 -20 -322 -40M-140 6C-190 30 -190 78 -240 88C-262 92 -276 82 -280 68" /><path d="M-150 -18C-210 -30 -232 24 -290 10C-320 2 -330 -20 -322 -40M-140 6C-190 30 -190 78 -240 88C-262 92 -276 82 -280 68" stroke="#ffe08a" strokeWidth="4" /></g>
              <Head />
            </g></g>
          </g></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.5">
        <svg {...BOX}>
          <Rock x={1548} y={860} w={250} h={420} /><Rock x={1392} y={860} w={130} h={210} /><Rock x={-10} y={860} w={190} h={230} />
          <g className="saiyan-an-drift saiyan-slow"><Cloud x={1180} y={760} s={0.62} /><Cloud x={330} y={795} s={0.5} flip /></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.75">
        <svg {...BOX}>
          <defs>
            <radialGradient id="saiyan-orb" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#fff2a8" /><stop offset=".4" stopColor="#ffb52a" /><stop offset="1" stopColor="#ea6a08" /></radialGradient>
            <radialGradient id="saiyan-glow"><stop offset=".3" stopColor="#fff0a0" stopOpacity=".95" /><stop offset="1" stopColor="#ffd62e" stopOpacity="0" /></radialGradient>
          </defs>
          <path d={`M-100 1260L${HILL}V1260z`} fill="#6cc644" stroke={LINE} strokeWidth="5" /><path d={tufts(12, hill, 64, 24)} fill="#6cc644" stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M-100 872C200 838 460 902 780 880C1100 858 1340 900 1700 862V1260H-100z" fill="#4fae3a" /><path d="M-100 960C240 930 600 990 900 958C1240 930 1440 976 1700 950V1260H-100z" fill="#379236" /><path d="M-100 1070C300 1030 800 1090 1700 1040V1260H-100z" fill="#27762f" />
          <g className="saiyan-dome"><g transform="translate(640 838)" strokeLinejoin="round">
            <ellipse cx="6" cy="16" rx="128" ry="13" fill="#2f7a2e" /><path d="M-112 12C-124 -72 -66 -128 0 -128C66 -128 124 -72 112 12C70 24 -70 24 -112 12z" fill="#fff7e6" stroke={LINE} strokeWidth="5" /><path d="M30 -124C82 -108 120 -62 110 11C92 17 70 19 48 20C78 -30 72 -84 30 -124z" fill="#d9cdbb" />
            <path d="M-108 -46C-60 -34 60 -34 109 -46L112 -24C60 -12 -60 -12 -113 -24z" fill="#ff7a14" /><path d="M60 -38C78 -40 96 -42 109 -46L112 -24C98 -20 84 -18 68 -17z" fill="#b93a00" />
            <path d="M-26 20V-24C-26 -58 26 -58 26 -24V20z" fill="#5a86b8" stroke={LINE} strokeWidth="5" /><path d="M0 -49V20" stroke={LINE} strokeWidth="3" /><circle cx="-66" cy="-70" r="17" fill="#8fe0f7" stroke={LINE} strokeWidth="4" /><circle cx="62" cy="-70" r="17" fill="#8fe0f7" stroke={LINE} strokeWidth="4" /><path d="M-76 -74q6 -9 14 -7M52 -74q6 -9 14 -7" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M-86 -84C-66 -110 -36 -120 -10 -120" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M0 -128V-158M-14 -146H14" stroke={LINE} strokeWidth="4" /><circle cy="-162" r="6" fill="#ff7a14" stroke={LINE} strokeWidth="3" />
          </g></g>
          <g className="saiyan-orbs">
            <g className="saiyan-an-glow">{ORBS.map(([x, y, s]) => <circle key={x} cx={x} cy={y} r={r(52 * s)} fill="url(#saiyan-glow)" />)}</g>
            {ORBS.map(([x, y, s], i) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx="3" cy="25" rx="26" ry="6" fill="#1f5f2a" /><circle r="27" fill="url(#saiyan-orb)" stroke={LINE} strokeWidth="4" /><path d={STARS[i].map(([a, b]) => star(a, b, 6.2)).join("")} fill="#d3260f" /><path d="M-17 -8C-14 -16 -8 -20 -1 -21" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /></g>)}
          </g>
          <path d={tufts(31, (x) => 902 + Math.sin(x / 160) * 7, 74, 24)} fill="#4fae3a" stroke="#1f5f2a" strokeWidth="3" strokeLinejoin="round" /><path d={tufts(35, (x) => 1010 + Math.sin(x / 160) * 12, 60, 34)} fill="#379236" stroke="#1f5f2a" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      </div>
    </>
  );
}
