import { Hand, Smoke, type BuddyArt } from "../rig";

const ink = "#2a1510";

const art: BuddyArt = {
  ink,
  skin: "#e0ab80",
  skinShade: "#bd835a",
  blush: "#f58c66",
  ghosts: 2,
  eyes: { iris: "#7b4fa0", glow: "#dcb8f2", pupil: "#22132e", shape: "sharp", brow: ink, browTilt: 0.6 },
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill="#5b3a72" />
      <path d="M40.6 60 39.4 80C42 81 44 81.2 46 81.4L45 60Z" fill="#40264f" stroke="none" />
      <path d="M41 58 60 76" stroke="#f0d08a" strokeWidth="3.400" /><path d="M39 74Q51 78 62.400 74V78.600Q51 82 38.600 78.600Z" fill="#b03a4a" />
    </>
  ),
  arm: { width: 6.600, upper: "#5b3a72", lower: "#f7efdc", upperShade: "#40264f", lowerShade: "#d3c5a4", end: <Hand skin="#e0ab80" ink={ink} /> },
  leg: { width: 7.200, upper: "#40264f", lower: "#f7efdc", upperShade: "#2e1a3a", lowerShade: "#d3c5a4", end: <path d="M41 91.600H49.400C53 93.400 55 95.600 54.800 98.600H41.200Z" fill="#5b3a72" strokeWidth="1.600" /> },
  collar: <path d="M35 54C42 62 60 62 68 54L70 62C60 69 44 69 34 62Z" fill="#b03a4a" />,
  hairBack: <path d="M26 42C16 18 32-4 52-5 73-4 87 18 77 42L71 50H32Z" fill="#40264f" />,
  hair: (
    <>
      <path d="M34 30C36 20 44 14 52 14 61 14 69 20 71 30L62 24 56 30 48 22 42 30Z" fill="#2a1d2e" />
      <path d="M27 42C18 17 34-3 52-4 71-3 85 17 76 42L71 38C74 24 65 13 52 13 40 13 30 24 33 40Z" fill="#5b3a72" />
      <path d="M52-4 46 5 52 12 58 5Z" fill="#f0d08a" strokeWidth="1.400" />
    </>
  ),
  overlay: <Smoke className="buddy-smoke-main" fill="#fffaf0" shade="#e3d5bd" ink={ink} />,
  decoy: (
    <svg className="buddy-svg buddy-log" viewBox="0 0 100 100" aria-hidden="true" fill="none" strokeLinejoin="round" stroke={ink} strokeWidth="2">
      <path d="M30 14H70V84C70 92 30 92 30 84Z" fill="#9a6235" />
      <path d="M30 16H40V89C34 88 30 86.4 30 84Z" fill="#6f4222" stroke="none" />
      <path d="M48 26V52M58 32V70M46 62V80M62 78V84" stroke="#6f4222" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M70 44 84 36 88 42 70 56Z" fill="#9a6235" />
      <ellipse cx="86" cy="39" rx="2.6" ry="4" transform="rotate(-30 86 39)" fill="#efcf97" strokeWidth="1.5" />
      <ellipse cx="50" cy="14" rx="20" ry="7.4" fill="#efcf97" />
      <path d="M50 10.4C58 10.4 62 12 62 14S57 17.8 50 17.8 40 16 40 14 44 12 49 12.4 54 14.6 50 14.8" stroke="#b67f45" strokeWidth="1.4" />
    </svg>
  ),
  back: (
    <>
      <path d="M20 34 44 60 24 92 4 64Z" fill="#f7efdc" /><path d="M20 34 24 92M4 64 44 60" stroke="#b03a4a" strokeWidth="2" />
      <path d="M24 92C16 98 28 102 18 108" stroke="#b03a4a" strokeWidth="2.400" strokeLinecap="round" />
    </>
  ),
};

export default art;
