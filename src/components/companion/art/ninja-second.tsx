import { locks } from "../rig";
import ninja from "./ninja";
import { dress, later } from "./second";

/** Aoi, a scroll ninja. She presses a hand to the ground and a giant red panda answers. */
const ink = "#231a1a";

const art = dress({
  ink,
  tone: ["#f3c69c", "#cf946a"],
  shirt: ["#2c3350", "#1c2138"],
  vest: ["#6f8f58", "#4f6b3e"],
  trousers: ["#2c3350", "#1c2138"],
  boots: ["#26304a", "#181f33"],
  overlay: ninja.overlay,
  decoy: ninja.decoy,
  eyes: { iris: "#3f77c9", glow: "#bfe0ff", pupil: "#1a1c2c", shape: "open", brow: "#7a2430", browTilt: 1 },
  back: <><path d="M24 52H76V63H24Z" fill="#f7eed6" transform="rotate(-24 50 58)" /><path d="M22 50.500H29V64.500H22ZM71 50.500H78V64.500H71Z" fill="#b8322a" transform="rotate(-24 50 58)" /></>,
  torso: (
    <>
      <path d="M40 56.500C47 55 55 55 61 56.500L63.4 81C55 83 46 83 38.4 81Z" fill="#2c3350" />
      <path d="M39.5 58H49.500L51 62 52.5 58H61.800L64 80C55 83 46 83 37.8 80Z" fill="#6f8f58" /><path d="M51 62V82" stroke="#4f6b3e" strokeWidth="1.4" />
      <path d="M41.5 64H48V71H41.500ZM54 64H60.500V71H54Z" fill="#86a86c" strokeWidth="1.2" /><path d="M41.5 66.500H48M54 66.500H60.5" stroke="#4f6b3e" strokeWidth="1.2" />
      <path d="M38.2 77Q51 80.5 63.6 77" stroke="#b8322a" strokeWidth="2.8" />
    </>
  ),
  collar: <path d="M38 54C46 59 58 59 66 54L66 60C57 64.5 46 64.5 38 60Z" fill="#86a86c" strokeWidth="1.4" />,
  hairBack: <path d="M30 44C23 28 29 6 52 6 76 6 81 28 75 44L69 48 35 48Z" fill="#7a2430" />,
  tail: <path d={locks([[34, 14], [16, -6], [20, 8], [2, 6], [15, 17], [2, 28], [19, 24], [18, 36], [33, 24]], 0.08, -0.05)} fill="#b23a47" />,
  faceMarks: <path d="M50 41.500H56.500V44.500H50Z" fill="#fff8ea" strokeWidth="1.1" transform="rotate(-6 53 43)" />,
  hair: (
    <>
      <path d={locks([[31, 44], [26, 28], [33, 12], [48, 3], [64, 6], [77, 18], [78, 32], [74, 46], [71, 31], [66, 24], [40, 24], [35, 33]], 0.06, -0.04)} fill="#d14c58" />
      <path d="M27.5 21C42 14 63 14 77.5 21L77 30C62 23.5 43 23.5 28.5 30Z" fill="#26304a" />
      <path d="M38 17.500C47 15.3 58 15.3 67 17.500L66.6 26C57 23.9 48 23.9 38.4 26Z" fill="#dfe6ea" strokeWidth="1.3" />
      <path d="M46 23.5 52 17.8 58.5 23.500M49.3 20.7 52 24 55.3 20.7" stroke="#55626e" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M40 9Q47 5 55 6" stroke="#ffb0b4" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  fxBack: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="2.2">
      <g className="buddy-beast">
        <path d="M104 84C132 76 146 40 128 14 120 4 104 10 108 24 114 44 104 58 88 62Z" fill="#c4562a" /><path d="M129 52C121 48 114 48 110 50M133 34C124 30 116 31 111 34M127 14C120 14 113 18 108 24" stroke="#f0b37c" strokeWidth="6" />
        <path d="M-12 100C-18 62 6 44 50 44 94 44 118 62 112 100Z" fill="#c4562a" /><path d="M20 100C20 74 32 64 50 64 68 64 80 74 80 100Z" fill="#4a2320" />
        <path d="M-14-26C-26-56 0-62 14-44ZM114-26C126-56 100-62 86-44Z" fill="#c4562a" /><path d="M-9-32C-14-50 0-52 7-42ZM109-32C114-50 100-52 93-42Z" fill="#fff3e2" strokeWidth="1.5" />
        <path d="M50-54C94-54 122-30 118 6 114 36 84 50 50 50 16 50-14 36-18 6-22-30 6-54 50-54Z" fill="#dc6c36" />
        <path d="M-14 14C-8-2 10-2 18 12 20 32 6 40-4 34ZM114 14C108-2 90-2 82 12 80 32 94 40 104 34Z" fill="#fff3e2" stroke="none" /><path d="M8-28C16-36 28-34 32-24M92-28C84-36 72-34 68-24" stroke="#fff3e2" strokeWidth="8" strokeLinecap="round" />
        <circle cx="22" cy="-8" r="6.5" fill={ink} stroke="none" /><circle cx="78" cy="-8" r="6.5" fill={ink} stroke="none" /><circle cx="24.5" cy="-10.5" r="2.2" fill="#fff" stroke="none" /><circle cx="80.5" cy="-10.5" r="2.2" fill="#fff" stroke="none" />
        <ellipse cx="50" cy="4" rx="9" ry="6" fill={ink} stroke="none" /><path d="M32 14Q41 24 50 12 59 24 68 14" strokeLinecap="round" fill="none" />
        <path d="M-14 100C-16 84 14 84 14 100ZM86 100C86 84 116 84 114 100Z" fill="#4a2320" />
      </g>
    </g>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.6">
      <ellipse className="buddy-seal" cx="50" cy="99" rx="74" ry="9" fill="none" stroke="#b8322a" strokeWidth="3" strokeDasharray="12 5 3 5" />
      {[[-26, 86, 15], [2, 94, 13], [102, 94, 14], [130, 86, 16], [-44, 97, 9], [148, 98, 10]].map(([x, y, r], i) => <g key={x} transform={`translate(${x} ${y})`}><circle className="buddy-cough" style={later(i, 0.03, 0.12)} r={r} fill="#fffaf0" /></g>)}
    </g>
  ),
});

export default art;
