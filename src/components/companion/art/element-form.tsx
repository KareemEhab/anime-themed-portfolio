import type { BuddyArt } from "../rig";
import base from "./element";

/** Quarta: one body made of cloud, water, stone and fire. */
const ink = "#1c2a28";
const art: BuddyArt = {
  ...base,
  skin: "#f7f1da",
  skinShade: "#cfd8c8",
  blush: undefined,
  ear: false,
  eyes: { iris: "#e2683a", glow: "#ffd27a", pupil: ink, shape: "sharp", brow: "#7d9a4a", browTilt: 0.6 },
  back: <path d="M42 58C20 50 4 60-2 44-10 62 6 74 20 72 8 82-6 78-10 90 10 100 34 90 46 74Z" fill="#4fa6c4" />,
  torso: (
    <>
      <path d="M39 56C47 53 55 53 63 56L66 72 60 84H42L36 72Z" fill="#8c8a78" />
      <path d="M39 57 36 72 42 84 47 83 44 70Z" fill="#656455" stroke="none" />
      <path d="M51 60C58 66 60 72 51 79 42 72 44 66 51 60Z" fill="#ffd27a" strokeWidth="1.4" />
    </>
  ),
  arm: { width: 7.6, upper: "#4fa6c4", lower: "#8fd6e8", upperShade: "#2f7f9e", lowerShade: "#4fa6c4", end: <path d="M35 72H46L48 79 44 85 40 81 36 85 33 78Z" fill="#d2f3fb" strokeWidth="1.5" /> },
  leg: { width: 8.4, upper: "#8c8a78", lower: "#7d9a4a", upperShade: "#656455", lowerShade: "#566f30", end: <path d="M39 90H51L57 98.6H37Z" fill="#656455" strokeWidth="1.6" /> },
  hairBack: <path d="M30 40C16 34 20 18 28 16 24 2 34-6 38-20 46-12 48-8 50-2 54-14 60-22 70-28 68-14 74-6 78 4 84 14 86 30 74 40Z" fill="#e2683a" />,
  hair: (
    <>
      <path d="M33 26C28 14 38 8 40-6 48 2 48 8 52 12 56 2 62-4 67-12 66 2 76 12 71 27 62 20 42 20 33 26Z" fill="#ffd27a" />
      <path d="M26 34C18 28 24 18 33 21 36 13 48 13 51 19 56 12 68 14 69 21 79 19 83 30 75 34 70 38 62 34 60 30 54 35 46 34 43 30 38 36 31 37 26 34Z" fill="#fff" />
    </>
  ),
};
export default art;
