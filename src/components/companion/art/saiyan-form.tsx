import { locks, type BuddyArt } from "../rig";
import base from "./saiyan";

/** Comet: long night sky hair with stars in it, and a ring around the waist. */
const ink = "#120f2b";
const night = "#33358a";
const violet = "#6a4bc4";
const ice = "#a8f0ff";
const star = (x: number, y: number, r: number) => <path key={`${x}${y}`} d={`M${x} ${y - r}L${x + r * 0.300} ${y - r * 0.300} ${x + r} ${y} ${x + r * 0.300} ${y + r * 0.300} ${x} ${y + r} ${x - r * 0.300} ${y + r * 0.300} ${x - r} ${y} ${x - r * 0.300} ${y - r * 0.300}Z`} fill="#fff" stroke="none" />;

const art: BuddyArt = {
  ...base,
  ink,
  eyes: { iris: "#36b8d8", glow: ice, pupil: ink, shape: "open", brow: night, browTilt: 1.600 },
  back: (
    <>
      <path d="M44 20C14 26-12 44-34 76-14 68-6 70-22 92 4 82 24 76 44 60Z" fill={violet} />
      <path d="M42 30C18 38-2 52-14 70 6 62 24 56 42 52Z" fill={night} stroke="none" />
      {[star(-4, 62, 4), star(14, 46, 3), star(18, 66, 3.500)]}
    </>
  ),
  torso: (
    <>
      <path d="M40 56.500C47 55 55 55 61 56.500L63 80.400C55 82.800 46 82.800 39 80.400Z" fill={night} />
      <path d="M44 56 52 68 59 56Z" fill={base.skin} strokeWidth="1.400" />
      <ellipse cx="51" cy="77" rx="19" ry="4.600" stroke={ink} strokeWidth="4.600" /><ellipse cx="51" cy="77" rx="19" ry="4.600" stroke={ice} strokeWidth="2.400" />
    </>
  ),
  flap: undefined,
  arm: { ...base.arm, upper: base.skin, upperShade: base.skinShade, detail: <path d="M35 57C38 54 44 54 46 57L45 63H36Z" fill={night} strokeWidth="1.500" /> },
  leg: { ...base.leg, upper: night, lower: night, upperShade: "#222462", lowerShade: "#222462" },
  collar: undefined,
  hairBack: undefined,
  hair: (
    <>
      <path d={locks([[31, 38], [22, 34], [27, 24], [20, 14], [33, 9], [44, -2], [58, 1], [72, 4], [79, 16], [75, 27], [68, 19], [58, 24], [50, 17], [41, 27], [35, 22]], 0.140, -0.060)} fill={violet} />
      <path d="M36 14C44 5 56 4 68 9" stroke={ice} strokeWidth="2.200" strokeLinecap="round" />
      {[star(36, 19, 2.600), star(62, 12, 3)]}
      {star(53, 28, 4)}
    </>
  ),
};
export default art;
