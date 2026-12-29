import "./scenes.css";

const r = (n: number) => Math.round(n * 10) / 10;
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const BOX = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice" } as const;

/** Digits as single wires bent in a 40x76 box, the way a nixie cathode is made. */
const DIGITS: Record<string, string> = {
  "0": "M20 0C36 0 40 18 40 38S36 76 20 76 0 58 0 38 4 0 20 0z",
  "1": "M10 13L23 0V76",
  "4": "M30 76V0L0 53H40",
  "5": "M36 0H8L4 33C17 23 40 28 40 51C40 80 8 82 1 64",
  "6": "M34 3C14 2 0 26 1 52C2 84 40 84 40 53C40 30 8 28 2 50",
  "8": "M20 0C42 0 42 35 20 35S-2 0 20 0zM20 35C47 35 47 76 20 76S-7 76 -7 56 -1 35 20 35z",
  "9": "M6 73C26 74 40 50 39 24C38 -8 0 -8 0 23C0 46 32 48 38 26",
  ".": "M20 72v3",
};
const READING = "1.048596";

function Tube({ x, digit, flicker }: { x: number; digit: string; flicker?: number }) {
  const d = DIGITS[digit];
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx="40" cy="116" rx="86" ry="104" fill="url(#gate-glow)" />
      <path d="M4 206V52C4 22 20 12 34 9C36 0 44 0 46 9C60 12 76 22 76 52V206z" fill="url(#gate-glass)" />
      <path d="M12 78h56M12 94h56M12 110h56M12 126h56M12 142h56M12 158h56M24 64v108M40 64v108M56 64v108" stroke="#c98a55" strokeOpacity=".16" />
      <g transform="translate(20 78)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={DIGITS["8"] + DIGITS["4"]} stroke="#b06a3a" strokeOpacity=".22" strokeWidth="1.6" />
        <g className={flicker ? "gate-an-flicker" : undefined} style={flicker ? { animationDelay: `${-flicker}s` } : undefined}>
          <path d={d} stroke="#ff6a1a" strokeOpacity=".2" strokeWidth="19" /><path d={d} stroke="#ff7a22" strokeOpacity=".5" strokeWidth="9.5" />
          <path d={d} stroke="#ffb35c" strokeWidth="5" /><path d={d} stroke="#fff0c9" strokeWidth="2" />
        </g>
      </g>
      <path d="M22 176h36v30H22z" fill="#2e1c11" /><path d="M26 176v30M34 176v30M46 176v30M54 176v30M20 180h40" stroke="#8a5a34" strokeWidth="1.6" />
      <path d="M11 200V54C11 36 18 26 28 20" fill="none" stroke="#ffe9c9" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" /><path d="M70 196V60" stroke="#ffb978" strokeOpacity=".35" strokeWidth="2" />
      <path d="M-1 200H81V216H-1z" fill="#8a5b31" /><path d="M-1 200H81v5H-1z" fill="#d79c58" /><path d="M3 216h74v8H3z" fill="#3c2414" />
    </g>
  );
}

function gear(teeth: number, R: number, holes: number) {
  let d = "";
  const at = (a: number, q: number) => `${r(Math.cos(a) * q)} ${r(Math.sin(a) * q)}`;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2, s = (Math.PI * 2) / teeth;
    d += `${i ? "L" : "M"}${at(a, R * 0.87)}L${at(a + s * 0.14, R)}L${at(a + s * 0.42, R)}L${at(a + s * 0.56, R * 0.87)}`;
  }
  d += "z";
  for (let i = 0; i < holes; i++) {
    const s = (Math.PI * 2) / holes, a = i * s + 0.13, b = (i + 1) * s - 0.13, i1 = R * 0.3, o = R * 0.7;
    d += `M${at(a + 0.12, i1)}L${at(a, o)}A${r(o)} ${r(o)} 0 0 1 ${at(b, o)}L${at(b - 0.12, i1)}A${r(i1)} ${r(i1)} 0 0 0 ${at(a + 0.12, i1)}z`;
  }
  return d;
}
function Gear({ x, y, R, teeth, holes, back, tone }: { x: number; y: number; R: number; teeth: number; holes: number; back?: boolean; tone: [string, string, string] }) {
  const d = gear(teeth, R, holes);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={back ? "surge-gear surge-gear-back" : "surge-gear"}><g className={back ? "gate-an-gear gate-back" : "gate-an-gear"} style={{ animationDuration: `${teeth * 3.4}s` }}>
        <path d={d} transform="translate(0 7)" fill={tone[2]} fillRule="evenodd" /><path d={d} fill={tone[0]} stroke={tone[1]} strokeWidth="2.4" fillRule="evenodd" />
        <circle r={r(R * 0.78)} fill="none" stroke={tone[1]} strokeOpacity=".5" strokeWidth="2" />
        <circle r={r(R * 0.21)} fill={tone[1]} /><circle r={r(R * 0.11)} fill={tone[2]} />
      </g></g>
    </g>
  );
}

