import { locks, type BuddyArt } from "../rig";
import base from "./titan";

/** Cairn: the climber inside a giant of wall stone, moss and small flowers. */
const ink = "#20241f";
const stone = "#a9ada0";
const shade = "#7b8176";
const moss = "#6f9a4c";
const fist = <path d="M34 70H47L49 77 46 83H35L32 77Z" fill={stone} strokeWidth="1.6" />;

const art: BuddyArt = {
  ...base,
  ink,
  skin: stone,
  skinShade: shade,
  blush: undefined,
  ear: false,
  eyes: { iris: "#f2b632", glow: "#fff0a8", pupil: "#3a2a10", shape: "round", brow: ink, white: "#4a4f47" },
  back: <path d="M30 56 22 66 25 84 38 91H64L77 84 79 66 70 56Z" fill={shade} />,
  torso: (
    <>
      <path d="M35 57 48 54 66 57 69 72 62 83H40L33 72Z" fill={stone} />
      <path d="M35 57 33 72 40 83 45 83 41 70Z" fill={shade} stroke="none" />
      <path d="M47 60 52 66 48 72 54 79M60 61 57 67" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M36 57Q50 65 66 57L64 63 58 61 53 66 47 62 40 64Z" fill={moss} strokeWidth="1.3" />
    </>
  ),
  flap: undefined,
  arm: { width: 9, upper: stone, lower: stone, upperShade: shade, lowerShade: shade, end: fist },
  leg: { width: 9.4, upper: stone, lower: stone, upperShade: shade, lowerShade: shade, end: <path d="M38 89H51L56 98.6H37Z" fill={shade} strokeWidth="1.6" /> },
  collar: undefined,
  mouths: { normal: <path d="M47 48H62" strokeWidth="2" strokeLinecap="round" /> },
  faceMarks: <path d="M34 28 39 33 37 38M70 40 66 45 68 49" strokeWidth="1.2" strokeLinecap="round" />,
  hairBack: <path d="M27 36 24 18 34 4 52 0 70 4 79 18 76 36Z" fill={shade} />,
  hair: (
    <>
      <path d={locks([[28, 30], [22, 24], [28, 14], [30, 4], [42, 5], [51, -3], [60, 4], [73, 5], [74, 15], [81, 24], [74, 31], [66, 24], [58, 28], [50, 22], [42, 28], [35, 24]], 0.1, -0.05)} fill={moss} />
      <path d="M50-1C48-10 53-16 59-17 60-10 57-4 50-1Z" fill="#9cc56a" strokeWidth="1.4" />
      <g strokeWidth="1"><circle cx="37" cy="12" r="3" fill="#fff6de" /><circle cx="37" cy="12" r="1" fill="#f2b632" /><circle cx="67" cy="15" r="2.6" fill="#fff6de" /><circle cx="67" cy="15" r="0.9" fill="#f2b632" /></g>
    </>
  ),
};
export default art;
