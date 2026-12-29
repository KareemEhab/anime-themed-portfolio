import { Hand, Smoke, locks, type BuddyArt } from "../rig";

const ink = "#2a1510";
const skin = "#fdd3a4";
const skinShade = "#eda673";
const orange = "#f4661b";
const orangeShade = "#c2430c";
const night = "#2b3350";
const nightShade = "#1b2138";
const gold = "#ffd93b";
const goldShade = "#eda51f";

const art: BuddyArt = {
  ink,
  skin,
  skinShade,
  blush: "#f58c66",
  ghosts: 2,
  eyes: { iris: "#2277c9", glow: "#8fd8ff", pupil: "#122344", shape: "open", brow: "#b9701a", browTilt: 1 },
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill={orange} />
      <path d="M40.6 62 39.6 79.6C42 80.4 44 80.8 46 81L45.4 64Z" fill={orangeShade} stroke="none" />
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L61.4 66.4C55 69 46.4 69 40 66.4Z" fill={night} />
      <path d="M52 58V81.4" strokeWidth="1.3" />
      <path d="M38.8 78.4Q51 81.6 62.8 78.4L63 81Q51 84.4 38.6 81Z" fill={night} strokeWidth="1.3" />
    </>
  ),
  arm: {
    width: 6.8,
    upper: orange,
    lower: orange,
    upperShade: orangeShade,
    lowerShade: orangeShade,
    end: (
      <>
        <Hand skin={skin} ink={ink} />
        <path d="M36.6 71.2H44.6V74.2H36.6Z" fill={night} strokeWidth="1.4" />
      </>
    ),
  },
  leg: {
    width: 7.4,
    upper: orange,
    lower: orange,
    upperShade: orangeShade,
    lowerShade: orangeShade,
    end: (
      <>
        <path d="M41.4 91.8H49.2C53 93.4 55 95.6 54.8 98.6H41.2C40.6 96 40.8 94 41.4 91.8Z" fill={skin} strokeWidth="1.6" />
        <path d="M41.2 92 46 91.8 47.4 98H41.2C40.8 96 40.8 94 41.2 92ZM49.6 92.4 52 98M41.4 97.4H54.6" fill="#31508a" strokeWidth="1.5" />
      </>
    ),
    detail: <path d="M41 82.4 49 81.4M41 84.4 49 83.4" stroke="#f6efe0" strokeWidth="1.6" />,
  },
  collar: (
    <>
      <path d="M36.4 55C36 60 38 63.6 42 65.6 48 67.6 56 67.6 61 65.4 65 63 66.6 59 66 54.4 60 59.6 44 60 36.4 55Z" fill={night} />
      <path d="M38.4 61C43 64.6 58 64.8 64.4 60.4 63 63.4 61.4 64.6 60 65 55 66.8 48 66.8 43 65 40.6 64 39 62.6 38.4 61Z" fill={nightShade} stroke="none" />
      <path d="M52 59.4V70" stroke="#f0d08a" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  tail: (
    <>
      <path d="M31 24C22 23 14 26 6 22.6 7 27 5.4 30 2 32 12 33.6 22 31.4 31 29Z" fill="#27457f" />
      <path d="M31 27C24 31 20 37 12 38.6 15 41 15.4 44 14 47.4 22 44 28 38 32 31Z" fill="#1b3260" />
    </>
  ),
  hairBack: (
    <path
      d={locks([[31, 41], [20, 41], [26.4, 34], [13, 28.6], [24.6, 24], [12, 12.6], [27, 14], [22, -1.6], [35.6, 5.6], [39, -10], [47.6, 2], [57, -12], [60.4, 2], [74, -6.4], [72, 8], [87, 5.6], [77, 18], [90, 24], [77, 28], [83, 37.6], [73, 39]], 0.12, -0.05)}
      fill={goldShade}
    />
  ),
  faceMarks: (
    <path
      d="M33.6 41.8 40 43.2M33.6 45.4 39.8 45.4M35 49 40.4 47.6M73 41.4 67.6 43M72 45.2 67.4 45.2M70 48.8 66.4 47.4"
      stroke="#a3592c"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  ),
  hair: (
    <>
      <path
        d={locks([[29, 25], [17.6, 21], [27.6, 16.4], [22, 6], [34, 9.6], [36, -3], [45, 5.6], [52, -7.6], [57.4, 5], [68, -2.6], [68.6, 9], [81, 8.6], [74.6, 18], [83.6, 23], [74.6, 26], [66, 23], [51, 21], [36, 23]], 0.13, -0.07)}
        fill={gold}
      />
      <path d="M36.4 12.6 38 3.6 44 10.6ZM50.4 9 52.6 0 56.4 9.6ZM63.6 10 68 3.4 67.6 12.6Z" fill="#fff0a0" stroke="none" />
      <path d="M32 18Q36 13.4 41 12.6M47 14Q49 10.6 51 9M60 12Q62.4 11.6 64.6 13.6" stroke={goldShade} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30 27 28.6 39 34.4 32.6ZM73.6 27 74.4 37.6 69.6 32Z" fill={gold} strokeWidth="1.4" />
      <path d="M28.4 21.4C40 16.8 63 16.6 74.6 21L74.4 29.6C62 26 41 26.2 28.6 30Z" fill="#27457f" />
      <path d="M29.6 26.6C41 23 62 23 73.6 26.4L73.6 28.6C62 25.2 41 25.4 29.4 29Z" fill="#1b3260" stroke="none" />
      <rect x="42" y="16.8" width="24" height="10.4" rx="2.4" fill="#d9e1e8" />
      <path d="M44 25.2H64" stroke="#97a5b3" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M54 17.9C57.6 19.4 58.4 22.4 54 25 49.6 22.4 50.4 19.4 54 17.9ZM54 20V26.2M54 22.8 56 21.4M54 22.8 52 21.4" stroke="#33465c" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M44.4 19.2V19.4M63.8 19.2V19.4" stroke="#6b7c8d" strokeWidth="1.5" strokeLinecap="round" />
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
};

export default art;
