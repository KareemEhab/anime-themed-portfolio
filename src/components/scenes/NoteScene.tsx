import "./scenes.css";

const r = (n: number) => Math.round(n * 10) / 10;
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const BOX = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice" } as const;

/** Bookcases. Returns one path per tone so a full wall of books stays a handful of nodes. */
function shelves() {
  const rand = rng(1204);
  const tones = ["", "", "", ""];
  let boards = "", bands = "";
  for (let row = 0; row < 9; row++) {
    const base = 118 + row * 128;
    for (let bay = 0; bay < 4; bay++) {
      const x0 = -90 + bay * 242;
      boards += `M${x0 - 8} ${base}h242v13h-242z`;
      for (let x = x0 + 8; x < x0 + 206; ) {
        const w = 9 + rand() * 17, h = 66 + rand() * 38, t = Math.floor(rand() * 4), roll = rand();
        if (roll > 0.08) {
          const lean = roll > 0.92 ? 12 : 0;
          tones[t] += `M${r(x)} ${base}l${lean} ${r(-h)}h${r(w)}l${-lean} ${r(h)}z`;
          if (roll > 0.45 && !lean) bands += `M${r(x)} ${r(base - h * 0.8)}h${r(w)}M${r(x)} ${r(base - h * 0.2)}h${r(w)}`;
        } else x += 14;
        x += w + 1.5;
      }
    }
  }
  return { tones, boards, bands };
}
const BOOKS = shelves();

/** A line of pretend handwriting: loops and strokes grouped in words. */
function scrawl(seed: number, x: number, y: number, len: number, h: number) {
  const rand = rng(seed);
  let d = "";
  for (let at = x; at < x + len; at += 9) {
    d += `M${r(at)} ${y}`;
    const letters = 3 + Math.floor(rand() * 6);
    for (let i = 0; i < letters && at < x + len; i++) {
      const up = rand() > 0.72 ? h * 2.6 : h * (0.35 + rand() * 0.8), w = 3 + rand() * 6;
      d += `q${r(w * 0.7)} ${r(-up)} ${r(w * 0.4)} ${r(-up * 0.1)}t${r(w * 0.6)} ${r(rand() * 2 - 1)}`;
      at += w;
    }
  }
  return d;
}

const FEATHER = "M0 -50C17 -34 21 4 9 30L12 34L4 42L1 66L-1 66L-3 44L-10 38L-6 34C-20 6 -16 -32 0 -50z";
function Feather({ x, y, s, rot, a }: { x: number; y: number; s: number; rot: number; a?: number }) {
  const body = (
    <g transform={`rotate(${rot}) scale(${s})`}>
      <path d={FEATHER} fill="#08060a" />
      <path d="M0 -44C1 -10 -2 20 0 60M0 -20L13 -30M0 -4L15 -14M0 12L13 4M0 -12L-13 -22M0 4L-14 -6M0 20L-9 12" stroke="#5e5670" strokeWidth="1.3" fill="none" />
      <path d="M0 -50C17 -34 21 4 9 30" stroke="#8a80a0" strokeWidth="1.4" fill="none" />
    </g>
  );
  return <g transform={`translate(${x} ${y})`}>{a === undefined ? body : <g className="note-an-feather" style={{ animationDelay: `${-a}s`, animationDuration: `${13 + s * 4}s` }}>{body}</g>}</g>;
}

function chain(x: number, len: number) {
  let front = "", side = "";
  for (let y = 0, i = 0; y < len; y += 17, i++) {
    if (i % 2) side += `M${x} ${y - 3}v23`;
    else front += `M${x - 6} ${y + 2}a6 6 0 0 1 12 0v13a6 6 0 0 1 -12 0z`;
  }
  return { front, side };
}
function Chain({ x, len, hook }: { x: number; len: number; hook?: boolean }) {
  const c = chain(0, len), end = Math.floor(len / 17) * 17 + 17;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={c.front} fill="none" stroke="#5a5268" strokeWidth="4.5" /><path d={c.front} fill="none" stroke="#9a91ab" strokeWidth="1.2" transform="translate(-1.6 0)" />
      <path d={c.side} stroke="#3b3547" strokeWidth="5.5" strokeLinecap="round" />
      {hook && <path d={`M0 ${end}v16c0 0 -18 4 -18 22c0 22 34 24 36 2`} fill="none" stroke="#6a6179" strokeWidth="6" strokeLinecap="round" />}
    </g>
  );
}