function city(seed: number, base: number, min: number, max: number, from: number, to: number) {
  const rand = rng(seed);
  let mass = "", side = "", lit = "", sign = "";
  for (let x = from; x < to; ) {
    const w = 46 + rand() * 66, h = min + rand() * (max - min), top = r(base - h), s = r(w * 0.24);
    mass += `M${r(x)} 1000V${top}h${r(w)}V1000z`;
    side += `M${r(x + w - s)} 1000V${top}h${s}V1000z`;
    if (rand() > 0.45) mass += `M${r(x + w * 0.2)} ${top}v-16h${r(w * 0.32)}v16zM${r(x + w * 0.7)} ${top}v-34h3v34z`;
    for (let yy = top + 12; yy < base - 10; yy += 15) for (let xx = x + 7; xx < x + w - s - 8; xx += 12) if (rand() > 0.66) lit += `M${r(xx)} ${r(yy)}h6v7h-6z`;
    if (rand() > 0.6) sign += `M${r(x - 5)} ${r(top + 22)}h11v${r(34 + rand() * 30)}h-11z`;
    x += w + 1;
  }
  return { mass, side, lit, sign };
}
const FAR = city(18, 800, 90, 230, -110, 1720);
const NEAR = city(63, 840, 50, 150, -110, 1720);

function Crt({ x, y, w, h, seed, sweep, wave }: { x: number; y: number; w: number; h: number; seed: number; sweep?: boolean; wave?: boolean }) {
  const rand = rng(seed);
  const sw = w - 58, sh = h - 46;
  let code = "", lines = "";
  for (let i = 0; i < sh; i += 5) lines += `M0 ${i}h${sw}`;
  for (let yy = 16; yy < sh - 10; yy += 15) { const ind = Math.floor(rand() * 3) * 12; let xx = 12 + ind; while (xx < sw * (0.4 + rand() * 0.5)) { const l = 8 + rand() * 30; code += `M${r(xx)} ${yy}h${r(l)}`; xx += l + 7; } }
  const id = `gate-scr${seed}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M14 0H${w - 14}q14 0 14 14V${h}q0 12 -12 12H12q-12 0 -12 -12V14q0 -14 14 -14z`} fill="#6b5037" />
      <path d={`M14 0H${w - 14}q14 0 14 14v3q-2 -10 -14 -10H14q-12 0 -14 10v-3q0 -14 14 -14z`} fill="#b08a5e" /><path d={`M${w - 40} 8h32q8 0 8 10V${h}q0 12 -12 12h-28z`} fill="#4b3625" />
      <path d={`M${w - 30} 34h20M${w - 30} 42h20M${w - 30} 50h20M${w - 30} 58h20`} stroke="#2a1b10" strokeWidth="3" /><circle cx={w - 20} cy={h - 44} r="8" fill="#2a1b10" stroke="#a37d52" strokeWidth="2" /><circle cx={w - 20} cy={h - 18} r="4" fill="#8fd6b8" />
      <svg x="12" y="16" width={sw} height={sh} viewBox={`0 0 ${sw} ${sh}`}>
        <defs><radialGradient id={id} r=".75"><stop offset="0" stopColor="#1f6a4c" /><stop offset=".6" stopColor="#104232" /><stop offset="1" stopColor="#06180f" /></radialGradient></defs>
        <rect width={sw} height={sh} rx="16" fill={`url(#${id})`} />
        {wave ? <><path d={`M${sw / 4} 0v${sh}M${sw / 2} 0v${sh}M${sw * 0.75} 0v${sh}M0 ${sh / 2}h${sw}`} stroke="#8fd6b8" strokeOpacity=".25" /><path d={`M0 ${sh / 2}` + Array.from({ length: 5 }, () => `q${r(sw / 20)} ${-sh * 0.7} ${r(sw / 10)} 0t${r(sw / 10)} 0`).join("")} fill="none" stroke="#b8ffe0" strokeWidth="3" /></> : <path d={code} stroke="#9ff0cc" strokeWidth="4.5" />}
        <path d={lines} stroke="#03100a" strokeOpacity=".45" strokeWidth="2" />
        {sweep && <rect className="gate-an-sweep" y="-60" width={sw} height="60" fill="url(#gate-sweep)" />}
        <path d={`M14 10Q${sw * 0.4} 2 ${sw * 0.6} 8Q${sw * 0.3} 20 12 ${sh * 0.5}z`} fill="#d8fff0" fillOpacity=".12" />
      </svg>
      <path d={`M12 ${h + 12}h30v7h-30zM${w - 44} ${h + 12}h30v7h-30z`} fill="#20140c" />
    </g>
  );
}

