import type { BuddyArt } from "../rig";
import base from "./pirate";

/** Coral: the captain after a night on the reef. Tentacles for hair, a shell for a hat. */
const ink = "#142334";
const sea = "#59b8ae";
const shade = "#37877f";
const coral = "#f2745f";
const lock = (d: string) => <><path d={d} stroke={ink} strokeWidth="11" strokeLinecap="round" /><path d={d} stroke={coral} strokeWidth="7.600" strokeLinecap="round" /></>;

const art: BuddyArt = {
  ...base,
  ink,
  skin: sea,
  skinShade: shade,
  ear: false,
  eyes: { iris: "#f3c64b", glow: "#fff1b0", pupil: ink, shape: "open", brow: "#b5402f", browTilt: 0.600 },
  back: <path d="M38 58C28 68 22 80 18 94L30 88 38 96 48 89 58 96 68 88 80 93C78 80 72 68 63 58Z" fill="#6b3f86" />,
  arm: { ...base.arm, upper: "#6b3f86", lower: sea, upperShade: "#4c2a63", lowerShade: shade, end: <path d="M36 72H45L47 78 43 83 40 79 36 83 34 77Z" fill={sea} strokeWidth="1.500" /> },
  hairBack: <>{lock("M34 26C18 30 14 44 22 56")}{lock("M70 26C88 30 90 44 82 56")}{lock("M44 24C28 40 26 56 34 64")}</>,
  faceMarks: <g fill="#d9fff0" stroke="none"><circle cx="36" cy="45" r="1.300" /><circle cx="39.500" cy="48" r="1.100" /><circle cx="70" cy="44" r="1.200" /></g>,
  hair: (
    <>
      {lock("M36 18C30 24 30 32 33 36")}{lock("M68 18C74 23 74 30 71 35")}
      <path d="M24 17C28-4 40-14 52-14 64-14 76-4 80 17 62 25 42 25 24 17Z" fill="#fbe3c0" />
      <path d="M52-13V21M42-11 34 19M62-11 70 19" stroke="#d59a6a" strokeWidth="1.800" />
      <circle cx="52" cy="17" r="3.400" fill="#fff" strokeWidth="1.300" />
    </>
  ),
};
export default art;
