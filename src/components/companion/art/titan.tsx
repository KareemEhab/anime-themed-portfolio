import { Boot, Hand, type BuddyArt } from "../rig";

const ink = "#1d1713";

const art: BuddyArt = {
  ink,
  skin: "#d9a077",
  skinShade: "#b87b55",
  blush: "#d9785c",
  ghosts: 0,
  eyes: { iris: "#7a5a2c", glow: "#e0b566", pupil: ink, shape: "open", brow: "#8a3a1c", browTilt: 0.8 },
  back: (
    <>
      <path d="M37 58C30 68 28 80 28 92 36 94 44 93 50 91 58 93 66 94 74 91 74 79 70 67 63 58Z" fill="#b87f1f" />
      <circle cx="30" cy="70" r="9" stroke="#8a5a34" strokeWidth="5" /><circle cx="30" cy="70" r="9" stroke="#d8b071" strokeWidth="2" />
    </>
  ),
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill="#e9b23c" />
      <path d="M40.6 60 39.4 80C42 81 44 81.2 46 81.4L45 60Z" fill="#b87f1f" stroke="none" />
      <path d="M51.6 56V82" strokeWidth="1.3" /><path d="M55 62H55.2M55 68H55.2M55 74H55.2" stroke="#5a3518" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  arm: {
    width: 6.6, upper: "#e9b23c", lower: "#e9b23c", upperShade: "#b87f1f", lowerShade: "#b87f1f",
    end: <><Hand skin="#8a5a34" ink={ink} /><path d="M36.6 70.6H44.6V74H36.6Z" fill="#5a3518" strokeWidth="1.3" /></>,
    held: (<g className="buddy-held"><path d="M40.5 76V94" stroke="#8a5a34" strokeWidth="3" strokeLinecap="round" /><path d="M31 95C36 89 45 89 51 94L41 93Z" fill="#c9d2d2" strokeWidth="1.3" /></g>),
    heldFar: (<g className="buddy-held"><path d="M40.5 76V94" stroke="#8a5a34" strokeWidth="3" strokeLinecap="round" /><path d="M31 95C36 89 45 89 51 94L41 93Z" fill="#c9d2d2" strokeWidth="1.3" /></g>),
  },
  leg: { width: 7.4, upper: "#40586b", lower: "#40586b", upperShade: "#2b3d4c", lowerShade: "#2b3d4c", end: <Boot fill="#8a5a34" shade="#5a3518" ink={ink} cuff="#e9b23c" /> },
  collar: <path d="M36 55C42 61 60 61 67 55L69 61C60 68 44 68 35 61Z" fill="#c4503a" />,
  hairBack: (
    <>
      <path d="M28 34C24 14 36 4 52 4 68 4 79 14 75 32L70 40H34Z" fill="#8a3a1c" />
      <path d="M30 34C20 38 18 48 22 54 16 58 18 68 26 72 28 66 32 62 30 56 36 50 36 42 34 38Z" fill="#c25a2a" />
      <path d="M21 54 31 57" stroke="#e9b23c" strokeWidth="2.6" />
    </>
  ),
  hair: (
    <>
      <path d="M29 33C25 14 38 3 52 3 67 3 79 13 74 33 70 27 66 22 60 19 52 26 40 26 35 25 33 28 31 31 29 33Z" fill="#c25a2a" />
      <path d="M28 18C40 10 63 10 76 18L75 23C62 16 41 16 28 23Z" fill="#5a3518" />
      <circle cx="43" cy="15" r="6.6" fill="#a9dbe0" /><circle cx="61" cy="15" r="6.6" fill="#a9dbe0" /><path d="M40 13Q42 10.6 45 11M58 13Q60 10.6 63 11" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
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