const ARCS = ["M1010 700L1002 684 1012 676 1000 660 1008 652M1052 700L1064 686 1054 676 1070 664M1088 702L1098 690 1092 680", "M1016 700L1026 682 1014 672 1026 654M1060 700L1052 684 1062 670 1050 656M1112 704L1124 692 1118 678 1130 668"];

export default function GateScene() {
  return (
    <>
      <div className="layer" data-depth="0.05">
        <svg {...BOX}>
          <defs><linearGradient id="gate-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a110c" /><stop offset=".45" stopColor="#2a1910" /><stop offset=".72" stopColor="#4a2915" /><stop offset="1" stopColor="#9a5322" /></linearGradient></defs>
          <rect x="-100" y="-120" width="1800" height="960" fill="url(#gate-sky)" /><rect x="-100" y="838" width="1800" height="400" fill="#1d140e" />
          <path d="M-100 640C100 616 260 650 420 628C600 604 760 640 900 622V660C700 676 500 652 340 668C160 684 40 660 -100 676zM300 730C500 712 700 740 940 716V744C760 760 520 744 300 752z" fill="#6b3a1b" fillOpacity=".45" />
        </svg>
      </div>
      <div className="layer" data-depth="0.12">
        <svg {...BOX}>
          <path d={FAR.mass} fill="#2b1b11" /><path d={FAR.side} fill="#20140c" /><path d={FAR.lit} fill="#c9823f" fillOpacity=".34" />
          <g className="gate-tower">
            <path d="M884 1000V430H1040V1000z" fill="#3a2517" /><path d="M1000 1000V430H1040V1000z" fill="#251810" /><path d="M876 430H1048V416H876z" fill="#50341f" /><path d="M900 416v-30h40v30zM962 416v-54h4v54z" fill="#2b1b11" />
            <path d={Array.from({ length: 13 }, (_, i) => `M894 ${452 + i * 26}h${i > 1 && i < 7 ? 18 : 96}`).join("")} stroke="#e09a4e" strokeOpacity=".42" strokeWidth="9" strokeDasharray="14 7" />
            <path d="M918 500L944 470 968 486 1000 474 1012 520 996 560 1014 600 978 628 940 618 914 632 922 580 904 548z" fill="#120b07" /><path d="M918 500L944 470 968 486 1000 474" fill="none" stroke="#8a5a34" strokeWidth="4" />
            <g transform="translate(972 546) rotate(-30)">
              <path d="M-104 -30V-52M-104 30V52" stroke="#b98c58" strokeWidth="7" />
              {[-1, 1].map((k) => <g key={k} transform={`scale(1 ${k})`}><path d="M-142 -150H-66V-50H-142z" fill="#3f5a55" stroke="#d2a76e" strokeWidth="4" /><path d="M-117 -150V-50M-91 -150V-50M-142 -125H-66M-142 -100H-66M-142 -75H-66" stroke="#9cc4b2" strokeOpacity=".5" strokeWidth="2" /><path d="M-138 -146h30l-30 60z" fill="#fff" fillOpacity=".12" /></g>)}
              <path d="M-176 -32H16V32H-176z" fill="#c39c70" /><path d="M-176 6H16V32H-176z" fill="#7d5a3a" /><path d="M-134 -32V32M-74 -32V32M-20 -32V32" stroke="#4b3220" strokeWidth="4" /><path d="M-172 -24H10" stroke="#f3d6a8" strokeWidth="4" />
              <path d="M-176 -20L-190 -46C-212 -16 -212 16 -190 46L-176 20z" fill="#e0bd8c" /><path d="M-190 46C-206 24 -209 10 -208 0H-176V20z" fill="#94704a" /><path d="M-204 0h-30M-234 -8v16" stroke="#e0bd8c" strokeWidth="4" />
            </g>
            <path d="M930 590l30 -14 26 18 -10 34 -40 -6zM906 556l16 -10 6 22 -18 6z" fill="#4a301d" /><path d="M896 660l10 8-6 12zM936 668l12 4-8 14zM880 640l6 10-10 4z" fill="#6b4830" />
          </g>
          <path d={NEAR.mass} fill="#1a100a" /><path d={NEAR.side} fill="#120b07" /><path d={NEAR.lit} fill="#ffab58" fillOpacity=".55" /><path d={NEAR.sign} fill="#d9682a" fillOpacity=".55" />
        </svg>
      </div>
      <div className="layer" data-depth="0.25">
        <svg {...BOX}>
          <defs><linearGradient id="gate-wall" x1="0" x2="1"><stop offset="0" stopColor="#271a11" /><stop offset="1" stopColor="#1a100a" /></linearGradient></defs>
          <path d="M-100 -120H1700V34H-100z" fill="#160e09" /><path d="M-100 34H1100v8H-100z" fill="#4a2f1c" />
          <path d="M-100 -120H14V1000H-100zM560 34H576V1000H560z" fill="#160e09" /><path d="M14 34V860M576 34V860" stroke="#5a3a22" strokeWidth="2.5" />
          <g className="gate-shift">
            <path d="M1096 -120H1900V1260H1096z" fill="url(#gate-wall)" /><path d="M1096 34V880" stroke="#6b4526" strokeWidth="4" />
            <path d="M1130 34V880M1210 34V880M1290 34V880M1370 34V880M1450 34V880M1530 34V880M1610 34V880" stroke="#120b07" strokeOpacity=".6" strokeWidth="3" />
            <Gear x={1548} y={410} R={168} teeth={26} holes={6} tone={["#5b3a21", "#a06c3a", "#170e08"]} />
            <Gear x={1330} y={330} R={92} teeth={14} holes={5} back tone={["#7a4e2a", "#c78a48", "#170e08"]} />
          </g>
          <Gear x={26} y={852} R={150} teeth={22} holes={6} back tone={["#3d2717", "#6e4928", "#120b07"]} />
        </svg>
      </div>
      <div className="layer" data-depth="0.35">
        <svg {...BOX}>
          <defs>
            <radialGradient id="gate-glow"><stop offset="0" stopColor="#ff8a32" stopOpacity=".5" /><stop offset=".5" stopColor="#ff7a22" stopOpacity=".16" /><stop offset="1" stopColor="#ff7a22" stopOpacity="0" /></radialGradient>
            <linearGradient id="gate-glass" x1="0" x2="1"><stop offset="0" stopColor="#8a5230" stopOpacity=".75" /><stop offset=".22" stopColor="#3a1d0e" stopOpacity=".9" /><stop offset=".75" stopColor="#2a140a" stopOpacity=".92" /><stop offset="1" stopColor="#7a4526" stopOpacity=".8" /></linearGradient>
          </defs>
          <g className="gate-meter" transform="translate(0 26)">
            <path d="M760 -140C770 40 800 180 850 252M1540 -140C1550 60 1590 160 1530 250M1100 -140C1090 -40 1130 0 1120 40" fill="none" stroke="#0d0704" strokeWidth="9" /><path d="M757 -140C767 40 797 180 847 252" fill="none" stroke="#b5432a" strokeWidth="2.5" />
            <path d="M812 238H1566V292H812z" fill="#5a3820" /><path d="M812 238H1566v9H812z" fill="#9c6a3a" /><path d="M812 280H1566v12H812z" fill="#2a180d" /><path d="M830 258h716M826 270h724" stroke="#3b2313" strokeWidth="2" />
            {[826, 1552].map((x) => <circle key={x} cx={x} cy="264" r="6" fill="#d79c58" stroke="#2a180d" strokeWidth="2" />)}
            {READING.split("").map((c, i) => <Tube key={i} x={832 + i * 92} digit={c} flicker={i === 3 ? 1.2 : i === 6 ? 4.4 : 0} />)}
          </g>
        </svg>
      </div>
      <div className="layer" data-depth="0.6">
        <svg {...BOX}>
          <defs>
            <linearGradient id="gate-sweep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8ffe0" stopOpacity="0" /><stop offset="1" stopColor="#b8ffe0" stopOpacity=".35" /></linearGradient>
            <radialGradient id="gate-cook"><stop offset="0" stopColor="#ffd27a" /><stop offset=".55" stopColor="#d97a2a" /><stop offset="1" stopColor="#4a2410" /></radialGradient>
            <radialGradient id="gate-spark"><stop offset="0" stopColor="#bfe9ff" stopOpacity=".55" /><stop offset="1" stopColor="#7cc4ff" stopOpacity="0" /></radialGradient>
          </defs>
          <g className="gate-shift">
            <Crt x={1268} y={468} w={214} h={168} seed={12} wave /><Crt x={1498} y={424} w={250} h={196} seed={33} />
            <Crt x={1240} y={656} w={266} h={196} seed={7} sweep /><Crt x={1520} y={640} w={270} h={212} seed={21} />
            <g transform="translate(130 740)"><path d="M0 0H190V122H0z" fill="#4a3524" /><path d="M0 0H190v7H0z" fill="#7a5a3a" /><rect x="12" y="18" width="104" height="84" rx="8" fill="#0c2a1e" /><path d="M18 60q8 -50 16 0t16 0 16 0 16 0 16 0 12 0" fill="none" stroke="#8fd6b8" strokeWidth="2.6" /><path d="M138 34h1M166 34h1M138 64h1M166 64h1M138 92h1M166 92h1" stroke="#b08a5e" strokeWidth="15" strokeLinecap="round" /></g>
            <g transform="translate(394 756)"><path d="M14 0h18v22c0 14 12 18 12 34v44c0 8 -42 8 -42 0V56c0 -16 12 -20 12 -34z" fill="#5a2413" /><path d="M2 60h42v26H2z" fill="#c9ab8b" /><path d="M12 -8h22v10H12z" fill="#b5432a" /><path d="M9 56v40" stroke="#ffb978" strokeOpacity=".5" strokeWidth="3" /></g>
            <g transform="translate(610 816)"><path d="M-20 28C10 44 90 44 124 24L118 38C90 52 10 52 -14 40z" fill="#8a7259" /><path d="M6 -14C0 20 40 36 84 14L88 6C54 20 22 6 14 -16z" fill="#d9a63a" /><path d="M20 -22C14 12 60 24 100 0L102 -8C66 6 36 -4 28 -24z" fill="#f2c85a" /><path d="M36 -28C34 0 76 10 112 -16L112 -24C80 -10 52 -14 44 -30z" fill="#7be0a8" /><path d="M42 -26C48 -8 78 -4 106 -20" fill="none" stroke="#e0ffee" strokeWidth="2.5" /><path d="M4 -16L42 -32L46 -26L10 -8z" fill="#5a4020" /></g>
            <path d="M882 720H1190V856H882z" fill="#97805f" /><path d="M882 706H1174L1190 720H882z" fill="#c4aa82" /><path d="M1112 720H1190V856H1112z" fill="#6e5a41" />
            <rect x="896" y="734" width="206" height="108" rx="8" fill="#2a180d" /><rect x="908" y="746" width="182" height="84" rx="5" fill="url(#gate-cook)" />
            <path d="M940 822h116l-10 8h-96zM964 818c0 -28 68 -28 68 0z" fill="#5a2a10" /><path d={Array.from({ length: 14 }, (_, i) => `M${914 + i * 13} 748v80`).join("")} stroke="#3a1c0c" strokeOpacity=".35" strokeWidth="2" /><path d="M914 752l44 0-34 60h-10z" fill="#fff" fillOpacity=".16" /><path d="M1101 744v88" stroke="#d8c09a" strokeWidth="6" strokeLinecap="round" />
            <rect x="1122" y="734" width="58" height="22" rx="3" fill="#0c2a1e" /><path d="M1130 740v10M1139 740h8v5h-8v5h8M1156 740h8v10h-8zM1172 740v10" fill="none" stroke="#8fd6b8" strokeWidth="2" /><path d="M1130 772h1M1150 772h1M1170 772h1M1130 790h1M1150 790h1M1170 790h1M1130 808h1M1150 808h1M1170 808h1" stroke="#d8c09a" strokeWidth="10" strokeLinecap="round" /><path d="M1124 824h54v18h-54z" fill="#4b3a28" />
            <path d="M892 856h36v7h-36zM1140 856h36v7h-36z" fill="#1a100a" />
            <g transform="translate(1004 706) rotate(-9)"><path d="M-6 -3L78 -3 80 -14 -4 -14z" fill="#8e1f22" /><path d="M-4 -14H80v3H-4z" fill="#e0635a" /><path d="M-6 -14L-34 -74 -26 -78 6 -16z" fill="#b5302c" /><path d="M-25 -69L-3 -22 -6 -18 -29 -67z" fill="#c8fff0" /><path d="M10 -17h8M24 -17h8M38 -17h8M52 -17h8" stroke="#ffd9b0" strokeWidth="4" /></g>
            <path d="M1086 690C1130 650 1230 690 1206 746C1196 780 1212 800 1190 812" fill="none" stroke="#120b07" strokeWidth="7" /><path d="M1086 690C1130 650 1230 690 1206 746C1196 780 1212 800 1190 812" fill="none" stroke="#d9682a" strokeWidth="3.5" /><path d="M1092 696C1150 676 1212 716 1196 782" fill="none" stroke="#8fd6b8" strokeWidth="3" />
            {ARCS.map((d, i) => <g key={i} className="gate-an-arc" style={{ animationDelay: `${-i * 1.3}s` }}><ellipse cx="1050" cy="684" rx="120" ry="70" fill="url(#gate-spark)" /><path d={d} fill="none" stroke="#7cc4ff" strokeOpacity=".6" strokeWidth="7" strokeLinejoin="round" /><path d={d} fill="none" stroke="#f2fbff" strokeWidth="2.4" strokeLinejoin="round" /></g>)}
            <path d="M-300 862H2000V892H-300z" fill="#7a5130" /><path d="M-300 862H2000v5H-300z" fill="#c08a52" /><path d="M-300 892H2000v14H-300z" fill="#2a180d" /><path d="M-300 906H2000V1260H-300z" fill="#1a100a" />
            {[-40, 330, 700, 1070, 1440].map((x) => <g key={x}><path d={`M${x} 926h340v120h-340zM${x} 1062h340v150h-340z`} fill="#2e1d12" stroke="#5a3a22" strokeWidth="3" /><path d={`M${x + 130} 978h80M${x + 130} 1120h80`} stroke="#b08050" strokeWidth="9" strokeLinecap="round" /></g>)}
          </g>
        </svg>
      </div>
      <div className="layer" data-depth="0.9">
        <svg {...BOX}>
          <path d="M-100 -60C140 60 360 40 560 -140M200 -140C320 30 620 60 780 -140M1180 -140C1300 -20 1500 0 1700 -90" fill="none" stroke="#0d0704" strokeWidth="11" /><path d="M-100 -64C140 56 360 36 556 -140" fill="none" stroke="#4a2f1c" strokeWidth="2.5" />
        </svg>
      </div>
    </>
  );
}
