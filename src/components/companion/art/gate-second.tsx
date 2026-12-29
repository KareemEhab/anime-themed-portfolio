import { locks } from "../rig";
import gate from "./gate";
import { dress, later } from "./second";

/** Nixie, the newest lab member. Her glowing tubes show which world line this is. */
const ink = "#20191a";
const DIGITS = ["M-3.5-8H3.500V8H-3.500Z", "M-2-6 1-8V8M-3 8H4", "M-3.5-6Q0-10 3.5-6 4-2-3.5 8H4", "M-3.5-8H3.500L-1-1Q5 0 3 5 0 10-4 6", "M2 8V-8L-4 3H4.5", "M3.5-8H-3V-1Q4-3 4 3 2 10-4 6"];
const tube = (digit: number) => (
  <>
    <path d="M-9 13V-8C-9-20 9-20 9-8V13Z" fill="#4a2410" fillOpacity="0.88" /><path d="M-10 13H10V20H-10Z" fill="#8c8f94" /><path d="M-6 20V24M0 20V24M6 20V24" strokeWidth="1.5" />
    <path d={DIGITS[digit]} stroke="#ff7a1e" strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round" fill="none" opacity="0.55" /><path d={DIGITS[digit]} stroke="#ffe0a0" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" fill="none" />
    <path d="M-5.5 8V-8Q-5.5-12-2-14" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" fill="none" />
  </>
);

const art = dress({
  ink,
  tone: ["#ffdcbf", "#e4ac8b"],
  shirt: ["#f7f6f1", "#c5c8c6"],
  vest: ["#f7f6f1", "#c5c8c6"],
  trousers: ["#3b4a5c", "#27333f"],
  boots: ["#d8702a", "#a04d16"],
  ghosts: gate.ghosts,
  overlay: gate.overlay,
  eyes: { iris: "#d9731c", glow: "#ffe0a0", pupil: "#20191a", shape: "open", brow: "#2f7d74", browTilt: -0.8 },
  back: <path d="M37 60 24 97 40 92 51 96 62 92 77 97 64 60Z" fill="#c5c8c6" />,
  torso: (
    <>
      <path d="M40 56.500C47 55 55 55 61 56.500L63.4 82C55 84 46 84 38.4 82Z" fill="#2f8f86" />
      <path d="M46 69 49 65 52 69 55 65 58 69" stroke="#ffb05a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M40 56.5 35 87 46.5 89 45 60ZM61 56.5 67 87 57.5 89 58 60Z" fill="#f7f6f1" /><path d="M37.6 77H44M59.5 77H65" stroke="#8c8f94" strokeWidth="1.4" />
      <path d="M59.6 64H64V70H59.600Z" fill="#d8702a" strokeWidth="1.1" />
    </>
  ),
  held: <g className="buddy-drawn" transform="translate(41 80)"><path d="M-4-4H4V11H-4Z" fill="#c23b3b" strokeWidth="1.3" /><path d="M-2.5-2H2.500V3H-2.500Z" fill="#bff3e6" strokeWidth="0.9" /><path d="M3-4 6-13" strokeWidth="1.6" strokeLinecap="round" /></g>,
  hairBack: <path d={locks([[31, 44], [18, 52], [23, 36], [14, 34], [23, 20], [30, 4], [52, 2], [74, 6], [82, 22], [90, 36], [80, 38], [84, 52], [72, 46]], 0.08, -0.05)} fill="#2f7d74" />,
  hair: (
    <>
      <path d={locks([[31, 42], [25, 27], [31, 12], [45, 4], [60, 4], [74, 12], [79, 27], [74, 42], [71, 28], [62, 22], [55, 29], [46, 21], [39, 30], [35, 32]], 0.07, -0.05)} fill="#5cc4b4" />
      <path d="M39 12Q46 7 54 8" stroke="#d2fff5" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M26 17C40 8 64 8 78 17L77 23C62 15 42 15 27 23Z" fill="#4a3b36" strokeWidth="1.3" />
      <circle cx="42" cy="14" r="8" fill="#ffb05a" /><circle cx="62" cy="14" r="8" fill="#ffb05a" /><circle cx="42" cy="14" r="8" stroke="#8c8f94" strokeWidth="2" /><circle cx="62" cy="14" r="8" stroke="#8c8f94" strokeWidth="2" /><path d="M38 12Q40 9 43 9M58 12Q60 9 63 9" stroke="#fff3d6" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.6">
      {[1, 0, 4, 2, 5, 3].map((digit, i) => (
        <g key={digit} transform={`translate(${98 + i * 25} ${22 - Math.sin((i / 5) * Math.PI) * 10}) scale(1.15)`}><g className="buddy-tube" style={later(i, 0.09)}>{tube(digit)}</g></g>
      ))}
      {[[-16, 60, 1], [116, 76, -1]].map(([x, y, s], i) => <g key={x} transform={`translate(${x} ${y}) scale(${s} 1)`}><path className="buddy-arc" style={later(i, 0.13)} d="M0-34 12-12 4-10 18 12 8 13 20 38" stroke="#7fe8d2" strokeWidth="3.6" strokeLinecap="round" fill="none" /></g>)}
    </g>
  ),
});

export default art;
