import { locks } from "../rig";
import { dress, later } from "./second";

/** Ember, a small titan. One roar and it grows in a burst of steam. */
const ink = "#2a130e";
const flesh = "#c9523f";
const deep = "#8f2f25";
const plate = "#f0dcc0";
const fibre = { stroke: deep, strokeWidth: 1.2, strokeLinecap: "round" as const, fill: "none" };
const puff = "M-15 6C-22 2-18-9-10-8-9-17 5-18 8-10 17-13 22-1 14 5 10 11-9 12-15 6Z";

const art = dress({
  ink,
  tone: [flesh, deep],
  shirt: [flesh, deep],
  vest: [plate, "#cdb18d"],
  trousers: [flesh, deep],
  boots: [flesh, deep],
  blush: undefined,
  ear: false,
  eyes: { iris: "#f0a818", glow: "#fff0a0", pupil: "#3a1208", shape: "sharp", brow: "#6f1f18", browTilt: 2.4, white: "#fff6d8" },
  torso: (
    <>
      <path d="M36 57C46 53 56 53 65 57L64.6 72 62 83C55 86 46 86 39 83L36.6 72Z" fill={flesh} />
      <path d="M38 60C43 58 47 59 50 62V69C45 71 40 70 38 67ZM64 60C59 58 54 59 51.5 62V69C56 71 62 70 64 67Z" fill={plate} strokeWidth="1.3" />
      <path d="M43 74H49M43 78H49M53 74H59M53 78H59M51 71V83" {...fibre} />
      <path d="M38.5 71 41 81M63.5 71 61 81" {...fibre} />
    </>
  ),
  leg: { width: 9, upper: flesh, lower: flesh, upperShade: deep, lowerShade: deep, end: <path d="M39.5 90H50L51 94C55 94 57 96 56.4 99H39.600Z" fill={flesh} />, detail: <path d="M41.5 80H48.500V86L45 88.5 41.5 86Z" fill={plate} strokeWidth="1.2" /> },
  arm: { width: 8.4, upper: flesh, lower: flesh, upperShade: deep, lowerShade: deep, end: <><circle cx="40.5" cy="77.5" r="4.6" fill={flesh} strokeWidth="1.6" /><path d="M37.2 70.500H43.800V74.500H37.200Z" fill={plate} strokeWidth="1.2" /></>, detail: <path d="M35.5 62C35.5 56 45.5 56 45.5 62L43 65H38Z" fill={plate} strokeWidth="1.3" /> },
  mouths: {
    normal: <path d="M44 46.500H65L63 51.500H46.500ZM48.5 46.500V51.300M53 46.500V51.500M57.5 46.500V51.500M61.5 46.500V51.3" fill={plate} stroke={ink} strokeWidth="1.2" />,
    happy: <path d="M43 45H66L63 53H46.500ZM43.6 48.800H65M48.5 45V53M53.5 45V53M58.5 45V53M62.6 45V53" fill={plate} stroke={ink} strokeWidth="1.2" />,
    surprised: <><path d="M45 44H64.500L62.5 54H47Z" fill="#4a0f0c" stroke={ink} strokeWidth="1.4" /><path d="M45 44H64.500L64 47H45.500ZM47 51.500H63L62.5 54H47Z" fill={plate} stroke={ink} strokeWidth="1" /></>,
  },
  faceMarks: (
    <>
      <path d="M36 40C38 45 41 47.5 44 48M71 39C70 44 67.5 47 65 48.500M34.5 33 40 34M38 21C44 17 50 16 54 16" {...fibre} />
      <path d="M52 8C44 12 41 18 42.5 25L52 29 62 25C64 18 60 11 52 8Z" fill={plate} strokeWidth="1.3" />
    </>
  ),
  hairBack: <path d={locks([[27, 40], [12, 58], [22, 30], [8, 34], [21, 16], [14, 6], [33, 6], [36, -8], [50, 2], [64, -7], [68, 6], [84, 6], [78, 20], [88, 34], [77, 34], [82, 52], [72, 44]], 0.1, -0.05)} fill="#a8a29a" />,
  hair: <path d={locks([[31, 36], [22, 24], [32, 14], [36, 2], [50, 7], [62, 0], [69, 11], [80, 18], [75, 34], [71, 21], [63, 17], [60, 10], [52, 12], [44, 11], [42, 19], [35, 23]], 0.1, -0.05)} fill="#ddd8cd" />,
  fxBack: (
    <g className="buddy-fx buddy-fx-skill">
      <path className="buddy-strike" d="M66-120 40-52 58-54 30 8 60-34 42-34 72-84 54-82 88-120Z" fill="#fff6b8" stroke="#f2b52a" strokeWidth="3" />
    </g>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.6">
      {[[-16, 88, 1.3], [112, 90, 1.4], [8, 98, 1.1], [90, 100, 1.1], [-34, 100, 1], [134, 100, 1], [50, 102, 1.2]].map(([x, y, s], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><g className="buddy-steam" style={later(i, 0.06, 0.18)}><path d={puff} fill="#fbf7ec" /><path d="M-9 4C-12 0-7-4-3-2M3 4C6-1 11-1 11 3" stroke="#cfc6b2" fill="none" /></g></g>
      ))}
    </g>
  ),
});

export default art;
