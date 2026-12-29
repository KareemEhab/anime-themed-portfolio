import { dress, later } from "./second";
import saiyan from "./saiyan";

/** Koru, a warrior from another planet. Reads your power level, then fires a beam. */
const ink = "#1b1530";
const skin = "#a98be0";
const plate = "#fbf3dc";

const art = dress({
  ink,
  tone: [skin, "#7c5fb8"],
  shirt: ["#1f2f6b", "#141f4a"],
  vest: [plate, "#d8c48f"],
  trousers: ["#1f2f6b", "#141f4a"],
  boots: [plate, "#d8c48f"],
  blush: "#e06aa8",
  overlay: saiyan.overlay,
  eyes: { iris: "#d63a4a", glow: "#ffb8a0", pupil: "#1b1530", shape: "sharp", brow: "#3a2670", browTilt: 2 },
  torso: (
    <>
      <path d="M40 56.500C47 55 55 55 61 56.500L63.4 81C55 83 46 83 38.4 81Z" fill="#1f2f6b" />
      <path d="M39 58C46 61 56 61 62.5 58L63.5 74C56 78 46 78 38.2 74Z" fill={plate} /><path d="M42 67.500C48 70 55 70 60.5 67.500L61 73C55 76 47 76 41.6 73Z" fill="#e2a52c" strokeWidth="1.2" /><path d="M48 69.500V75M54.5 69.500V75" stroke="#a87614" strokeWidth="1.2" />
    </>
  ),
  flap: <><path d="M38.5 75 34 87 43.5 88 46 77Z" fill={plate} strokeWidth="1.5" /><path d="M63 75 68 87 58.5 88 56 77Z" fill={plate} strokeWidth="1.5" /><path d="M36.3 83 44.5 84M66 83 58 84" stroke="#e2a52c" strokeWidth="2" /></>,
  arm: { width: 6.6, upper: "#1f2f6b", lower: "#1f2f6b", upperShade: "#141f4a", lowerShade: "#141f4a", end: <><circle cx="40.5" cy="76.6" r="4" fill={plate} strokeWidth="1.5" /><path d="M36.6 70.500H44.400V73.500H36.600Z" fill="#e2a52c" strokeWidth="1.1" /></>, detail: <path d="M31.5 62C32 53.5 48 53.5 48 61L45 65.5 34 66.500Z" fill={plate} strokeWidth="1.5" /> },
  ear: false,
  hairBack: <path d="M30 34C10 28 0 10 2-14 10 0 18 4 28 6ZM75 34C94 28 103 10 101-14 94 0 86 4 77 6Z" fill={plate} />,
  faceMarks: <path d="M36 43 41 45M36.5 47 41.5 48M70 43 66 45M69 47 65 48" stroke="#7c5fb8" strokeWidth="1.7" strokeLinecap="round" />,
  hair: (
    <>
      <path d="M29.5 31C27 12 37 3 52 3 67 3 77 12 74.5 31 70 24 64 21 58 22L52 12 46 22C40 21 34 24 29.5 31Z" fill="#5a3fa0" /><path d="M52 3C56-6 55-14 50-20 47-13 45-6 47 3Z" fill="#5a3fa0" /><path d="M37 13Q43 7 50 7" stroke="#a98be0" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M26 31H36V43H26Z" fill="#e7e9ee" /><circle cx="31" cy="37" r="2.6" fill="#d63a4a" strokeWidth="1.1" /><path d="M36 34H39" strokeWidth="2.4" />
      <path d="M38.5 29H53V43.500Q45 46.5 38.5 43Z" fill="#46d98b" fillOpacity="0.42" strokeWidth="1.5" /><path d="M41 32.500H45M41 35H43.5" stroke="#eafff4" strokeWidth="1.2" />
    </>
  ),
  fxFront: (
    <>
      <g className="buddy-fx buddy-fx-cloud" stroke={ink} strokeWidth="1.8"><path d="M-12 98C-12 86 112 86 112 98 104 110-4 110-12 98Z" fill="#e7e9ee" /><path d="M-22 99C0 94 100 94 122 99 100 107 0 107-22 99Z" fill={plate} /><circle cx="10" cy="101" r="2.6" fill="#d63a4a" strokeWidth="1" /><circle cx="50" cy="102" r="2.6" fill="#46d98b" strokeWidth="1" /><circle cx="90" cy="101" r="2.6" fill="#d63a4a" strokeWidth="1" /></g>
      <g className="buddy-fx buddy-fx-skill">
        <g className="buddy-beam"><path d="M84 40C130 34 330 30 420 26V102C330 98 130 94 84 88Z" fill="#c65bff" opacity="0.5" /><path d="M84 46C130 42 330 40 420 38V90C330 88 130 86 84 82Z" fill="#e58bff" /><path d="M84 54C130 52 330 51 420 50V78C330 77 130 76 84 74Z" fill="#fff" /></g>
        <g transform="translate(84 64)"><g className="buddy-orb"><circle r="30" fill="#c65bff" opacity="0.45" /><circle r="21" fill="#e58bff" stroke={ink} strokeWidth="1.6" /><circle r="12" fill="#fff" /></g></g>
        {[[40, 6], [122, 18], [128, 108], [58, 116]].map(([x, y], i) => <path key={x} className="buddy-draw-in" style={later(i, 0.08)} d={`M${x} ${y}L${x + (84 - x) * 0.45} ${y + (64 - y) * 0.45}`} stroke="#f3c4ff" strokeWidth="3.4" strokeLinecap="round" />)}
      </g>
    </>
  ),
});

export default art;
