import { locks } from "../rig";
import { dress, later } from "./second";
import sword from "./sword";

/** Lysa, a guild fencer. She lands a string of thrusts before you see the first one. */
const ink = "#161d33";
const steel = "#eef4fb";
const rapier = <><path d="M-1.4 2 0 46 1.4 2Z" fill="#f4fbff" strokeWidth="1.3" /><path d="M-7 1C-7-4 7-4 7 1 4 4-4 4-7 1Z" fill="#e7b13c" strokeWidth="1.3" /><path d="M0-9V-2" stroke="#2f5fae" strokeWidth="3" strokeLinecap="round" /></>;

const art = dress({
  ink,
  tone: ["#f6cfae", "#d49d78"],
  shirt: ["#2f5fae", "#1f4280"],
  vest: [steel, "#aebfd2"],
  trousers: ["#24365f", "#182441"],
  boots: [steel, "#aebfd2"],
  overlay: sword.overlay,
  fxBack: sword.fxBack,
  eyes: { iris: "#2c9c8f", glow: "#b8fff0", pupil: "#161d33", shape: "sharp", brow: "#1d2a52", browTilt: 0.9 },
  back: <><path d="M40 58C28 66 22 80 18 95 26 92 31 96 38 93 44 96 52 93 58 95 56 80 54 68 58 58Z" fill="#2c9c8f" /><path d="M33 72 28 90M44 72 42 90" stroke="#1d6f66" strokeWidth="1.6" /><g className="buddy-sheathed" transform="translate(33 70) rotate(24)">{rapier}</g></>,
  torso: (
    <>
      <path d="M40 56.500C47 55 55 55 61 56.500L63 81C55 83 46 83 38.8 81Z" fill="#2f5fae" />
      <path d="M41 58H60.500L61.5 69 51 75 40 69Z" fill={steel} /><path d="M51 58V75" stroke="#aebfd2" strokeWidth="1.4" /><path d="M51 61.5 54 65 51 68.5 48 65Z" fill="#e7b13c" strokeWidth="1.1" />
      <path d="M38.6 76Q51 80 63 76" stroke="#e7b13c" strokeWidth="2.6" />
    </>
  ),
  flap: <><path d="M38 77 30 91 43 89 49 79Z" fill="#2f5fae" strokeWidth="1.5" /><path d="M63 77 71 91 58 89 53 79Z" fill="#2f5fae" strokeWidth="1.5" /></>,
  arm: { width: 6.2, upper: "#2f5fae", lower: steel, upperShade: "#1f4280", lowerShade: "#aebfd2", end: <circle cx="40.5" cy="76.6" r="3.7" fill={steel} strokeWidth="1.5" />, held: <g className="buddy-drawn" transform="translate(40.5 77)">{rapier}</g>, detail: <path d="M34.5 63C34 55.5 47 55.5 46.5 63L40.5 66Z" fill={steel} strokeWidth="1.4" /> },
  hairBack: <path d="M29 44C21 26 30 5 52 5 75 5 83 26 76 44L71 50 34 50Z" fill="#1d2a52" />,
  hair: (
    <>
      <path d={locks([[32, 54], [25, 38], [27, 18], [42, 5], [60, 4], [75, 14], [80, 34], [74, 54], [72, 36], [68, 25], [60, 19], [48, 29], [39, 27], [35, 38]], 0.05, -0.04)} fill="#34498a" />
      <path d="M38 12Q46 6 56 8" stroke="#93abf0" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M28 25 22 14 34 18 38 8 44 17" fill="#e7b13c" strokeWidth="1.3" />
      <g transform="translate(52 -20)"><path className="buddy-cursor" d="M0-9 6 0 0 9-6 0Z" fill="#46d98b" strokeWidth="1.4" /></g>
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-skill">
      {[[-14, 0], [16, 0.1], [2, 0.2], [30, 0.3], [-28, 0.4], [8, 0.5]].map(([y, delay], i) => (
        <g key={i} transform={`translate(74 ${58 + y * 0.8}) rotate(${y * 0.7})`}><g className="buddy-thrust" style={{ animationDelay: `${0.12 + delay}s` }}><path d="M0-2.5 88 0 0 2.5 8 0Z" fill="#d8fbff" stroke="#2c9ccf" strokeWidth="1.6" /><path d="M88-11 91-3 99 0 91 3 88 11 85 3 77 0 85-3Z" fill="#fff" stroke="#e7b13c" strokeWidth="1.6" /></g></g>
      ))}
      <g transform="translate(144 -8)"><g className="buddy-combo" stroke={ink} strokeWidth="1.5"><path d="M-34-15H34L28 15H-28Z" fill="#10203f" /><path d="M-24-5H24V5H-24Z" fill="#33456e" /><path className="buddy-drain" d="M-24-5H24V5H-24Z" fill="#46d98b" stroke="none" /></g></g>
      {[[100, 24], [150, 40], [126, 82], [172, 70]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><path className="buddy-spark" style={later(i, 0.14, 0.2)} d="M0-10 2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.500Z" fill="#7fe8ff" stroke="#1d7fa3" strokeWidth="1.2" /></g>)}
    </g>
  ),
});

export default art;
