import type { CSSProperties, ReactNode } from "react";
import "./scenes.css";

const r = (n: number) => Math.round(n * 10) / 10;
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const BOX = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice" } as const;
const LINE = "#071c26";

const STARS = (() => {
  const rand = rng(51);
  return Array.from({ length: 90 }, () => [r(rand() * 1700 - 50), r(rand() * 520 - 40), r(0.8 + rand() * 2.2), rand()] as const);
})();

/** One row of scalloped waves with foam on the crests. It slides by exactly one wave, so the loop has no seam. */
function Sea({ y, amp, len, fill, foam, seconds, back, children }: { y: number; amp: number; len: number; fill: string; foam: string; seconds: number; back?: boolean; children?: ReactNode }) {
  let top = `M${-len * 2} ${y}`;
  for (let x = -len * 2; x < 1700 + len * 2; x += len) top += `q${len / 2} ${amp * 2} ${len} 0`;
  return (
    <g className={back ? "pirate-an-sea pirate-back" : "pirate-an-sea"} style={{ "--len": `${len}px`, animationDuration: `${seconds}s` } as CSSProperties}>
      <path d={`${top}V1300H${-len * 2}z`} fill={fill} />
      <path d={top} fill="none" stroke={foam} strokeWidth={r(amp * 0.22)} strokeLinejoin="round" />
      <path d={top} transform={`translate(${len * 0.3} ${amp * 1.5})`} fill="none" stroke={foam} strokeOpacity=".28" strokeWidth={r(amp * 0.12)} strokeDasharray={`${len * 0.5} ${len * 0.8}`} />
      {children}
    </g>
  );
}

const sail = (x: number, y: number, w: number, h: number) =>
  `M${x - w / 2} ${y}H${x + w / 2}C${r(x + w / 2 + 24)} ${r(y + h * 0.35)} ${r(x + w / 2 + 22)} ${r(y + h * 0.75)} ${x + w / 2 - 4} ${y + h}Q${x + 8} ${r(y + h * 0.84)} ${x - w / 2 + 2} ${y + h}C${r(x - w / 2 + 24)} ${r(y + h * 0.7)} ${r(x - w / 2 + 22)} ${r(y + h * 0.3)} ${x - w / 2} ${y}z`;
const shade = (x: number, y: number, w: number, h: number) =>
  `M${r(x + w * 0.2)} ${y}H${x + w / 2}C${r(x + w / 2 + 24)} ${r(y + h * 0.35)} ${r(x + w / 2 + 22)} ${r(y + h * 0.75)} ${x + w / 2 - 4} ${y + h}L${r(x + w * 0.18)} ${r(y + h * 0.89)}C${r(x + w * 0.36)} ${r(y + h * 0.6)} ${r(x + w * 0.34)} ${r(y + h * 0.3)} ${r(x + w * 0.2)} ${y}z`;

const SAILS = [[-150, -330, 150, 90], [-150, -232, 176, 118], [0, -450, 150, 96], [0, -346, 214, 212], [140, -372, 130, 88], [140, -276, 156, 134]] as const;

