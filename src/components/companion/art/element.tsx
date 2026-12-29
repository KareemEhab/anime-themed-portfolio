import { Boot, Hand, type BuddyArt } from "../rig";

/** Juniper: a courier in a poncho sewn from four cloths, with big curls and leaf earrings. */
const ink = "#1c2a28";
const skin = "#b9784f";
const orb = (x: number, y: number, fill: string, light: string) => <g key={fill}><circle cx={x} cy={y} r="11" fill={fill} stroke={ink} strokeWidth="1.8" /><circle cx={x - 3} cy={y - 4} r="3.4" fill={light} stroke="none" /></g>;

const art: BuddyArt = {
  ink,
  skin,
  skinShade: "#93583a",
  blush: "#d9694f",
  ghosts: 0,
  eyes: { iris: "#2f8f7a", glow: "#a8f0d8", pupil: "#14211f", shape: "open", brow: "#2e1f33", browTilt: 0.4 },
  back: <><rect x="22" y="58" width="22" height="26" rx="5" fill="#8a5a34" /><path d="M22 67H44M28 58V84" strokeWidth="1.4" /></>,
  torso: (
    <>
      <path d="M41 70H61L62 82C55 84 46 84 39 82Z" fill="#6a4a7a" />
      <path d="M51 53 33 70 40 78 51 74Z" fill="#7fc4d8" /><path d="M51 53 69 70 62 78 51 74Z" fill="#e2683a" />
      <path d="M51 53 40 63 51 69Z" fill="#f2e6b8" strokeWidth="1.3" /><path d="M51 53 62 63 51 69Z" fill="#7d9a4a" strokeWidth="1.3" />
      <path d="M40 78 42 82M46 76 47 80M56 76 55 80M62 78 60 82" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  arm: { width: 6, upper: "#6a4a7a", lower: skin, upperShade: "#4b3258", lowerShade: "#93583a", end: <Hand skin={skin} ink={ink} /> },
  leg: { width: 7.2, upper: "#3d4f63", lower: "#3d4f63", upperShade: "#2a3847", lowerShade: "#2a3847", end: <Boot fill="#c98f3c" shade="#96662a" ink={ink} cuff="#f2e6b8" /> },
  hairBack: <path d="M32 44C18 46 12 34 19 26 10 16 20 2 31 5 34-8 50-10 56-3 68-10 80 0 77 10 90 14 91 30 81 34 84 44 74 50 68 44Z" fill="#2e1f33" />,
  hair: (
    <>
      <path d="M30 32C22 28 24 18 32 17 32 7 44 3 50 8 58 2 70 7 70 16 79 19 79 29 73 33 71 25 64 26 62 20 56 28 48 27 46 20 42 28 34 26 30 32Z" fill="#4a3352" />
      <path d="M37 13Q41 8 47 10M58 9Q64 9 66 14" stroke="#80618c" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M28 43C22 46 23 53 28 56 33 53 33 46 28 43Z" fill="#7d9a4a" strokeWidth="1.3" /><path d="M75 41C71 45 72 51 76 53 80 50 80 45 75 41Z" fill="#7d9a4a" strokeWidth="1.3" />
    </>
  ),
  fxFront: (
    <>
      <g className="buddy-fx buddy-fx-aura"><g className="buddy-orbit">{[orb(50, -4, "#f2e6b8", "#fff"), orb(112, 58, "#e2683a", "#ffd27a"), orb(50, 120, "#7d9a4a", "#c8de8a"), orb(-12, 58, "#4fa6c4", "#d2f3fb")]}</g></g>
      <g className="buddy-fx buddy-fx-cloud" stroke={ink} strokeWidth="1.8"><path d="M-26 104C2 84 74 82 124 98 92 122 16 126-26 104Z" fill="#7d9a4a" /><path d="M-26 104C20 98 70 96 124 98M18 100 8 92M48 98 40 88M78 97 72 88" stroke="#4f6a2c" strokeWidth="2" fill="none" /></g>
    </>
  ),
};
export default art;
