import { locks, type BuddyArt } from "../rig";
import base from "./ninja";

/** Gale: a storm heron. The arms are wings and the hair is a crest. */
const ink = "#152a38";
const feather = "#e9f3f4";
const slate = "#6f93a6";
const teal = "#1f7f8c";
const wing = <path d="M36 60 46 60 47 80 43 90 40 82 36 92 34 82 28 88 31 74Z" fill={feather} strokeWidth="1.500" />;

const art: BuddyArt = {
  ...base,
  ink,
  skin: feather,
  skinShade: "#bcd1d6",
  blush: undefined,
  ear: false,
  eyes: { iris: "#f0b429", glow: "#ffe89a", pupil: ink, shape: "sharp", brow: teal, browTilt: 1.500 },
  back: <path d="M40 70 14 78 26 82 10 92 32 90 28 100 48 86Z" fill={slate} />,
  torso: (
    <>
      <path d="M39 57C47 54 55 54 62 57L64 76 51 85 37 76Z" fill={feather} />
      <path d="M44 60 51 66 58 60M43 67 51 73 59 67M45 74 51 79 57 74" stroke={slate} strokeWidth="1.500" strokeLinecap="round" />
    </>
  ),
  arm: { width: 6, upper: feather, lower: slate, upperShade: slate, lowerShade: teal, end: wing },
  leg: { width: 4, upper: slate, lower: "#e79a3b", upperShade: teal, lowerShade: "#b56f1c", end: <path d="M43 91 57 97 46 96 50 99H40L42 95Z" fill="#e79a3b" strokeWidth="1.300" /> },
  collar: <path d={locks([[37, 55], [31, 61], [39, 62], [41, 69], [47, 64], [52, 71], [57, 64], [64, 68], [64, 61], [71, 59], [66, 54]], 0.1, -0.06)} fill={teal} />,
  tail: undefined,
  hairBack: <path d={locks([[34, 28], [16, 30], [22, 22], [-2, 18], [18, 12], [2, 0], [28, 4], [40, 12]], 0.1, -0.05)} fill={teal} />,
  faceMarks: <path d="M50 43 62 43 77 49 58 51Z" fill="#e79a3b" strokeWidth="1.500" />,
  mouths: { normal: null, happy: <path d="M54 51 70 52 58 56Z" fill="#b56f1c" strokeWidth="1.300" />, surprised: <path d="M54 51 68 53 58 57Z" fill="#b56f1c" strokeWidth="1.300" />, dizzy: null },
  hair: <path d={locks([[29, 30], [25, 18], [34, 12], [37, 3], [50, 5], [62, 1], [69, 11], [77, 18], [73, 29], [63, 20], [52, 24], [40, 20]], 0.12, -0.06)} fill={slate} />,
};
export default art;