/** Three masts, a whale for a figurehead and a developer's flag. */
function Ship() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-150 -60V-352M0 -60V-474M140 -60V-392" stroke={LINE} strokeWidth="17" /><path d="M-150 -60V-352M0 -60V-474M140 -60V-392" stroke="#7a4a26" strokeWidth="10" />
      <path d="M-262 -140L-150 -340M-150 -340L0 -460M0 -460L140 -380M140 -380L286 -140M-60 -70L0 -440M60 -70L0 -440" stroke="#d8b87a" strokeOpacity=".7" strokeWidth="2.4" fill="none" />
      {SAILS.map(([x, y, w, h]) => <g key={`${x}${y}`}><path d={sail(x, y, w, h)} fill="#fbeecb" stroke={LINE} strokeWidth="5" /><path d={shade(x, y, w, h)} fill="#dcbf8a" /><path d={`M${x - w / 2 - 8} ${y}H${x + w / 2 + 8}`} stroke={LINE} strokeWidth="10" /><path d={`M${x - w / 2 - 6} ${y}H${x + w / 2 + 6}`} stroke="#a3683a" strokeWidth="5" /></g>)}
      <g transform="translate(6 -250)">
        <path d="M-46 -30L-78 2L-46 34M46 -30L78 2L46 34" fill="none" stroke="#b8261f" strokeWidth="13" />
        <path d="M-32 -6C-36 -44 36 -44 32 -6C32 6 26 12 20 14V30H-20V14C-26 12 -32 6 -32 -6z" fill="#fff" stroke={LINE} strokeWidth="5" />
        <circle cx="-12" cy="-6" r="8" fill={LINE} /><circle cx="12" cy="-6" r="8" fill={LINE} /><path d="M-4 9L0 3L4 9zM-8 18V28M0 18V29M8 18V28" stroke={LINE} strokeWidth="3" fill={LINE} />
        <path d="M-40 -32C-20 -42 20 -42 40 -32C24 -24 -24 -24 -40 -32zM-26 -36C-24 -66 24 -66 26 -36z" fill="#e8b23a" stroke={LINE} strokeWidth="4" /><path d="M-26 -40C-10 -46 10 -46 26 -40" stroke="#b8261f" strokeWidth="6" fill="none" />
      </g>
      <g className="pirate-an-flag"><path d="M2 -474C30 -492 52 -462 84 -478L78 -446C52 -432 30 -460 2 -440z" fill="#b8261f" stroke={LINE} strokeWidth="4" /></g>
      <path d="M-256 -58L-272 -146C-230 -138 -170 -138 -126 -146L-118 -58z" fill="#9a5a2e" stroke={LINE} strokeWidth="5" /><path d="M-280 -150C-230 -140 -170 -140 -118 -150" stroke="#e8b23a" strokeWidth="11" fill="none" />
      {[-236, -198, -160].map((x) => <path key={x} d={`M${x - 11} -88V-112Q${x} -126 ${x + 11} -112V-88z`} fill="#ffdf7a" stroke={LINE} strokeWidth="4" />)}
      <path d="M-262 -66C-170 -44 60 -44 150 -66C190 -78 226 -98 258 -128C268 -60 240 22 184 66H-190C-240 34 -262 -20 -262 -66z" fill="#8a4d26" stroke={LINE} strokeWidth="5" />
      <path d="M-256 -22C-160 2 60 2 156 -20C196 -30 232 -48 254 -70C246 -8 224 34 184 66H-190C-226 42 -248 10 -256 -22z" fill="#6a3719" />
      <path d="M-262 -66C-170 -44 60 -44 150 -66C190 -78 226 -98 258 -128" fill="none" stroke="#e8b23a" strokeWidth="11" /><path d="M-244 8C-150 30 80 30 214 14" fill="none" stroke="#4f2711" strokeWidth="4" />
      {[-150, -84, -18, 48, 114].map((x) => <g key={x}><rect x={x - 14} y="-30" width="28" height="24" rx="3" fill="#2c160a" stroke="#e8b23a" strokeWidth="3" /><circle cx={x} cy="-18" r="7" fill="#59636b" /></g>)}
      <path d="M236 -104C226 -150 262 -188 306 -178C344 -170 356 -136 340 -112C320 -92 270 -84 236 -104z" fill="#3b7fb0" stroke={LINE} strokeWidth="5" /><path d="M344 -118C320 -108 280 -106 246 -112C262 -90 326 -90 344 -118z" fill="#eaf6f4" /><circle cx="306" cy="-140" r="7" fill="#fff" stroke={LINE} strokeWidth="4" /><path d="M284 -178C280 -204 262 -208 256 -200M284 -178C288 -206 306 -208 312 -198" stroke="#bff3ec" strokeWidth="6" fill="none" />
      {[[-286, -168], [214, -118]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><circle className="pirate-an-lamp" r="44" fill="url(#pirate-lamp)" /><path d="M-9 -14H9L12 12H-12z" fill="#ffe58a" stroke={LINE} strokeWidth="4" /><path d="M-7 -14L0 -26L7 -14z" fill="#7a4a26" stroke={LINE} strokeWidth="3" /></g>)}
    </g>
  );
}

