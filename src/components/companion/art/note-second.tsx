import { locks } from "../rig";
import { dress, later } from "./second";

/** Inspector Vale, who wants to know who owns the notebook. Clues, pins and red string. */
const ink = "#17131c";
const clues: readonly (readonly [number, number, number, string])[] = [[92, -14, -8, "face"], [140, -26, 6, "text"], [118, 26, 4, "text"], [168, 14, -6, "face"], [146, 62, 8, "apple"]];

const art = dress({
  ink,
  tone: ["#e2b892", "#b98a66"],
  shirt: ["#8d8478", "#635b52"],
  vest: ["#a89d8e", "#776d61"],
  trousers: ["#2c2833", "#1b1821"],
  boots: ["#4a2b20", "#301a13"],
  eyes: { iris: "#5b7f9c", glow: "#cfe6f5", pupil: "#17131c", shape: "sharp", brow: "#8b8794", browTilt: 1.4 },
  back: <path d="M37 60 27 95 40 90 50 95 60 90 74 95 64 60Z" fill="#776d61" />,
  torso: (
    <>
      <path d="M39 56.500C47 55 55 55 62 56.500L66 86C55 89 46 89 35.5 86Z" fill="#a89d8e" />
      <path d="M45 56H58L52 68Z" fill="#f5f1e8" strokeWidth="1.2" /><path d="M50.5 58H53.500L54.5 67 52 70 49.5 67Z" fill="#a3172c" strokeWidth="1.1" />
      <path d="M44 56 40 66 46 65 52 76 58 65 64 66 59 56" fill="#c0b5a5" strokeWidth="1.3" />
      <path d="M37.5 76Q51 79.5 64.5 76" stroke="#4a2b20" strokeWidth="3.2" /><path d="M49 75.500H55V80H49Z" fill="#d6b45a" strokeWidth="1.2" />
    </>
  ),
  held: <g transform="translate(40.5 78)"><path d="M0 0V9" stroke="#4a2b20" strokeWidth="3" strokeLinecap="round" /><circle cy="17" r="8" fill="#d8efff" fillOpacity="0.7" stroke="#d6b45a" strokeWidth="2.6" /><path d="M-4 14Q-2 11 1 11" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></g>,
  hairBack: <path d="M30 44C24 32 28 14 52 14 76 14 80 32 75 44L70 47 34 47Z" fill="#8b8794" />,
  faceMarks: <path d="M43 49.500Q47 47.5 49.5 49M48 53.500H55" stroke="#b98a66" strokeWidth="1.3" strokeLinecap="round" />,
  hair: (
    <>
      <path d={locks([[31, 44], [27, 32], [31, 18], [74, 18], [78, 31], [74, 44], [72, 30], [64, 23], [57, 28], [49, 22], [41, 29], [35, 31]], 0.05, -0.04)} fill="#c9c5cf" />
      <path d="M33 16C34-2 42-6 52-3 62-7 71-1 72 16Z" fill="#6b6176" /><path d="M33 11Q52 6 72 11L73 18H32Z" fill="#a3172c" strokeWidth="1.3" />
      <path d="M16 21C26 13 40 15 52 15 66 15 80 12 91 19 80 25 66 24 52 24 38 25 26 27 16 21Z" fill="#7d7289" /><path d="M42 1Q50 5 58 1" stroke="#4d4558" strokeWidth="1.5" />
    </>
  ),
  collar: <path d="M36 52C44 58 60 58 69 52L68 59C58 64 46 64 37 59Z" fill="#8d8478" strokeWidth="1.4" />,
  fxFront: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.5">
      {clues.map(([x, y, angle, kind], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}><g className="buddy-clue" style={later(i, 0.2, 0.1)}>
          <path d="M-15-17H15V19H-15Z" fill="#fdf8ea" />
          {kind === "face" && <><path d="M-11-13H11V9H-11Z" fill="#2c2833" /><circle cy="-4" r="5" fill="#77707f" stroke="none" /><path d="M-8 9C-8 0 8 0 8 9Z" fill="#77707f" stroke="none" /><path d="M-2-6.500Q0-9 2-6.5 2-4.5 0-3.500V-2M0 0.300V0.6" stroke="#fdf8ea" strokeLinecap="round" /></>}
          {kind === "text" && <path d="M-10-9H10M-10-3H7M-10 3H10M-10 9H3" stroke="#4d4558" />}
          {kind === "apple" && <><path d="M0-6C-9-11-12 0-6 8-3 11 3 11 6 8 12 0 9-11 0-6Z" fill="#c4202f" /><path d="M0-6Q0-11 4-13" strokeLinecap="round" /></>}
          <circle cy="-16" r="3" fill="#d92d43" strokeWidth="1.2" />
        </g></g>
      ))}
      <path className="buddy-thread" pathLength={1} d="M92-30 140-42 118 10 168-2 146 46 92-30" stroke="#d92d43" strokeWidth="2.4" fill="none" />
    </g>
  ),
});

export default art;
