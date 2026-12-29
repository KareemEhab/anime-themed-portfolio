import { locks, type BuddyArt } from "../rig";

const ink = "#0d0914";
const skin = "#d3dbe8";
const skinShade = "#9dabc4";
const rim = "#8c7fb8";

/** Feathers fan out from the wing bone: x, y, length, width, angle. */
const feather = (x: number, y: number, length: number, width: number, angle: number) => (
  <g key={`${x} ${y} ${angle}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path d={`M0 0C${width} ${length * 0.24} ${width * 1.05} ${length * 0.72} ${width * 0.12} ${length}C${-width * 0.8} ${length * 0.78} ${-width} ${length * 0.26} 0 0Z`} />
    <path d={`M0 ${length * 0.3}V${length * 0.84}`} stroke={rim} strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
  </g>
);
const wing = (
  <>
    <g fill="#2f2744">
      {feather(-8, 28, 40, 9.1, 78)}
      {feather(-5, 29, 45, 9.4, 58)}
      {feather(0, 31, 46, 9.7, 40)}
      {feather(7, 35, 44, 9.7, 25)}
      {feather(15, 40, 39, 9.4, 14)}
      {feather(24, 46, 32, 9.1, 6)}
      {feather(33, 52, 25, 8.5, 0)}
    </g>
    <g fill="#483d69">
      {feather(-6, 27, 22, 8.0, 70)}
      {feather(0, 30, 24, 8.2, 46)}
      {feather(8, 34, 23, 8.2, 28)}
      {feather(17, 40, 20, 8.0, 14)}
      {feather(26, 46, 17, 7.7, 6)}
    </g>
    <path d="M47 64C40 50 26 44 14 32 6 24-6 20-13 26-15 31-9 34-3 33 6 36 14 46 26 53 34 58 40 63 47 64Z" fill="#6f6299" />
    <path d="M40 53C32 46 22 41 13 32.6 8 28-1 24.4-8 26" stroke="#a99cd6" strokeWidth="1.5" strokeLinecap="round" />
  </>
);

const teeth = (open: boolean) => (
  <>
    <path
      d={open ? "M38 43.4C46 47.6 60 47.4 69 42.6 69.4 50 63 54 54 54 45 54 38.6 50.6 38 43.4Z" : "M37 43C45 47 61 47 70 42.4 68.4 48.4 62 51.2 54 51.2 46 51.2 39.2 49 37 43Z"}
      fill="#f8f4e6"
      strokeWidth="1.6"
    />
    {open && <path d="M42 49.6C48 51.4 60 51.4 65.6 49 62.6 52.4 58.6 53.2 54 53.2 48.6 53.2 44.6 52 42 49.6Z" fill="#b6283d" stroke="none" />}
    <path d="M42.6 45.6V49M46.6 46.6V50M50.6 47V50.6M54.8 47V50.8M59 46.6V50.4M63 45.8V49.4M66.4 44.6V47.4" strokeWidth="0.95" />
  </>
);

const claws = (
  <g fill={skin} strokeWidth="1.5">
    <path d="M37.4 74.4H43.6L44.6 78 43.2 82.4 41.8 79 40.4 83.4 39 79 37 81.8 36.4 77.6Z" />
  </g>
);

const art: BuddyArt = {
  ink,
  skin,
  skinShade,
  ghosts: 0,
  ear: false,
  eyes: { iris: "#d3213a", glow: "#ff6a5e", pupil: "#3a0510", shape: "round", brow: ink, white: "#ffe25a" },
  back: (
    <>
      <g transform="translate(108 0) scale(-1 1)">
        <g className="buddy-wing">{wing}</g>
      </g>
      <g className="buddy-wing">{wing}</g>
    </>
  ),
  torso: (
    <>
      <path d="M42 56.5C47 55 55 55 59.6 56.5L58.6 70 61.6 80.4C55 82.8 46.5 82.8 40 80.4L43 70Z" fill="#4a4066" />
      <path d="M43 58 44 70 41.6 79.6C43 80.4 45 81 47 81.2L48 70 46.6 57Z" fill="#332b4a" stroke="none" />
      <path d="M50 57 51 66M54.6 57 53.6 66" stroke={rim} strokeWidth="1.1" />
      <path d="M42 73.4Q51 76.4 60 73.2" stroke="#cfc7b2" strokeWidth="2" />
      <circle cx="51.4" cy="75" r="2.3" fill="#e9e2cc" strokeWidth="1.2" />
      <path d="M50.4 75H50.6M52.2 75H52.4" stroke={ink} strokeWidth="1.3" strokeLinecap="round" />
    </>
  ),
  flap: (
    <>
      <path d="M57 77 63 78.6 65.6 90.6 58.6 88.6Z" fill="#17131d" stroke="#c9c2d8" strokeWidth="1.1" />
      <path d="M59.6 81.4 62.4 82.2M60.2 84 62.4 84.6" stroke="#f2efe6" strokeWidth="0.9" />
    </>
  ),
  arm: { width: 4.2, upper: "#4a4066", lower: skin, upperShade: "#332b4a", lowerShade: skinShade, end: claws },
  leg: {
    width: 4.6,
    upper: "#4a4066",
    lower: "#4a4066",
    upperShade: "#332b4a",
    lowerShade: "#332b4a",
    end: (
      <>
        <path d="M41.6 90.6H48.6L49 93.4 56 98.8H41.4C40.8 95.6 41 93 41.6 90.6Z" fill="#6d6194" strokeWidth="1.5" />
        <path d="M42 92.6H48.6" stroke="#cfc7b2" strokeWidth="1.6" />
      </>
    ),
  },
  collar: (
    <path
      d={locks([[38, 56], [33, 58.6], [37, 60.4], [34.4, 66], [41, 63], [41.6, 69.4], [46.6, 63.6], [50, 70.4], [53.6, 63.6], [59, 69], [60.4, 62.6], [67, 65], [64.6, 60], [69, 57.4], [64, 55]], 0.08, -0.08)}
      fill="#5e5282"
    />
  ),
  hairBack: (
    <path
      d={locks([[29, 40], [17, 38], [25, 30], [10, 24], [23, 20], [9, 6], [26, 9], [20, -9], [36, 0], [38, -18], [48, -2], [58, -20], [61, -1], [76, -11], [74, 6], [90, 3], [79, 18], [92, 23], [78, 29], [84, 38], [73, 39]], 0.12, -0.06)}
      fill="#352c4e"
    />
  ),
  mouths: {
    normal: teeth(false),
    happy: teeth(true),
    surprised: teeth(true),
    dizzy: <path d="M40 46.4Q43.4 43.4 47 46.6T54 46.6 61 46.4 67.6 45" strokeWidth="1.7" strokeLinecap="round" />,
  },
  faceMarks: (
    <>
      <path d="M36.4 40.6Q34.6 43 36 46.4M71 40Q72.6 42.4 71 45.4" stroke="#6f7f9e" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M53.4 42.4 54.6 41.4 55.8 42.4" strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  hair: (
    <>
      <path
        d={locks([[29, 32], [22, 20], [31, 16], [28, 2], [41, 7], [44, -7], [53, 5], [64, -6], [65, 8], [78, 3], [73, 16], [80, 22], [74, 32], [70, 22.6], [66.4, 29], [62, 20], [55, 30], [51.4, 19.6], [44, 28.6], [41, 20], [35, 31], [33.4, 24]], 0.12, -0.08)}
        fill="#4d4272"
      />
      <path d="M34 16C37 11.6 41 10 45 10L38 18ZM50 11 54 7.6 57 13.6ZM63 13 70 10 68.6 17Z" fill={rim} stroke="none" />
      <path d="M22 28 15 25M26 10 18 5M79 11 85 7" stroke={rim} strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-apple">
      <g stroke={ink} strokeWidth="1.7">
        <path d="M76 38.4C70 34.6 63 37.6 63.4 46 63.8 53.6 69.6 58.6 76 56 82.4 58.6 88.2 53.6 88.6 46 89 37.6 82 34.6 76 38.4Z" fill="#e2263c" />
        <path d="M65.6 48C66.6 53 70.6 56.4 75.4 54.4 71.4 53 68.4 49.6 67.8 44 66.4 44.6 65.4 46 65.6 48Z" fill="#a0142a" stroke="none" />
        <path d="M81 40.4Q84.6 41 85 44.6" stroke="#ff9a94" strokeWidth="2" strokeLinecap="round" />
        <path d="M76 38Q76 33.6 78.6 31.4" strokeWidth="2" strokeLinecap="round" />
        <path d="M77.6 35Q82.6 30.4 86 33.4 82.6 37 77.6 35Z" fill="#7ea653" strokeWidth="1.3" />
      </g>
      <path className="buddy-bite buddy-bite-1" d="M61 38.6C65 37 68 39 67.6 42 70.6 42.4 71 46 68.6 47.4 70 50.4 67 53.6 62 52.4Z" fill="#fff3d3" stroke={ink} strokeWidth="1.5" />
      <path className="buddy-bite buddy-bite-2" d="M61 34C70 34 75 37 74 41 78 42.6 78.4 47 75.4 48.6 77.4 53 73 57 62 57.4Z" fill="#fff3d3" stroke={ink} strokeWidth="1.5" />
    </g>
  ),
};

export default art;