const NECK = "M1010 1100C820 820 800 420 900 220C960 100 1080 70 1180 110";
/** Out of sight until the photo transforms. */
function SeaKing() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M1560 1100C1640 900 1600 700 1500 640C1440 610 1420 660 1450 700" stroke={LINE} strokeWidth="92" /><path d="M1560 1100C1640 900 1600 700 1500 640C1440 610 1420 660 1450 700" stroke="#2c8f86" strokeWidth="80" />
      <path d="M842 760L752 700L836 660L742 580L838 540L756 440L858 416L800 300L900 300" fill="#d2553a" stroke={LINE} strokeWidth="7" />
      <path d={NECK} stroke={LINE} strokeWidth="164" /><path d={NECK} stroke="#2c8f86" strokeWidth="150" /><path d={NECK} transform="translate(34 14)" stroke="#d9f0c0" strokeWidth="62" /><path d={NECK} transform="translate(34 14)" stroke="#94c49a" strokeWidth="62" strokeDasharray="5 34" strokeLinecap="butt" /><path d={NECK} transform="translate(-44 -14)" stroke="#6fd0b8" strokeWidth="12" strokeDasharray="60 44" />
      <g transform="translate(1180 110)">
        <path d="M-60 -70C-90 -150 -40 -190 -10 -200C-20 -160 0 -120 30 -84z" fill="#d2553a" stroke={LINE} strokeWidth="7" />
        <path d="M-40 60C40 130 150 140 246 96L232 62L-20 20z" fill="#1f6d68" stroke={LINE} strokeWidth="7" /><path d="M10 46C80 90 160 92 226 70L200 40z" fill="#5a1420" />
        <path d="M-86 30C-110 -60 -20 -110 60 -96C130 -100 170 -60 232 -52C290 -44 300 20 256 44C170 66 60 62 -86 30z" fill="#2c8f86" stroke={LINE} strokeWidth="7" />
        <path d="M40 54l14 34 18 -32zM100 58l14 32 16 -32zM160 56l12 30 16 -34zM214 50l10 28 14 -34z" fill="#fff" stroke={LINE} strokeWidth="4" />
        <path d="M46 -50C76 -78 120 -66 128 -36C100 -22 66 -24 46 -50z" fill="#ffd34a" stroke={LINE} strokeWidth="6" /><path d="M92 -62C100 -50 98 -36 90 -30C82 -40 82 -54 92 -62z" fill={LINE} /><path d="M30 -70C70 -96 124 -88 146 -48" stroke="#1f6d68" strokeWidth="16" />
        <path d="M236 -20q12 -6 18 4M-20 -60C10 -84 30 -88 56 -88" stroke={LINE} strokeWidth="6" /><path d="M210 40C260 90 240 140 290 170" stroke={LINE} strokeWidth="10" /><path d="M210 40C260 90 240 140 290 170" stroke="#ffe08a" strokeWidth="5" />
      </g>
    </g>
  );
}

function Cloud({ x, y, s }: { x: number; y: number; s: number }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M-190 26C-214 0 -176 -26 -146 -16C-140 -60 -78 -66 -58 -34C-36 -84 44 -84 58 -34C88 -58 136 -40 130 -6C168 -18 204 4 184 26C120 40 -120 40 -190 26z" fill="#2b6b7a" />;
}

function Island() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-270 90C-220 20 -90 -8 20 -4C140 0 240 40 290 90z" fill="#e8cf94" stroke={LINE} strokeWidth="5" /><path d="M40 -4C150 4 240 40 290 90H120C130 50 100 14 40 -4z" fill="#c29d5c" />
      <path d="M96 14C84 -60 100 -130 150 -190" fill="none" stroke={LINE} strokeWidth="29" /><path d="M96 14C84 -60 100 -130 150 -190" fill="none" stroke="#8a5a30" strokeWidth="20" /><path d="M96 14C84 -60 100 -130 150 -190" fill="none" stroke="#c08a4c" strokeWidth="6" strokeDasharray="4 16" />
      <g className="pirate-an-palm">{[-168, -128, -72, -22, 24, 66].map((a, i) => <path key={a} transform={`translate(150 -192) rotate(${a})`} d="M0 0C40 -40 110 -36 150 10C110 0 60 6 0 0z" fill={i % 2 ? "#2c7f58" : "#3fa06a"} stroke={LINE} strokeWidth="5" />)}<circle cx="142" cy="-178" r="11" fill="#6a3719" stroke={LINE} strokeWidth="4" /><circle cx="162" cy="-174" r="11" fill="#6a3719" stroke={LINE} strokeWidth="4" /></g>
      <g transform="translate(-60 8)">
        <circle className="pirate-an-lamp" cy="-46" r="120" fill="url(#pirate-lamp)" />
        <path d="M-66 -50L-78 -100C-60 -128 40 -132 62 -106L66 -50z" fill="#6a3719" stroke={LINE} strokeWidth="5" /><path d="M-56 -54C-50 -84 40 -84 56 -54z" fill="#ffd34a" stroke={LINE} strokeWidth="4" />
        {[-40, -16, 8, 32].map((x, i) => <ellipse key={x} cx={x} cy={i % 2 ? -66 : -60} rx="11" ry="8" fill="#ffec9a" stroke="#a86f12" strokeWidth="3" />)}
        <path d="M-66 -52H66V14H-66z" fill="#8a4d26" stroke={LINE} strokeWidth="5" /><path d="M-66 -52H-46V14H-66zM46 -52H66V14H46z" fill="#e8b23a" stroke={LINE} strokeWidth="4" /><rect x="-13" y="-54" width="26" height="28" rx="4" fill="#e8b23a" stroke={LINE} strokeWidth="4" /><path d="M0 -44V-34" stroke={LINE} strokeWidth="5" />
        <path d="M88 20q10 -10 22 0M-104 22q8 -8 18 0" stroke="#ffd34a" strokeWidth="7" fill="none" />
      </g>
    </g>
  );
}

