import "./scenes.css";

const r = (n: number) => Math.round(n * 10) / 10;
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const BOX = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice" } as const;

/** Cumulus cloud: the same puffs drawn three times, shade first, then body, then lit tops. */
function Cloud({ x, y, w, seed, tones = ["#a9c3dc", "#e4eff8", "#ffffff"] }: { x: number; y: number; w: number; seed: number; tones?: string[] }) {
  const rand = rng(seed);
  const n = 9, puffs: number[][] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), hump = Math.sin(t * Math.PI);
    puffs.push([(t - 0.5) * w * 0.86, -hump * w * (0.1 + rand() * 0.09), w * (0.065 + hump * 0.085 + rand() * 0.02)]);
  }
  const blob = (dx: number, dy: number, k: number) => puffs.map(([a, b, c]) => `M${r(a + dx - c * k)} ${r(b + dy)}a${r(c * k)} ${r(c * k)} 0 1 1 ${r(c * k * 2)} 0a${r(c * k)} ${r(c * k)} 0 1 1 ${r(-c * k * 2)} 0`).join("");
  const base = `M${r(-w * 0.52)} ${r(w * 0.06)}Q${r(-w * 0.5)} ${r(-w * 0.03)} ${r(-w * 0.36)} ${r(-w * 0.03)}H${r(w * 0.36)}Q${r(w * 0.5)} ${r(-w * 0.03)} ${r(w * 0.52)} ${r(w * 0.06)}Q0 ${r(w * 0.11)} ${r(-w * 0.52)} ${r(w * 0.06)}z`;
  return <g transform={`translate(${x} ${y})`}><path d={blob(0, w * 0.02, 1) + base} fill={tones[0]} /><path d={blob(-w * 0.012, -w * 0.012, 0.94)} fill={tones[1]} /><path d={blob(-w * 0.03, -w * 0.034, 0.74)} fill={tones[2]} /></g>;
}

/** Castle floors, bottom to top: [half width, y of the floor plate, height]. */
const FLOORS: [number, number, number][] = [
  [70, 742, 30], [120, 712, 32], [172, 680, 34], [226, 646, 36], [276, 610, 38], [312, 572, 40], [330, 532, 40], [318, 492, 38], [292, 454, 36],
  [262, 418, 35], [230, 383, 33], [198, 350, 32], [166, 318, 30], [134, 288, 28], [102, 260, 26], [72, 234, 24],
];
function Floor({ w, y, h, i }: { w: number; y: number; h: number; i: number }) {
  const e = r(w * 0.1), rand = rng(i * 91 + 7);
  let arches = "", ribs = "", lit = "", roofs = "", huts = "", hutShade = "";
  const n = Math.max(5, Math.round(w / 14));
  for (let k = 0; k < n; k++) {
    const a = -1.4 + (2.8 * (k + 0.5)) / n, x = Math.sin(a) * w * 0.97, yy = Math.cos(a) * e, cw = Math.cos(a) * 7;
    const win = `M${r(x - cw / 2)} ${r(yy - 5)}v${r(-h * 0.36)}q${r(cw / 2)} -6 ${r(cw)} 0v${r(h * 0.36)}z`;
    if (rand() > 0.88) lit += win; else arches += win;
    ribs += `M${r(x + cw)} ${r(yy)}V${r(yy - h)}`;
  }
  for (let k = 0; k < 7; k++) {
    const x = (rand() * 1.8 - 0.9) * w, room = Math.sqrt(1 - (x / w) ** 2) * e, yy = -h - 2 + room * 0.75, hw = 4 + rand() * 5, hh = 9 + rand() * 15;
    huts += `M${r(x - hw)} ${r(yy)}v${r(-hh)}h${r(hw * 2)}v${r(hh)}z`; hutShade += `M${r(x + hw * 0.2)} ${r(yy)}v${r(-hh)}h${r(hw * 0.8)}v${r(hh)}z`;
    roofs += `M${r(x - hw - 2)} ${r(yy - hh)}L${r(x)} ${r(yy - hh - 8 - rand() * 12)}L${r(x + hw + 2)} ${r(yy - hh)}z`;
  }
  return (
    <g transform={`translate(0 ${y})`}>
      <path d={`M${-w} ${-h}V0A${w} ${e} 0 0 0 ${w} 0V${-h}A${w} ${e} 0 0 1 ${-w} ${-h}z`} fill="url(#sword-iron)" />
      {i % 4 === 2
        ? <><path d={`M${-w + 2} ${-h}V-8A${w} ${e} 0 0 0 ${w - 2} -8V${-h}A${w} ${e} 0 0 1 ${-w + 2} ${-h}z`} fill="#263b52" /><path d={ribs} stroke="#c3d2df" strokeWidth="4.5" /><path d={lit} fill="#ffc261" fillOpacity=".8" /></>
        : <><path d={ribs} stroke="#33475c" strokeOpacity=".3" strokeWidth="2" /><path d={arches} fill="#2f455c" /><path d={lit} fill="#ffc261" /></>}
      <path d={`M${-w - 5} -3A${w + 5} ${e + 2} 0 0 0 ${w + 5} -3V5A${w + 5} ${e + 2} 0 0 1 ${-w - 5} 5z`} fill="#506983" />
      <ellipse cy={-h} rx={w + 4} ry={e + 1} fill="#7f98ae" /><ellipse cy={-h - 3} rx={w + 4} ry={e + 1} fill="#c3d3e0" /><ellipse cy={-h - 3} rx={r(w * 0.93)} ry={r(e * 0.86)} fill={i % 3 === 1 ? "#8fb98a" : "#9fb4c6"} />
      <path d={huts} fill="#e6eef4" /><path d={hutShade} fill="#93a9bd" /><path d={roofs} fill={i % 2 ? "#4a6f99" : "#a5614c"} />
    </g>
  );
}