/** Ragged wing: long feathers hanging from a bent arm. */
function wing() {
  let d = "", rim = "";
  const rand = rng(9);
  for (let i = 0; i < 13; i++) {
    const t = i / 12, u = 1 - t;
    const x = u * u * 20 + 2 * u * t * 120 + t * t * 300, y = u * u * 110 + 2 * u * t * -250 + t * t * -70;
    const len = 190 + Math.sin(t * 3) * 120 + rand() * 60, a = 1.75 - t * 1.05, w = 19;
    const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len, nx = Math.sin(a) * w, ny = -Math.cos(a) * w;
    d += `M${r(x - nx)} ${r(y - ny)}Q${r((x + ex) / 2 - nx * 1.5)} ${r((y + ey) / 2 - ny * 1.5)} ${r(ex)} ${r(ey)}Q${r((x + ex) / 2 + nx * 1.3)} ${r((y + ey) / 2 + ny * 1.3)} ${r(x + nx)} ${r(y + ny)}z`;
    rim += `M${r(x + nx)} ${r(y + ny)}Q${r((x + ex) / 2 + nx * 1.3)} ${r((y + ey) / 2 + ny * 1.3)} ${r(ex)} ${r(ey)}`;
  }
  return { d, rim };
}
const WING = wing();
const Wing = () => (
  <>
    <path d={WING.d} fill="#0b080f" /><path d={WING.rim} fill="none" stroke="#5d5478" strokeWidth="1.6" />
    <path d="M10 124C60 -40 150 -130 306 -74L322 -108L296 -92C160 -150 40 -60 0 96z" fill="#15101b" /><path d="M0 96C40 -60 160 -150 296 -92L322 -108" fill="none" stroke="#8d83a6" strokeWidth="2.4" />
  </>
);

function Reaper() {
  return (
    <g transform="translate(1476 168)">
      <g className="note-an-shift">
        <g className="note-an-wing"><Wing /></g>
        <g transform="scale(-1 1)"><g className="note-an-wing"><Wing /></g></g>
        <path d="M-52 96C-78 190 -70 320 -92 470L-128 760L-88 720L-64 800L-30 730L0 820L34 730L66 800L88 716L130 760L94 470C74 320 80 190 54 96z" fill="#0a070d" />
        <path d="M-52 96C-78 190 -70 320 -92 470L-128 760M-30 180C-36 300 -40 460 -52 640M20 200C24 340 20 480 34 660" fill="none" stroke="#4d4562" strokeWidth="2" />
        <path d="M-64 104C-120 170 -140 260 -128 330C-124 372 -146 400 -150 440L-166 492L-146 470L-150 520L-130 476L-124 524L-114 474L-98 506L-110 440C-98 380 -92 330 -92 280C-84 220 -64 180 -40 150z" fill="#120d18" stroke="#6d6488" strokeWidth="2" />
        <path d="M-10 52L-60 40L-48 62L-116 58L-78 84L-150 104L-88 112L-128 156L-66 136L-70 184L-30 146L-8 196L14 146L46 186L52 136L112 156L80 110L150 104L82 82L118 56L50 62L60 40z" fill="#17111e" stroke="#7a7096" strokeWidth="1.8" />
        <path d="M-34 14L-70 -4L-46 -14L-78 -54L-40 -42L-50 -98L-18 -58L0 -120L18 -58L48 -100L42 -42L80 -56L48 -12L72 0L36 16z" fill="#0c0910" stroke="#6d6488" strokeWidth="1.8" />
        <path d="M-32 -22C-36 12 -24 34 -10 50L0 84L10 50C24 34 36 12 32 -22C20 -44 -20 -44 -32 -22z" fill="#a79fb2" />
        <path d="M4 -38C24 -36 34 -26 32 -18C36 12 24 34 10 50L0 84C4 40 14 0 4 -38z" fill="#6a6179" />
        <path d="M-26 -8C-18 -14 -8 -6 -5 8C-14 16 -26 8 -26 -8zM26 -8C18 -14 8 -6 5 8C14 16 26 8 26 -8zM-4 34l3 14M5 34l-3 14M-14 -38l8 14 -5 10" fill="#0a070d" stroke="#0a070d" strokeWidth="2" />
        <g transform="translate(0 1)"><g className="note-an-blink"><circle cx="-15" r="9" fill="#e0263f" fillOpacity=".3" /><circle cx="15" r="9" fill="#e0263f" fillOpacity=".3" /><circle cx="-15" r="4.2" fill="#ff3b50" /><circle cx="15" r="4.2" fill="#ff3b50" /><circle cx="-16" cy="-1" r="1.5" fill="#ffd9d4" /><circle cx="14" cy="-1" r="1.5" fill="#ffd9d4" /></g></g>
      </g>
    </g>
  );
}

