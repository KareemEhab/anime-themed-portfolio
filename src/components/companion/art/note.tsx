import { type BuddyArt } from "../rig";

const ink = "#0d0914";
const skin = "#d3dbe8";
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

const claws = (
  <g fill={skin} strokeWidth="1.5">
    <path d="M37.4 74.4H43.6L44.6 78 43.2 82.4 41.8 79 40.4 83.4 39 79 37 81.8 36.4 77.6Z" />
  </g>
);

const art: BuddyArt = {
  ink,
  skin: "#8f7bc0",
  skinShade: "#6b589c",
  ghosts: 0,
  ear: false,
  eyes: { iris: "#5ce0c0", glow: "#c9fff0", pupil: "#0d2a26", shape: "open", brow: ink, browTilt: -0.8 },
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
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill="#2a2140" />
      <path d="M40.6 60 39.4 80C42 81 44 81.2 46 81.4L45 60Z" fill="#1b152c" stroke="none" />
      <path d="M44 62C48 66 56 66 59 62M44 70C48 74 56 74 59 70" stroke="#5ce0c0" strokeWidth="1.3" strokeLinecap="round" />
    </>
  ),
  flap: (
    <>
      <path d="M57 77 63 78.6 65.6 90.6 58.6 88.6Z" fill="#17131d" stroke="#c9c2d8" strokeWidth="1.1" />
      <path d="M59.6 81.4 62.4 82.2M60.2 84 62.4 84.6" stroke="#f2efe6" strokeWidth="0.9" />
    </>
  ),
  arm: { width: 5.6, upper: "#2a2140", lower: "#8f7bc0", upperShade: "#1b152c", lowerShade: "#6b589c", end: claws },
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
  collar: <path d="M35 55 42 62 47 58 52 65 57 58 63 62 69 55 66 68 58 64 52 72 45 64 37 68Z" fill="#f3ead2" />,
  hairBack: <path d="M25 42C16 18 32-2 52-4 74-2 88 18 78 42L72 48H31Z" fill="#cfc2a0" />,
  hair: (
    <>
      <path d="M27 38C22 16 36 0 52-1 69 0 82 16 76 38L70 32 72 22 64 25 60 17 53 24 46 16 41 25 33 22 35 33Z" fill="#f3ead2" />
      <path d="M38 9H50M36 13H46M57 8H66" stroke="#8b7c68" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M62 2C66-12 76-20 88-22 88-10 80 0 66 6Z" fill="#5ce0c0" /><path d="M64 4C70-6 77-14 85-19" strokeWidth="1.2" />
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-apple">
      <g stroke={ink} strokeWidth="1.7">
        <path d="M76 32C70 32 71 40 66 44 60 50 64 59 76 59 88 59 92 50 86 44 81 40 82 32 76 32Z" fill="#b9c94a" />
        <path d="M65.6 48C66.6 53 70.6 56.4 75.4 54.4 71.4 53 68.4 49.6 67.8 44 66.4 44.6 65.4 46 65.6 48Z" fill="#8a9a2c" stroke="none" />
        <path d="M81 40.4Q84.6 41 85 44.6" stroke="#eef5a8" strokeWidth="2" strokeLinecap="round" />
        <path d="M76 38Q76 33.6 78.6 31.4" strokeWidth="2" strokeLinecap="round" />
        <path d="M77.6 35Q82.6 30.4 86 33.4 82.6 37 77.6 35Z" fill="#7ea653" strokeWidth="1.3" />
      </g>
      <path className="buddy-bite buddy-bite-1" d="M61 38.6C65 37 68 39 67.6 42 70.6 42.4 71 46 68.6 47.4 70 50.4 67 53.6 62 52.4Z" fill="#fff3d3" stroke={ink} strokeWidth="1.5" />
      <path className="buddy-bite buddy-bite-2" d="M61 34C70 34 75 37 74 41 78 42.6 78.4 47 75.4 48.6 77.4 53 73 57 62 57.4Z" fill="#fff3d3" stroke={ink} strokeWidth="1.5" />
    </g>
  ),
};

export default art;
