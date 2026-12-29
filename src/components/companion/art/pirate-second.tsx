import { raft } from "./pirate";
import { dress, later } from "./second";

/** Brine, the shark first mate. A strange fruit turned his fist into the sea. */
const ink = "#142030";
const skin = "#6fa8c9";
const deep = "#477fa3";
const belly = "#e3f1f5";

const art = dress({
  ink,
  tone: [skin, deep],
  shirt: [skin, deep],
  vest: ["#c23b32", "#8c2520"],
  trousers: ["#e9dcc0", "#bfae8a"],
  boots: ["#3a2a20", "#241912"],
  blush: undefined,
  ear: false,
  eyes: { iris: "#e0a01c", glow: "#fff0a0", pupil: "#142030", shape: "sharp", brow: "#2b5675", browTilt: 1.8 },
  tail: <path d="M34 74C18 78 6 76-6 62-6 74-2 80 2 84-4 90-6 96-5 104 8 94 22 92 38 88Z" fill={skin} transform="translate(8 -2)" />,
  torso: (
    <>
      <path d="M39 56.500C47 55 55 55 62.5 56.500L63.4 80C55 83 46 83 38.4 80Z" fill={skin} /><path d="M46 57C49 60 55 60 58 57L58.5 78C54 80 49 80 45.5 78Z" fill={belly} strokeWidth="1.2" />
      <path d="M39 56.5 37.8 80 46 81.5 46.5 60ZM62.5 56.5 64 80 57.5 81.5 57.8 60Z" fill="#c23b32" /><path d="M39.5 63H46.500M39 69H46.300M38.6 75H46M57.8 63H63M57.8 69H63.500M57.6 75H63.8" stroke="#f3e4c4" strokeWidth="1.9" />
    </>
  ),
  flap: <><path d="M37.5 76Q51 81 64.5 76L64.5 82Q51 87 37.5 82Z" fill="#e7b13c" strokeWidth="1.5" /><path d="M41 82 36 95 43 92 46 84Z" fill="#e7b13c" strokeWidth="1.4" /></>,
  arm: { width: 7, upper: skin, lower: skin, upperShade: deep, lowerShade: deep, end: <><circle cx="40.5" cy="77" r="4" fill={skin} strokeWidth="1.5" /><path d="M36.5 70H44.500V73.500H36.500Z" fill="#e7b13c" strokeWidth="1.1" /><path d="M36.8 67 30 72 37 73Z" fill={deep} strokeWidth="1.2" /></> },
  faceMarks: <><path d="M33 45Q43 55 54 54.5 66 54 72 43 64 47.5 53 47.5 42 47.5 33 45Z" fill={belly} stroke="none" /><path d="M32 33Q35 36 34 40M35.8 32Q38.5 36 37.5 41" stroke={deep} strokeWidth="1.5" strokeLinecap="round" /><path d="M63.5 27 68.5 43" stroke="#2b5675" strokeWidth="1.5" strokeLinecap="round" /></>,
  mouths: {
    normal: <path d="M45 47.500Q56 52 65 46.500L62.5 50 60 48.4 57.5 51.3 55 49.3 52 51.3 50 48.8 47.5 50Z" fill="#fff" stroke={ink} strokeWidth="1.1" />,
    happy: <><path d="M44 45.500Q55 48 66 44.5 65 54 55 54 46 53.5 44 45.500Z" fill="#7a1f2c" stroke={ink} strokeWidth="1.3" /><path d="M45 46 47.5 49 50 46.7 52.5 49.6 55 47 57.5 49.6 60 46.5 62.5 48.7 65 45" fill="#fff" stroke={ink} strokeWidth="0.9" /></>,
  },
  hair: (
    <>
      <path d="M46 6C38-8 28-18 14-22 22-10 24 2 25 14Z" fill={skin} /><path d="M41 4C36-5 29-12 22-16" stroke={deep} strokeWidth="1.6" />
      <path d="M28.5 26C27 10 38 2 53 2 68 2 77 11 75 26 60 18 44 18 28.5 26Z" fill="#c23b32" /><path d="M28.5 26C44 18 60 18 75 26L74.5 20.500C60 13 44 13 28.6 20.500Z" fill="#8c2520" strokeWidth="1.2" />
      <g fill="#f3e4c4" stroke="none"><circle cx="42" cy="9.5" r="2.2" /><circle cx="54" cy="7.5" r="2.2" /><circle cx="65" cy="10.5" r="2.2" /></g>
      <path d="M29 24 18 30 22 22 12 20 28 18Z" fill="#c23b32" strokeWidth="1.4" /><circle cx="31" cy="46" r="3" stroke="#e7b13c" strokeWidth="1.9" />
    </>
  ),
  fxFront: (
    <>
      {raft}
      <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="2">
        <g className="buddy-fist">
          <path d="M44 62C70 48 92 46 118 34L122 92C96 84 70 80 44 74Z" fill="#48b8d8" /><path d="M54 66C76 58 94 60 116 52M56 72C78 70 96 74 118 78" stroke="#c8f3fa" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M112 30C116 10 146 6 154 18 170 8 190 16 188 32 202 36 204 54 192 60 200 74 188 88 174 84 168 98 142 100 134 90 116 92 106 76 112 62Z" fill="#48b8d8" /><path d="M154 20C158 28 158 34 154 40M188 34C182 38 176 40 168 38M192 60C184 62 176 62 168 58M174 84C172 76 170 72 164 70" strokeWidth="2.2" strokeLinecap="round" fill="none" /><path d="M122 34C126 24 136 20 144 22M162 22C168 20 174 22 178 27" stroke="#eafcff" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
        {[[204, 18], [216, 50], [200, 90], [132, 2], [128, 104]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><path className="buddy-drop" style={later(i, 0.05, 0.35)} d="M0-9C6-2 6 6 0 7-6 6-6-2 0-9Z" fill="#7fd8ee" strokeWidth="1.5" /></g>)}
      </g>
    </>
  ),
});

export default art;