const STARS = Array.from({ length: 34 }, ((g) => () => [r(960 + g() * 660), r(-20 + g() * 460), r(0.8 + g() * 1.5)])(rng(5)));

export default function NoteScene() {
  const ink = [0, 1, 2, 3, 4].map((i) => scrawl(31 + i * 7, 596 - i * 9, 822 + i * 13, 128 + (i % 3) * 22, 5)).join("");
  const ink2 = [0, 1, 2].map((i) => scrawl(90 + i * 5, 838 + i * 3, 822 + i * 13, 150 - i * 34, 5)).join("");
  return (
    <>
      <div className="layer" data-depth="0.05">
        <svg {...BOX}>
          <defs>
            <linearGradient id="note-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#231d36" /><stop offset=".6" stopColor="#3d3452" /><stop offset="1" stopColor="#2a2236" /></linearGradient>
            <radialGradient id="note-halo"><stop offset="0" stopColor="#d9cfe6" stopOpacity=".6" /><stop offset=".5" stopColor="#9d90bd" stopOpacity=".24" /><stop offset="1" stopColor="#6a5d8c" stopOpacity="0" /></radialGradient>
            <linearGradient id="note-moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf6e9" /><stop offset="1" stopColor="#cfc4d2" /></linearGradient>
            <clipPath id="note-disc"><circle cx="1290" cy="236" r="212" /></clipPath>
          </defs>
          <rect x="-100" y="-120" width="1800" height="1300" fill="#141017" />
          <g className="note-window">
            <rect x="930" y="-120" width="780" height="850" fill="url(#note-sky)" />
            <path d={STARS.map(([x, y, s]) => `M${x} ${y}m${-s} 0a${s} ${s} 0 1 0 ${r(s * 2)} 0a${s} ${s} 0 1 0 ${r(-s * 2)} 0`).join("")} fill="#d9d2e6" fillOpacity=".7" />
            <circle cx="1290" cy="236" r="430" fill="url(#note-halo)" /><circle cx="1290" cy="236" r="212" fill="url(#note-moon)" />
            <g clipPath="url(#note-disc)" fill="#b9aebf" fillOpacity=".5">
              <circle cx="1210" cy="150" r="34" /><circle cx="1262" cy="196" r="17" /><circle cx="1180" cy="262" r="52" /><circle cx="1334" cy="346" r="60" /><circle cx="1240" cy="370" r="22" /><circle cx="1390" cy="180" r="26" />
              <path d="M1290 24A212 212 0 0 1 1290 448A260 260 0 0 0 1420 236A260 260 0 0 0 1290 24z" fill="#8d809f" fillOpacity=".45" />
            </g>
            <g className="note-an-cloud"><path d="M880 330C980 306 1060 336 1150 318C1250 296 1330 330 1420 316C1500 306 1580 330 1720 318C1600 352 1480 344 1390 352C1270 362 1160 346 1060 356C980 360 930 344 880 330zM1010 120C1090 104 1150 124 1220 114C1290 106 1340 122 1390 120C1320 140 1240 134 1170 142C1100 146 1050 134 1010 120z" fill="#2b2440" fillOpacity=".86" /></g>
            <path d="M930 640L980 600 1010 616 1010 560 1030 540 1050 560V600L1110 584 1150 610V570H1190V606L1260 580 1330 612V590H1370V540L1390 500 1410 540V596L1500 572 1560 604 1710 580V740H930z" fill="#1a1425" />
          </g>
        </svg>
      </div>
      <div className="layer" data-depth="0.15">
        <svg {...BOX}>
          <g className="note-window">
            <path fillRule="evenodd" d="M880 -200H1760V1200H880zM944 724H1170V190C1168 110 1110 44 1057 0C1002 44 946 110 944 190zM1196 724H1424V190C1422 110 1364 44 1310 0C1254 44 1198 110 1196 190zM1450 724H1680V190C1676 110 1618 44 1564 0C1510 44 1452 110 1450 190zM1184 78C1206 50 1230 24 1250 -8C1230 -40 1206 -60 1184 -80C1160 -60 1138 -40 1118 -8C1138 24 1160 50 1184 78zM1437 78C1460 50 1484 24 1504 -8C1484 -40 1460 -60 1437 -80C1414 -60 1390 -40 1370 -8C1390 24 1414 50 1437 78z" fill="#0f0b13" />
            <path d="M944 724V190C946 110 1002 44 1057 0M1196 724V190C1198 110 1254 44 1310 0M1450 724V190C1452 110 1510 44 1564 0" fill="none" stroke="#6f6588" strokeWidth="3" />
            <path d="M1057 6V724M1310 6V724M1564 6V724M944 330H1680M944 520H1680" stroke="#0f0b13" strokeWidth="8" /><path d="M944 325H1680M944 515H1680" stroke="#5d5474" strokeWidth="1.6" />
            <path d="M910 724H1720V752H910z" fill="#241d2c" /><path d="M910 724H1720" stroke="#776d8f" strokeWidth="3" />
          </g>
          <g className="note-books">
            <rect x="-110" y="-120" width="1010" height="1400" fill="#110d14" />
            {["#1d1722", "#231a27", "#2a1b24", "#1b1a26"].map((c, i) => <path key={c} d={BOOKS.tones[i]} fill={c} />)}
            <path d={BOOKS.bands} stroke="#4a3b3c" strokeOpacity=".55" strokeWidth="2" /><path d={BOOKS.boards} fill="#0c090f" />
            <path d="M-110 -120h20v1400h-20zM138 -120h16v1400h-16zM380 -120h16v1400h-16zM622 -120h16v1400h-16zM864 -120h40v1400h-40z" fill="#0d0a11" />
            <path d="M918 -120V1200" stroke="#443b55" strokeWidth="2.5" />
          </g>
          <path d="M930 730L1170 730 700 1000H300zM1200 730H1420L1180 1000H800z" fill="#8d80b0" fillOpacity=".07" />
        </svg>
      </div>
      <div className="layer" data-depth="0.3"><svg {...BOX}><g className="note-window"><g className="surge-reaper"><Reaper /></g></g></svg></div>
      <div className="layer" data-depth="0.5">
        <svg {...BOX}>
          <g className="note-chains"><g transform="translate(0 -110)">
            <Chain x={86} len={250} /><Chain x={556} len={230} hook /><Chain x={980} len={270} /><Chain x={1590} len={420} />
            <g className="note-an-sway"><Chain x={640} len={280} /><Chain x={900} len={380} hook /></g>
            <Chain x={762} len={300} /><Chain x={330} len={262} />
          </g></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.7">
        <svg {...BOX}>
          <defs>
            <linearGradient id="note-pl"><stop offset=".55" stopColor="#efe8d6" /><stop offset=".9" stopColor="#cfc2aa" /><stop offset="1" stopColor="#9b8c78" /></linearGradient>
            <linearGradient id="note-pr"><stop offset="0" stopColor="#b9ab95" /><stop offset=".12" stopColor="#e9e0cc" /><stop offset=".45" stopColor="#fbf6e8" /></linearGradient>
            <linearGradient id="note-desk" x1="0" x2="1"><stop offset="0" stopColor="#2c1719" /><stop offset=".4" stopColor="#5b2f27" /><stop offset=".62" stopColor="#47241f" /><stop offset="1" stopColor="#1d1015" /></linearGradient>
            <radialGradient id="note-warm"><stop offset="0" stopColor="#ffc56e" stopOpacity=".5" /><stop offset=".4" stopColor="#e07a35" stopOpacity=".18" /><stop offset="1" stopColor="#a0402a" stopOpacity="0" /></radialGradient>
            <radialGradient id="note-red"><stop offset="0" stopColor="#ff3448" stopOpacity=".75" /><stop offset=".5" stopColor="#c01f38" stopOpacity=".3" /><stop offset="1" stopColor="#c01f38" stopOpacity="0" /></radialGradient>
          </defs>
          <path d="M-100 790H1700V1260H-100z" fill="#150c10" /><path d="M-100 782H1700L1760 926H-160z" fill="url(#note-desk)" />
          <path d="M-100 800C300 794 700 806 1700 798M-120 838C400 828 900 846 1740 836M-140 884C500 872 1000 892 1740 880" stroke="#1c0d0e" strokeOpacity=".5" strokeWidth="2" fill="none" />
          <path d="M-160 926H1760V946H-160z" fill="#6e3a2e" /><path d="M-160 946H1760V964H-160z" fill="#0d0709" />
          {[-60, 480, 1020].map((x) => <g key={x}><rect x={x} y="984" width="500" height="150" fill="#24131500" stroke="#3d2121" strokeWidth="5" /><circle cx={x + 250} cy="1058" r="13" fill="#8a6a48" /><circle cx={x + 246} cy="1054" r="4" fill="#d9b884" /></g>)}
          <path d="M150 792L390 790L396 762L156 764zM168 764H372V738H168zM180 738L362 734L360 712L182 716z" fill="#3b2028" /><path d="M168 764H372V738H168z" fill="#273041" /><path d="M156 772h238M170 746h200M184 724h176" stroke="#c9a878" strokeOpacity=".4" strokeWidth="3" />
          <ellipse cx="470" cy="740" rx="330" ry="210" fill="url(#note-warm)" />
          <g transform="translate(470 0)">
            <ellipse cx="4" cy="828" rx="62" ry="13" fill="#170b0c" /><path d="M-52 814C-40 836 40 836 52 814L44 808H-44z" fill="#a37b3f" /><path d="M-52 814q52 12 104 0" stroke="#f0cd84" strokeWidth="3" fill="none" />
            <path d="M-17 814V738q5 9 8 0q3 -5 8 2q4 12 8 0q4 -6 10 0V814z" fill="#efe3c6" /><path d="M4 814V742q4 -8 13 -2V814z" fill="#b99f7d" /><path d="M0 738v-10" stroke="#241510" strokeWidth="2.5" />
            <g transform="translate(0 730)"><g className="note-an-flame"><path d="M0 2C-14 -4 -9 -22 1 -42C6 -24 14 -8 0 2z" fill="#ff9d3b" /><path d="M0 1C-7 -4 -4 -14 1 -25C4 -14 7 -4 0 1z" fill="#fff3c4" /></g></g>
          </g>
          <path d="M520 902L578 800H1026L1096 902z" fill="#09070a" fillOpacity=".55" transform="translate(8 12)" />
          <path d="M516 896L574 794H1032L1092 896z" fill="#0b090d" /><path d="M516 896L574 794H1032L1092 896" fill="none" stroke="#7d7488" strokeWidth="2" />
          <path d="M530 886C620 868 730 866 803 884L803 804C740 790 650 790 584 800z" fill="url(#note-pl)" /><path d="M803 884C880 866 990 868 1078 886L1022 800C960 790 870 790 803 804z" fill="url(#note-pr)" />
          <path d={ink + ink2} fill="none" stroke="#231a24" strokeWidth="1.1" strokeLinecap="round" /><path d={scrawl(4, 846, 864, 90, 6)} fill="none" stroke="#a4142a" strokeWidth="2" strokeLinecap="round" />
          <path d="M940 862L1042 806L1050 814L950 870L934 874z" fill="#17131b" /><path d="M944 862L1044 808" stroke="#8c83a0" strokeWidth="2" /><path d="M950 870L934 874L942 862z" fill="#d6b36a" />
          <g transform="translate(1180 822)">
            <circle r="150" fill="url(#note-red)" className="note-an-glow" /><ellipse cx="6" cy="50" rx="58" ry="11" fill="#12080a" />
            <path d="M0 -34C-20 -50 -56 -42 -56 -4C-56 30 -30 54 -12 52C-4 50 4 50 12 52C30 54 56 32 56 -4C56 -42 20 -50 0 -34z" fill="#c01f38" />
            <path d="M56 -4C56 32 30 54 12 52C4 50 -4 50 -12 52C-24 52 -40 42 -49 24C-10 44 36 24 46 -34C52 -26 56 -16 56 -4z" fill="#7a1024" />
            <path d="M58 -30C44 -34 34 -26 34 -16C24 -14 22 0 31 6C28 18 40 26 53 18C60 2 62 -16 58 -30z" fill="#f3e3b8" /><path d="M36 -16C28 -12 26 0 33 5C31 16 40 22 52 17C44 6 40 -6 36 -16z" fill="#cda86c" />
            <path d="M-42 -20C-40 -32 -30 -38 -20 -36C-30 -30 -36 -20 -38 -6C-43 -8 -44 -14 -42 -20z" fill="#ffb3b0" /><path d="M0 -34C0 -48 4 -58 12 -64" stroke="#3b2016" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M4 -50C14 -66 34 -66 44 -58C34 -46 18 -44 4 -50z" fill="#45603a" />
          </g>
          <Feather x={1330} y={862} s={0.8} rot={72} /><Feather x={690} y={914} s={0.6} rot={-100} />
        </svg>
      </div>
      <div className="layer" data-depth="0.95">
        <svg {...BOX}>
          <Feather x={260} y={150} s={0.8} rot={38} a={3} /><Feather x={690} y={740} s={1} rot={-52} a={8} /><Feather x={1060} y={150} s={1.25} rot={24} a={1} /><Feather x={1545} y={560} s={1.5} rot={-30} a={11} />
        </svg>
      </div>
    </>
  );
}
