import type { BuddyArt } from "../rig";
import base from "./gate";

/** Pendula: a time diver in a brass suit with a clock on the chest. */
const ink = "#1b1410";
const brass = "#c98f3c";
const shade = "#8f5f22";
const glass = "#8fd6b8";

const art: BuddyArt = {
  ...base,
  ink,
  back: <><rect x="28" y="56" width="13" height="28" rx="6" fill={shade} /><rect x="61" y="56" width="13" height="28" rx="6" fill={shade} /><path d="M34 56C28 44 26 40 28 34" strokeWidth="3.4" /></>,
  torso: (
    <>
      <path d="M38 56.500C47 54 55 54 63 56.500L65 80C55 84 46 84 36 80Z" fill={brass} />
      <path d="M38 58 36 80 43 82 43 58Z" fill={shade} stroke="none" />
      <circle cx="52" cy="69" r="9" fill="#fff4da" /><path d="M52 63V69L56 72" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M52 61.500V62.500M59.500 69H58.500M52 76.500V75.500M44.500 69H45.500" strokeWidth="1.4" />
    </>
  ),
  flap: undefined,
  arm: { ...base.arm, upper: brass, lower: shade, upperShade: shade, lowerShade: "#6d4617", heldFar: undefined },
  leg: { width: 7.6, upper: brass, lower: shade, upperShade: shade, lowerShade: "#6d4617", end: <path d="M39 90H51L57 98.600H38Z" fill={shade} strokeWidth="1.6" /> },
  collar: <path d="M33 54Q51 63 70 54L71 60Q51 70 32 60Z" fill={brass} />,
  hair: (
    <>
      {base.hair}
      <path d="M51-3C27-3 19 13 21 31 22 49 34 60 52 60 70 60 82 49 82 31 83 13 75-3 51-3Z" fill={glass} fillOpacity="0.22" stroke={ink} strokeWidth="5" />
      <path d="M51-3C27-3 19 13 21 31 22 49 34 60 52 60 70 60 82 49 82 31 83 13 75-3 51-3Z" stroke={brass} strokeWidth="2.600" />
      <path d="M29 25C30 14 36 7 44 5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M51-4V-13" strokeWidth="2.400" /><circle cx="51" cy="-15" r="3.600" fill="#ff9238" />
    </>
  ),
};
export default art;