function Island({ x, y, s, fall }: { x: number; y: number; s: number; fall?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-120 0C-104 34 -84 40 -70 74L-52 66L-30 128L-10 104L6 160L26 96L48 112L66 56L92 48L122 0z" fill="#8fa3b4" /><path d="M10 20L6 160L26 96L48 112L66 56L92 48L122 0H40z" fill="#677e94" /><path d="M-90 22L-66 34M-54 44L-34 62M-20 40L-8 84M60 24L48 60" stroke="#5a7088" strokeWidth="4" strokeOpacity=".5" />
      <path d="M-124 2C-130 -14 -90 -24 -40 -24C20 -34 110 -22 126 0C110 14 92 8 74 18C56 8 40 20 14 14C-10 22 -34 10 -60 18C-84 8 -110 14 -124 2z" fill="#6fa765" /><path d="M-120 -4C-110 -20 -60 -24 -40 -24C20 -34 100 -22 118 -6C60 -14 -40 -8 -120 -4z" fill="#a5d187" />
      <path d="M-58 -18v-30h34v30z" fill="#f3efe2" /><path d="M-36 -18v-30h12v30z" fill="#b9bfc4" /><path d="M-64 -46l23 -24 23 24z" fill="#b5593f" />
      <path d="M22 -20v-24" stroke="#5a4632" strokeWidth="6" /><circle cx="20" cy="-56" r="21" fill="#4c8653" /><circle cx="14" cy="-62" r="13" fill="#7fb770" />
      {fall && <><path d="M58 -6h24c6 40 4 130 10 210H48C56 120 60 40 58 -6z" fill="#eaf6ff" fillOpacity=".85" /><svg x="48" y="-6" width="44" height="210" viewBox="0 0 44 210"><g className="sword-an-fall"><path d="M16 -90v60M24 -60v80M30 -100v50M14 10v70M26 40v60M20 110v60M31 90v50M15 180v40" stroke="#8cc4ea" strokeWidth="3" strokeLinecap="round" /></g></svg><ellipse cx="70" cy="204" rx="46" ry="20" fill="#fff" fillOpacity=".8" /></>}
    </g>
  );
}

function ring(R: number, n: number, len: number) {
  let d = "";
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, q = R + (i % 5 ? len : len * 2); d += `M${r(Math.cos(a) * R)} ${r(Math.sin(a) * R)}L${r(Math.cos(a) * q)} ${r(Math.sin(a) * q)}`; }
  return d;
}

