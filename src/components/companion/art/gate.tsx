import { Hand, locks, type BuddyArt } from "../rig";

const ink = "#19130f";
const skin = "#f7d2b1";
const skinShade = "#dda581";
const coat = "#fbf8f1";
const coatShade = "#c3c9cf";

const phone = (
  <g transform="rotate(-14 41 80)">
    <rect x="37.4" y="76.6" width="7.4" height="12" rx="1.6" fill="#d8402f" strokeWidth="1.5" />
    <rect x="39" y="79.6" width="4.2" height="6.6" rx="0.6" fill="#ffd08a" stroke="none" />
    <path d="M42.6 76.6V73.6" strokeWidth="1.6" strokeLinecap="round" />
  </g>
);

const art: BuddyArt = {
  ink,
  skin,
  skinShade,
  blush: "#ec9478",
  ghosts: 4,
  eyes: { iris: "#a5642a", glow: "#f5b65c", pupil: "#231712", shape: "sharp", brow: "#2b2a27", browTilt: 0.6 },
  back: (
    <>
      <path d="M38 60C33 68 30.6 78 29.6 88.4 37 91.4 46 92 52 90.4 58 92 66 91.4 72 88 71 78 67.6 68 62.4 60Z" fill={coatShade} />
      <path d="M51.4 72V90" strokeWidth="1.3" />
    </>
  ),
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill="#68806b" />
      <path d="M46.6 57 52 63.6 57 57" fill={skin} strokeWidth="1.3" />
      <path d="M47.6 70.4H57M48 73.4H57.4" stroke="#4d6353" strokeWidth="1.3" />
    </>
  ),
  flap: (
    <>
      <path d="M39.6 57C44 55.4 47 56.4 47.4 58.6 49 68 47.6 79 45.4 88.6 40 88.8 35.6 88 32.4 86.4 34 76 36 66 39.6 57Z" fill={coat} />
      <path d="M39.4 62C37 70 35.4 78 34.6 86 36 86.6 37.6 87 39.4 87.2 40 78 40.4 70 42 62Z" fill={coatShade} stroke="none" />
      <path d="M61.4 57C58 55.6 56.4 56.8 56.6 59 57.4 68 58.6 79 61.6 88 65 87.6 68 86.4 70 84.8 68.4 75 65.6 65 61.4 57Z" fill={coat} />
      <path d="M46.8 58 44.4 66.4 48.4 69.4M57 58.4 59.8 66 56.8 69" strokeWidth="1.3" />
      <path d="M39 76.6 45.6 77.4 45 82.4" strokeWidth="1.2" />
    </>
  ),
  arm: {
    width: 7,
    upper: coat,
    lower: coat,
    upperShade: coatShade,
    lowerShade: coatShade,
    end: (
      <>
        <Hand skin={skin} ink={ink} />
        <path d="M36.4 71.4H44.8V74.6H36.4Z" fill={coat} strokeWidth="1.4" />
      </>
    ),
    heldFar: phone,
  },
  leg: {
    width: 6.8,
    upper: "#7b5a43",
    lower: "#7b5a43",
    upperShade: "#57402f",
    lowerShade: "#57402f",
    end: (
      <>
        <path d="M41.4 91.4H49.4C53 93 55 95.4 54.8 98.6H41.2C40.6 96 40.8 93.6 41.4 91.4Z" fill="#b99b77" strokeWidth="1.6" />
        <path d="M43 94.6 50.4 93.4M41.4 97H54.4" strokeWidth="1.2" />
      </>
    ),
  },
  hairBack: (
    <path
      d={locks([[31, 46], [23.6, 45], [27, 38], [20.6, 32], [26, 26], [20, 16], [29, 14], [30, 4], [40, 6], [46, -3], [54, 4], [66, -1], [68, 7], [78, 9], [76, 18], [81, 27], [75.6, 32], [77.4, 41], [71, 42]], 0.13, -0.06)}
      fill="#3a413c"
    />
  ),
  faceMarks: <path d="M46.6 52.4H46.8M50 53.4H50.2M57.4 53.4H57.6M61 52.2H61.2M53.8 53.8H54" stroke="#a2765a" strokeWidth="1.1" strokeLinecap="round" />,
  hair: (
    <>
      <path
        d={locks([[29.6, 33], [24, 21], [31, 14], [35, 5], [44, 6], [53, -1], [58, 5], [69, 4], [69.6, 11], [78, 18], [74, 23], [75.4, 36], [69.6, 25], [66, 33], [62, 21], [58.6, 32.6], [53.4, 20], [44, 32.6], [44.4, 21.4], [36.4, 32], [37, 23.6], [33, 38], [32, 28]], 0.13, -0.09)}
        fill="#505a52"
      />
      <path d="M36 17C39 12 45 9.6 51 10 46 12 42 15 40.6 19.6ZM60 10C65 11 69 14.6 70.6 19 67 15.6 63.6 14.4 61 14.4Z" fill="#8b998b" stroke="none" />
      <path d="M44 20.6Q47 15.6 52 13.6M62 20.6Q61.6 16.4 59 13.6" strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-leap" stroke="none">
      <path d="M-14 26H22V29H-14ZM74 40H118V42.4H74ZM-8 66H28V68H-8ZM70 80H108V83H70Z" fill="#ff9238" />
      <path d="M-4 34H16V35.6H-4ZM82 22H112V24H82ZM76 60H96V62H76Z" fill="#8fd6b8" />
    </g>
  ),
};

export default art;