export default function PirateScene() {
  return (
    <>
      <div className="layer" data-depth="0.05">
        <svg {...BOX}>
          <defs>
            <linearGradient id="pirate-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#071f2c" /><stop offset=".45" stopColor="#0f4254" /><stop offset=".7" stopColor="#1f7180" /><stop offset="1" stopColor="#1f7180" /></linearGradient>
            <radialGradient id="pirate-halo"><stop offset=".4" stopColor="#fff0b8" stopOpacity=".5" /><stop offset="1" stopColor="#7fd6d0" stopOpacity="0" /></radialGradient>
            <radialGradient id="pirate-moon" cx=".4" cy=".35" r=".75"><stop offset="0" stopColor="#fffbe6" /><stop offset=".7" stopColor="#ffeeb4" /><stop offset="1" stopColor="#f0cf82" /></radialGradient>
          </defs>
          <rect x="-100" y="-120" width="1800" height="1300" fill="url(#pirate-sky)" />
          {STARS.map(([x, y, s, k]) => <circle key={`${x}${y}`} cx={x} cy={y} r={s} fill={k > 0.8 ? "#ffd34a" : "#dff6f2"} fillOpacity={r(0.35 + k * 0.6)} />)}
          <g className="pirate-moon"><circle cx="1210" cy="290" r="520" fill="url(#pirate-halo)" /><circle cx="1210" cy="290" r="262" fill="url(#pirate-moon)" /><path d="M1080 200a44 36 0 1 0 1 0zM1270 380a62 50 0 1 0 1 0zM1330 170a28 22 0 1 0 1 0zM1120 400a24 18 0 1 0 1 0z" fill="#ecd08c" fillOpacity=".7" /></g>
          <g className="pirate-an-drift"><Cloud x={560} y={170} s={0.9} /><Cloud x={1450} y={440} s={1.15} /><Cloud x={150} y={360} s={0.7} /><Cloud x={980} y={520} s={0.8} /></g>
          <path d="M-100 640L40 560L110 590L190 500L280 600L420 640zM1380 640L1450 580L1500 600L1570 540L1700 640z" fill="#17596a" />
        </svg>
      </div>
      <div className="layer" data-depth="0.2">
        <svg {...BOX}>
          <Sea y={640} amp={9} len={90} fill="#1b6b78" foam="#4fb4b4" seconds={9} />
          <path d="M1090 652h240M1130 678h170M1060 706h290M1150 732h130" stroke="#ffe9ac" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" />
          <Sea y={690} amp={13} len={130} fill="#165c6b" foam="#4fb4b4" seconds={11} back />
          <g className="surge-king"><g className="pirate-king"><SeaKing /></g></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.4">
        <svg {...BOX}>
          <defs><radialGradient id="pirate-lamp"><stop offset="0" stopColor="#ffe58a" stopOpacity=".85" /><stop offset="1" stopColor="#ffb52e" stopOpacity="0" /></radialGradient></defs>
          <Sea y={745} amp={17} len={170} fill="#124e5d" foam="#6fcac4" seconds={12} />
          <g className="pirate-ship"><g transform="translate(860 772)"><g className="surge-ship"><g className="pirate-an-bob"><Ship /></g></g></g></g>
          <Sea y={792} amp={20} len={200} fill="#0f4454" foam="#8adbd2" seconds={10} back />
        </svg>
      </div>
      <div className="layer" data-depth="0.75">
        <svg {...BOX}>
          <g className="pirate-isle"><g transform="translate(1390 830)"><Island /></g></g>
          <Sea y={868} amp={26} len={260} fill="#0b3645" foam="#bff3ec" seconds={13} />
          <Sea y={960} amp={30} len={300} fill="#082a37" foam="#6fcac4" seconds={11} back />
          <Sea y={1060} amp={34} len={340} fill="#061f2a" foam="#3f8f92" seconds={14} />
        </svg>
      </div>
    </>
  );
}
