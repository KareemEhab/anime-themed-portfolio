import "./scenes.css";

const BOX = { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMax slice" } as const;
const INK = "#1d3a36";

const Cloud = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-150 30C-190 10-160-30-120-20-110-66-40-70-20-36 6-72 76-60 80-20 130-34 170 6 140 30Z" fill="#fff" />
);
const tree = (x: number, y: number, s: number) => (
  <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-5 0V-40H5V0Z" fill="#7a5233" /><path d="M0-120C40-104 44-50 0-36-44-50-40-104 0-120Z" fill="#6f9a4c" /><path d="M0-120C-40-104-44-50 0-36-18-60-18-96 0-120Z" fill="#54793a" stroke="none" /></g>
);

/** Fourfold: a wind isle, a water stair, stone arches and a warm volcano around one valley. */
export default function ElementScene() {
  return (
    <>
      <div className="layer" data-depth="0.05">
        <svg {...BOX}>
          <defs><linearGradient id="element-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fcfd0" /><stop offset=".6" stopColor="#d7ebe0" /><stop offset="1" stopColor="#f7e6bd" /></linearGradient></defs>
          <rect x="-100" y="-120" width="1800" height="1300" fill="url(#element-sky)" />
          <circle cx="800" cy="250" r="120" fill="#fff6d6" />
          <g className="element-an-drift"><Cloud x={240} y={210} s={1} /><Cloud x={1040} y={130} s={0.8} /><Cloud x={620} y={400} s={0.6} /></g>
          <path d="M-100 640 120 500 300 590 520 440 760 620 980 520 1180 600 1700 560V1200H-100Z" fill="#a9cfc4" />
        </svg>
      </div>
      <div className="layer" data-depth="0.2">
        <svg {...BOX} strokeLinejoin="round">
          <g className="element-volcano"><g stroke={INK} strokeWidth="5">
            <path d="M1040 800 1270 380 1310 400 1350 376 1380 398 1640 800Z" fill="#7a4a44" /><path d="M1040 800 1270 380 1300 398 1230 800Z" fill="#5b3532" stroke="none" />
            <path d="M1270 380 1310 400 1350 376 1380 398 1366 440 1344 424 1338 520 1318 440 1296 470 1290 414Z" fill="#f28a3a" />
            <path d="M1316 520 1300 640 1330 720" fill="none" stroke="#f28a3a" strokeWidth="12" strokeLinecap="round" />
          </g>
          <g className="element-an-smoke" fill="#f2ddc8"><circle cx="1320" cy="330" r="40" /><circle cx="1360" cy="280" r="54" /><circle cx="1420" cy="230" r="40" /></g></g>
          <g className="element-isle"><g className="element-an-float" stroke={INK} strokeWidth="5">
            <path d="M120 330C200 304 380 304 460 330 430 400 360 410 330 480 300 520 270 500 254 440 220 400 150 400 120 330Z" fill="#8c8a78" /><path d="M120 330C200 300 380 300 460 330 400 356 180 356 120 330Z" fill="#8bb45c" />
            <path d="M270 322V214" strokeWidth="10" strokeLinecap="round" />
            <g transform="translate(270 214)"><g className="element-an-mill" fill="#f2e6b8">{[45, 135, 225, 315].map((turn) => <path key={turn} transform={`rotate(${turn})`} d="M0 0H74V-24L12-10Z" />)}<circle r="8" fill="#e2683a" /></g></g>{tree(390, 326, 0.7)}{tree(180, 330, 0.55)}
          </g></g>
        </svg>
      </div>
      <div className="layer" data-depth="0.4">
        <svg {...BOX} strokeLinejoin="round">
          <path d="M-100 700C100 640 300 660 460 720 640 780 900 700 1100 740 1300 780 1500 700 1700 730V1200H-100Z" fill="#8bb45c" stroke={INK} strokeWidth="5" />
          <g className="element-falls" stroke={INK} strokeWidth="5">
            <path d="M560 860 580 560 640 540 660 600 760 600 780 640 860 640 880 860Z" fill="#8c8a78" />
            <path d="M600 556H640V612H740V652H830V860H640V700H600Z" fill="#5fb6d0" /><path className="element-an-fall" d="M614 560V690M662 620V860M700 620V860M770 660V860M806 660V860" stroke="#e4fbff" strokeWidth="7" strokeDasharray="34 22" />
          </g>
          <g stroke={INK} strokeWidth="5"><path d="M940 860V660C960 570 1130 560 1160 660V860H1100V690C1080 640 1020 640 1000 690V860Z" fill="#a39f8a" /><path d="M940 700H1000M1100 730H1160M1030 602V640" fill="none" /></g>
          {[[430, 760, 1], [1230, 790, 1.1], [1420, 760, 0.8]].map(([x, y, s]) => <g key={x} stroke={INK} strokeWidth="4">{tree(x, y, s)}</g>)}
        </svg>
      </div>
      <div className="layer" data-depth="0.75">
        <svg {...BOX} strokeLinejoin="round">
          <path d="M-100 830C200 790 420 850 640 850 900 850 1200 800 1700 840V1300H-100Z" fill="#5f8a45" stroke={INK} strokeWidth="6" />
          <path d="M540 850C620 880 560 920 700 960 820 990 760 1040 860 1100H1140C1080 1000 940 1000 900 940 880 900 800 900 800 850Z" fill="#5fb6d0" stroke={INK} strokeWidth="5" />
          <path d="M60 836 74 800 86 834M200 826 212 790 226 824M1300 826 1312 790 1326 822M1480 834 1492 796 1506 832" fill="#8bb45c" stroke={INK} strokeWidth="4" />
        </svg>
      </div>
    </>
  );
}