function Sword({ x, y, rot, blade, shade, edge, grip, gem, heavy }: { x: number; y: number; rot: number; blade: string; shade: string; edge: string; grip: string; gem: string; heavy?: boolean }) {
  const b = heavy ? 15 : 12;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M${-b} 0V-226H${b}V0z`} fill={blade} /><path d={`M2 0V-226H${b}V0z`} fill={shade} /><path d={`M${-b} 0V-226M${b} 0V-226`} stroke={edge} strokeWidth="3" /><path d="M0 -10V-206" stroke={edge} strokeOpacity=".7" strokeWidth="2.5" /><path d={`M${-b + 4} -196V-120`} stroke="#fff" strokeOpacity=".75" strokeWidth="3" />
      {heavy
        ? <><path d="M-46 -236L-36 -214L0 -222L36 -214L46 -236L22 -246H-22z" fill="#2c3a4a" /><path d="M-46 -236L-22 -246H22L46 -236L0 -232z" fill="#6d8299" /></>
        : <><path d="M-54 -248C-40 -226 -16 -218 0 -218C16 -218 40 -226 54 -248C32 -238 14 -240 0 -246C-14 -240 -32 -238 -54 -248z" fill="#d9b45a" /><path d="M0 -218C16 -218 40 -226 54 -248C32 -238 14 -240 0 -246z" fill="#9a7630" /></>}
      <path d="M-6 -240H6V-306H-6z" fill={grip} /><path d="M-6 -252l12 -7M-6 -266l12 -7M-6 -280l12 -7M-6 -294l12 -7" stroke="#fff" strokeOpacity=".35" strokeWidth="2.5" /><path d="M0 -330L12 -316L0 -302L-12 -316z" fill={gem} /><path d="M0 -330L-12 -316H0z" fill="#fff" fillOpacity=".5" /><circle cy="-232" r="6" fill={gem} />
    </g>
  );
}

function blades(seed: number, x0: number, x1: number, y: (x: number) => number, step: number, h: number) {
  const rand = rng(seed);
  let d = "";
  for (let x = x0; x < x1; x += step * (0.5 + rand())) { const t = h * (0.5 + rand() * 0.8), l = rand() * 16 - 6, b = y(x) + 6; d += `M${r(x - 4)} ${r(b)}Q${r(x + l * 0.2)} ${r(b - t * 0.6)} ${r(x + l)} ${r(b - t)}Q${r(x + 4 + l * 0.3)} ${r(b - t * 0.5)} ${r(x + 4)} ${r(b)}z`; }
  return d;
}
const ledge = (x: number) => 868 - Math.max(0, x - 560) * 0.085 - Math.sin(x / 120) * 5;
const LEDGE = Array.from({ length: 46 }, (_, i) => `${r(-100 + i * 42)} ${r(ledge(-100 + i * 42))}`).join("L");
const FLOWERS = Array.from({ length: 26 }, ((g) => () => { const x = r(g() * 1620); return [x, r(ledge(x) + 8 + g() * 74), r(2.6 + g() * 2.6)]; })(rng(88)));

export default function SwordScene() {
  return (
    <>
      <div className="layer" data-depth="0.05">
        <svg {...BOX}>
          <defs><linearGradient id="sword-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fbfe6" /><stop offset=".22" stopColor="#bcd8ee" /><stop offset=".6" stopColor="#dfebf4" /><stop offset="1" stopColor="#fbeedd" /></linearGradient><radialGradient id="sword-sun"><stop offset="0" stopColor="#fffdf2" /><stop offset="1" stopColor="#fff6da" stopOpacity="0" /></radialGradient></defs>
          <rect x="-100" y="-120" width="1800" height="1300" fill="url(#sword-sky)" /><circle cx="960" cy="120" r="420" fill="url(#sword-sun)" />
          <path d="M960 120L340 1000H560zM960 120L760 1000H900z" fill="#fff" fillOpacity=".16" />
          <g fill="none" stroke="#0a5f96" strokeOpacity=".13"><circle cx="250" cy="150" r="190" strokeWidth="2" /><circle cx="250" cy="150" r="160" strokeWidth="10" strokeDasharray="190 62" /><path d={ring(200, 72, 7)} transform="translate(250 150)" strokeWidth="2" /></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.12">
        <svg {...BOX}>
          <Cloud x={120} y={800} w={760} seed={4} tones={["#c3d6e6", "#dfeaf3", "#eef5fa"]} /><Cloud x={760} y={790} w={680} seed={11} tones={["#bdd2e4", "#dfeaf3", "#f2f8fc"]} />
          <Cloud x={500} y={110} w={330} seed={21} tones={["#c0d6e9", "#e3eef7", "#f8fcff"]} /><Cloud x={1540} y={300} w={420} seed={8} tones={["#a9c8e2", "#d5e6f3", "#f4faff"]} />
          <g className="sword-isles"><Island x={905} y={400} s={0.42} fall /><Island x={700} y={140} s={0.36} /><Island x={1010} y={150} s={0.26} /></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.25">
        <svg {...BOX}>
          <defs><linearGradient id="sword-iron" x1="0" x2="1"><stop offset="0" stopColor="#c9d8e4" /><stop offset=".28" stopColor="#a3b7c9" /><stop offset=".64" stopColor="#6f889f" /><stop offset="1" stopColor="#4a627a" /></linearGradient></defs>
          <g className="sword-castle">
            <g transform="translate(1285 0)">
              <g className="surge-ring"><g className="sword-an-ring"><g transform="translate(0 440)" fill="none" stroke="#0a5f96" strokeOpacity=".34"><circle r="432" strokeWidth="2" /><circle r="408" strokeWidth="9" strokeDasharray="420 220" strokeOpacity=".2" /><path d={ring(420, 120, 7)} strokeWidth="2" /></g></g></g>
              <g className="surge-castle"><g className="sword-an-bob">
                <path d="M-74 742L-50 800L-34 782L-16 862L0 818L14 872L30 790L48 806L74 742z" fill="#6b8298" /><path d="M6 742L14 872L30 790L48 806L74 742z" fill="#465c73" />
                {FLOORS.map(([w, y, h], i) => <Floor key={y} w={w} y={y} h={h} i={i} />)}
                <path d="M-44 210V160H44V210zM-26 160V112H26V160z" fill="#a9bccd" /><path d="M8 210V112H26V160H44V210z" fill="#5f7891" /><path d="M-50 162L-35 122L-20 162zM20 162L35 122L50 162zM-30 114L0 34L30 114z" fill="#3c6794" /><path d="M0 34L30 114H6zM35 122L50 162H38z" fill="#274766" /><path d="M0 34V4M0 6L26 13L0 22" stroke="#f08a00" strokeWidth="3" fill="#f08a00" /><path d="M-12 210v-24q12 -14 24 0v24zM-8 146v-16q8 -10 16 0v16z" fill="#ffd98a" />
                {[[-300, 534, 58], [304, 534, 62], [-206, 386, 44], [204, 386, 46]].map(([x, y, h]) => <g key={x} transform={`translate(${x} ${y})`}><path d={`M-11 0V${-h}H11V0z`} fill="#b7c8d7" /><path d={`M2 0V${-h}H11V0z`} fill="#6a8299" /><path d={`M-15 ${-h}L0 ${-h - 40}L15 ${-h}z`} fill="#3c6794" /><path d={`M0 ${-h - 40}L15 ${-h}H4z`} fill="#274766" /></g>)}
              </g></g>
            </g>
          </g>
        </svg>
      </div>
      <div className="layer" data-depth="0.45">
        <svg {...BOX}>
          <g className="sword-an-drift"><Cloud x={1180} y={850} w={600} seed={33} /><Cloud x={1600} y={720} w={430} seed={71} /></g>
          <g className="sword-an-drift sword-slow"><Cloud x={300} y={880} w={640} seed={52} /><Cloud x={800} y={890} w={480} seed={29} /></g>
          <path d="M-200 905H1800V1260H-200z" fill="#cfe0ed" />
          <g className="sword-an-gull" fill="none" stroke="#33506a" strokeWidth="3.4" strokeLinecap="round"><path transform="translate(0 -86)" d="M620 236q12 -13 22 0q11 -14 24 -2M682 208q9 -10 17 0q8 -11 18 -2M584 268q8 -9 15 0q7 -10 16 -2" /></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.75">
        <svg {...BOX}>
          <path d={`M-100 1260V${LEDGE.split(" ")[1].split("L")[0]}L${LEDGE}V1260z`} fill="#6fae5c" />
          <path d={blades(17, -90, 1690, ledge, 9, 26)} fill="#8cc870" />
          <path d="M-100 900C200 884 520 912 760 890C1020 868 1300 846 1700 850V1260H-100z" fill="#559450" /><path d="M-100 948C240 930 620 960 980 926C1280 900 1480 902 1700 896V1260H-100z" fill="#3f7a49" /><path d="M-100 1040C300 1012 900 1050 1700 990V1260H-100z" fill="#2f6340" />
          <g className="sword-pair">
            <ellipse cx="1290" cy="836" rx="150" ry="17" fill="#2f6340" fillOpacity=".55" />
            <Sword x={1236} y={840} rot={25} blade="#a8e4e6" shade="#5fb4c4" edge="#e9ffff" grip="#25606e" gem="#33c3b8" /><Sword x={1348} y={840} rot={-25} blade="#2b3442" shade="#161c27" edge="#8fa3bb" grip="#11161f" gem="#4b86d9" heavy />
            <path d={blades(5, 1150, 1440, () => 846, 8, 34)} fill="#79bb63" /><path d={blades(6, 1170, 1430, () => 856, 11, 26)} fill="#4a8a4b" />
          </g>
          <path d={FLOWERS.map(([x, y, s]) => `M${r(x - s)} ${y}a${s} ${s} 0 1 0 ${r(s * 2)} 0a${s} ${s} 0 1 0 ${r(-s * 2)} 0`).join("")} fill="#fff8e6" stroke="#f0a43a" strokeWidth="1.2" />
          <path d={blades(41, -90, 1690, () => 984, 12, 40)} fill="#4a8a4b" /><path d={blades(43, -90, 1690, () => 1090, 14, 46)} fill="#3a7446" />
        </svg>
      </div>
    </>
  );
}
