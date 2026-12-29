import type { BuddyArt } from "../rig";
import base from "./sword";

/** Prism: armor grown out of blue and amber crystal. */
const ink = "#123047";
const ice = "#bfeaf6";
const blue = "#5fb0d8";
const amber = "#f5a53a";
const plate = <path d="M33 56 40 51 48 56 46 66 38 68 33 63Z" fill={ice} strokeWidth="1.500" />;

const art: BuddyArt = {
  ...base,
  ink,
  eyes: { ...base.eyes, iris: "#d9761a", glow: "#ffe09a", pupil: ink },
  back: (
    <>
      <path d="M38 60 18 44 24 66 10 72 28 80 24 96 44 88ZM64 60 86 44 80 66 94 72 76 80 80 96 58 88Z" fill={blue} />
      <path d="M38 60 24 66 28 80ZM64 60 80 66 76 80Z" fill={ice} strokeWidth="1.200" />
    </>
  ),
  torso: (
    <>
      <path d="M38 57 51 54 64 57 66 73 51 84 36 73Z" fill={blue} />
      <path d="M38 57 51 54V84L36 73Z" fill={ice} strokeWidth="1.200" />
      <path d="M51 61 57 68 51 76 45 68Z" fill={amber} strokeWidth="1.400" />
    </>
  ),
  flap: <path d="M38 77 51 82 65 77 69 90 58 87 51 94 44 87 33 90Z" fill={ice} />,
  arm: { ...base.arm, upper: blue, lower: ice, upperShade: "#3d86ae", lowerShade: blue, detail: plate },
  leg: { ...base.leg, upper: blue, lower: ice, upperShade: "#3d86ae", lowerShade: blue, end: <path d="M40 88 50 87 51 93 57 98.600H40Z" fill={blue} strokeWidth="1.600" /> },
  collar: undefined,
  hairBack: <path d="M29 40 24 18 38 3 52 0 67 3 80 18 75 40Z" fill={blue} />,
  hair: (
    <>
      <path d="M28 34 25 17 39 4 52 1 66 4 79 17 75 34 66 22 52 27 38 22Z" fill={ice} />
      <path d="M52 27 45 8 52-18 59 8Z" fill={amber} />
      <path d="M36 9 27-7 43 4ZM68 9 78-7 61 4Z" fill={blue} />
      <path d="M33 18 41 9M71 18 64 9" stroke="#fff" strokeWidth="1.800" strokeLinecap="round" />
    </>
  ),
};
export default art;
