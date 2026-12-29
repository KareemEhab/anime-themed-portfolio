import { Hand, type BuddyArt } from "../rig";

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
  eyes: { iris: "#3f8f6d", glow: "#a8e6c4", pupil: "#231712", shape: "open", brow: "#a34a1c", browTilt: 0.2 },
  back: (
    <>
      <path d="M38 60C33 68 30.6 78 29.6 88.4 37 91.4 46 92 52 90.4 58 92 66 91.4 72 88 71 78 67.6 68 62.4 60Z" fill={coatShade} />
      <path d="M51.4 72V90" strokeWidth="1.3" />
    </>
  ),
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill="#d9693a" />
      <path d="M40.6 60 39.4 80C42 81 44 81.2 46 81.4L45 60Z" fill="#a8481f" stroke="none" />
      <path d="M43 60H59L60 81H42Z" fill="#fbf8f1" strokeWidth="1.3" /><path d="M46 66V71M49 65V71M52 66V71" stroke="#2f8f98" strokeWidth="1.9" strokeLinecap="round" />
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
  hairBack: <><circle cx="42" cy="-4" r="11" fill="#b9501c" /><path d="M29 36C24 14 36 3 52 3 68 3 80 14 75 36L70 44H34Z" fill="#8f3a12" /></>,
  faceMarks: <g stroke={ink} strokeWidth="1.5"><circle cx="45.5" cy="37.4" r="8" /><circle cx="63" cy="37.4" r="7.4" /><path d="M53.5 36.4H55.6" /></g>,
  hair: (
    <>
      <path d="M29 35C24 14 37 3 52 3 68 3 80 13 75 35 72 28 68 21 62 17 55 24 42 25 35 24 32 28 30 32 29 35Z" fill="#d9692a" />
      <path d="M37 13C42 8 49 7 55 8" stroke="#f5a765" strokeWidth="2.2" strokeLinecap="round" /><path d="M29-10 56 3" stroke="#2f8f98" strokeWidth="3" strokeLinecap="round" />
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
