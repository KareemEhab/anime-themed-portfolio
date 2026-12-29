import { locks, type BuddyArt } from "../rig";
import base from "./note";

/** Vesper: a moth of ink with wings folded from written pages. */
const ink = "#160f1c";
const page = "#f3ead2";
const wine = "#8f2440";
const wing = (
  <g className="buddy-wing">
    <path d="M47 62C34 34 10 14-16 14-20 34-6 52 18 58 2 64-2 82 8 94 28 92 42 78 47 62Z" fill={page} />
    <path d="M-6 24C10 28 24 38 34 50M-6 33C8 36 18 42 27 50M10 66C20 66 30 65 38 62M12 76C22 75 30 71 37 66" stroke="#8b7c68" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="6" cy="42" r="5.4" fill={wine} /><circle cx="6" cy="42" r="2" fill={page} stroke="none" />
  </g>
);

const art: BuddyArt = {
  ...base,
  ink,
  skin: "#4a3b57",
  skinShade: "#33273f",
  eyes: { iris: "#ffcf6b", glow: "#fff1c4", pupil: "#3b0d1c", shape: "round", brow: ink, white: wine },
  back: <><g transform="translate(108 0) scale(-1 1)">{wing}</g>{wing}</>,
  torso: (
    <>
      <path d="M40 56C48 53 55 53 62 56L64 74 52 86 38 74Z" fill="#4a3b57" />
      <path d="M39 64Q51 69 63 64M39 71Q51 76 63 71M43 78Q51 82 59 78" stroke={page} strokeWidth="1.8" />
    </>
  ),
  flap: undefined,
  collar: <path d={locks([[36, 56], [30, 62], [38, 62], [37, 70], [45, 65], [51, 73], [57, 65], [65, 70], [64, 62], [72, 61], [66, 55]], 0.1, -0.08)} fill={page} />,
  hairBack: undefined,
  mouths: { normal: <path d="M51 48Q55 50.500 59 48" stroke={page} strokeWidth="1.6" strokeLinecap="round" /> },
  faceMarks: undefined,
  hair: (
    <>
      <path d={locks([[29, 32], [25, 20], [33, 13], [38, 5], [51, 8], [65, 4], [70, 13], [78, 20], [74, 32], [64, 21], [52, 26], [39, 21]], 0.12, -0.06)} fill="#271c31" />
      <path d="M43 9C38-4 29-12 17-14M61 9C66-4 75-12 87-14" strokeWidth="3" strokeLinecap="round" />
      <path d="M36-2 27 0M31-7 22-5M68-2 77 0M73-7 82-5" stroke={wine} strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
};
export default art;
