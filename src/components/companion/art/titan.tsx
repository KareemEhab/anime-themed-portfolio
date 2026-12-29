import { Boot, Hand, locks, type BuddyArt } from "../rig";

const ink = "#1d1713";
const skin = "#f8d3ae";
const skinShade = "#e6ad86";
const cloak = "#4d7a54";
const cloakShade = "#345a40";
const cloakLight = "#6b9a6c";
const strap = "#6b3d22";

const blade = (tipX: number, className?: string) => (
  <g className={className}>
    <path d={`M38.8 77.4L${tipX} 101.5L${tipX + 4.4} 102.4L43 79Z`} fill="#dfe7e6" strokeWidth="1.4" />
    <path d={`M41.4 80.6L${tipX + 3.2} 101.6`} stroke="#93a5a6" strokeWidth="1.3" />
    <path d={`M${(tipX + 40) / 2 - 1.4} 88.4l3.6 1.6`} stroke="#93a5a6" strokeWidth="0.9" />
  </g>
);

const art: BuddyArt = {
  ink,
  skin,
  skinShade,
  blush: "#ef9a80",
  ghosts: 0,
  eyes: { iris: "#3c7d74", glow: "#8fd3b9", pupil: ink, shape: "sharp", brow: "#2c1d17", browTilt: 1.9 },
  back: (
    <>
      <path
        d="M38 57C29 64 24 76 22.4 88.6 27 87.4 30 89.6 33.4 91.4 38 88.8 43 90 48 92 54 89.6 60 90 65 91.4 69 88.6 72.6 88 77 88.4 75.6 76 70.6 64 62 57Z"
        fill={cloakShade}
      />
      <path d="M36 62C29.6 69 27 78 26 85.6M69 66C71.6 72 73 78 73.6 84.6" stroke={cloak} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M33 47C26.6 49 25.6 57 32 61.6 44 67 60 66.6 70.4 60.6 75.6 56 74 49.6 69 47Z" fill={cloak} />
    </>
  ),
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill="#f4efe4" />
      <path d="M40.6 57C46 56 47 57 47.4 58L46.6 73.6H39.4Z" fill="#c1905c" />
      <path d="M60.4 57C57 56.4 56 57 55.8 58L57.4 73.6H62Z" fill="#c1905c" />
      <path d="M40.2 63 39.8 73H42.6L43 60Z" fill="#9d6f42" stroke="none" />
      <path d="M47.4 66.5H56.6M52 58V74" stroke={strap} strokeWidth="1.9" />
      <path d="M39.2 75.2Q51 78.2 62.2 75.2" stroke={strap} strokeWidth="3" />
      <rect x="49.6" y="74.6" width="5" height="4.2" rx="1" fill="#d8b25a" strokeWidth="1.2" />
    </>
  ),
  flap: (
    <>
      <path d="M34.6 74.6 40.4 73.6 41.6 84 35.6 85Z" fill="#aab6b5" strokeWidth="1.4" />
      <path d="M36.8 75.4 37.8 84" stroke="#74847f" strokeWidth="1.3" />
      <path d="M62 73.6 67.4 74.8 66.2 85 61 84Z" fill="#8f9d9b" strokeWidth="1.4" />
    </>
  ),
  arm: {
    width: 6.4,
    upper: "#c1905c",
    lower: "#c1905c",
    upperShade: "#9d6f42",
    lowerShade: "#9d6f42",
    end: <Hand skin={skin} ink={ink} />,
    held: blade(19, "buddy-held"),
    heldFar: blade(57),
  },
  leg: {
    width: 7.4,
    upper: "#f4efe4",
    lower: "#f4efe4",
    upperShade: "#cfc6b4",
    lowerShade: "#cfc6b4",
    end: <Boot fill="#6f452a" shade="#4d2d1a" ink={ink} cuff="#8a5936" />,
    detail: <path d="M41 83.4H49" stroke={strap} strokeWidth="1.7" />,
  },
  collar: (
    <>
      <path d="M33.4 54.6C38 60 45 62.2 52 62.2 59.6 62 66 59.6 70 54.4 73 57 73 61.4 70 64.4 64 68.6 59.4 69.6 56.4 74 54 70 50.4 69.6 47 73.4 44 69.6 37.4 68.4 33 64.6 30 61 30.4 57 33.4 54.6Z" fill={cloak} />
      <path d="M32.4 60C38 65.4 46 67.2 52 67 60 66.8 66.4 65 71 60.4 71.6 62.4 70.6 63.8 69.4 64.6 63.6 68.2 59.4 68.8 56.3 72.4 54 69 50.2 68.6 46.8 71.8 43.8 68.6 37.6 67.4 33.6 64 32.4 63 32 61.4 32.4 60Z" fill={cloakShade} stroke="none" />
      <path d="M35.6 58.4Q42 63.4 50 64" stroke={cloakLight} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="54.4" cy="64.6" r="2" fill="#d8b25a" strokeWidth="1.2" />
    </>
  ),
  hairBack: <path d="M27.4 33C24 14 36 3.4 52 3.6 68 3.8 78 14 75.4 31L70 40H34Z" fill="#2b1d18" />,
  hair: (
    <>
      <path d="M30 26C29.6 31 30.4 34 32 36.6L35.8 35 36.6 24Z" fill="#6a5040" strokeWidth="1.2" />
      <path
        d={locks([[28.6, 27], [27, 24], [30, 14], [31, 7], [40, 4.6], [42, -1], [49, 2.4], [56, -1.4], [60, 3.4], [69, 3.6], [69.4, 9], [77, 14], [75.6, 20], [77.6, 31], [71.4, 25], [71.6, 34.4], [66.4, 22], [62.4, 33.4], [56.6, 17.6], [50.6, 30], [51.4, 18], [42.4, 30.4], [43, 20], [35, 31], [35.4, 23]], 0.12, -0.08)}
        fill="#40291f"
      />
      <path d="M35 17C39 10.6 45 8 50.6 8.4 46 10 42 13 39.6 18Z" fill="#7a5540" stroke="none" />
      <path d="M59 8.4C65 9.4 69 13 71 18 67.4 14.6 64 12.6 60.6 12Z" fill="#7a5540" stroke="none" />
      <path d="M56.4 17.6Q54 12 49.6 9.6M66.2 21.4Q64.6 15.6 61.6 12.6" strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-spin" stroke="none">
      <g className="buddy-ring">
        <path d="M-6 64A57 57 0 0 1 104 50 62 48 0 0 0-6 64Z" fill="#f7faf4" />
        <path d="M0 59A56 56 0 0 1 98 47 62 50 0 0 0 0 59Z" fill="#9fb4ad" />
        <path d="M106 62A57 57 0 0 1-4 76 62 48 0 0 0 106 62Z" fill="#f7faf4" />
        <path d="M100 67A56 56 0 0 1 2 79 62 50 0 0 0 100 67Z" fill="#9fb4ad" />
      </g>
    </g>
  ),
};

export default art;
