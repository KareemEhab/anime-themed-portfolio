import { Boot, Hand, locks, type BuddyArt } from "../rig";

const ink = "#141226";
const skin = "#fdd0a2";
const skinShade = "#eba173";
const gi = "#ff7d1a";
const giShade = "#d4520a";
const blue = "#2c62c9";
const blueShade = "#1b4192";

const mane = (fill: string) => (
  <path
    d={locks([[31, 38], [15, 40], [24, 29], [2, 25], [22, 17], [3, 2], [28, 6], [24, -14], [42, 0], [50, -20], [58, -1], [76, -13], [73, 5], [94, 4], [78, 18], [91, 28], [74, 34]], 0.14, -0.05)}
    fill={fill}
  />
);
const fringe = (fill: string, light: string, line: string) => (
  <>
    <path
      d={locks([[30, 34], [20, 28], [28.6, 20], [22, 9], [36, 9.6], [41, -3], [50, 6.6], [60, -4], [65, 7.6], [77, 5], [73, 17], [80, 26], [73.6, 34], [70, 24], [66, 31], [60.4, 19.6], [56, 33.6], [49, 19.4], [43, 30], [40.6, 20.4], [34.6, 29], [33.6, 24]], 0.14, -0.09)}
      fill={fill}
    />
    <path d="M33 18C36 13 41 11 46 11.6L38.4 19ZM52 11.6 58 6 61 13.6ZM66 13 72 10.6 70.4 18Z" fill={light} stroke="none" />
    <path d="M49 19Q48.6 14.6 51 12M60.6 19Q62 15.6 64.6 14.6" stroke={line} strokeWidth="1.2" strokeLinecap="round" />
  </>
);

const flame =
  "M20 103C-2 100-14 86-12 68-11 60-15 54-20 49-9 50-5 46-7 36-9 26-15 20-21 15-7 16 3 10 4-2 5-10 2-17-3-23 12-19 21-20 27-30 32-38 33-46 31-54 43-46 49-38 50-28 54-40 62-46 73-50 68-41 68-33 73-26 79-18 90-18 102-23 96-14 93-7 96 1 100 11 109 14 121 12 113 19 108 26 109 36 110 45 114 49 121 50 113 55 110 61 111 69 113 87 101 100 80 103 62 106 38 106 20 103Z";

const art: BuddyArt = {
  ink,
  skin,
  skinShade,
  blush: "#f59272",
  ghosts: 0,
  eyes: { iris: "#26223c", glow: "#6d6a9e", pupil: "#100e1c", shape: "open", brow: "#1d1a2b", browTilt: 1.6 },
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill={gi} />
      <path d="M40.6 62 39.4 79.8C42 80.6 44 81 46 81.2L46.4 66Z" fill={giShade} stroke="none" />
      <path d="M44.6 55.8 52 68 58.8 55.8Z" fill={blue} strokeWidth="1.4" />
      <path d="M52 68 50.6 74" strokeWidth="1.3" />
      <path d="M38.8 73.2Q51 76.6 62.4 73.2L62.8 77.6Q51 81 38.4 77.6Z" fill={blue} />
      <path d="M39.4 76.4Q51 79.4 62 76.2" stroke={blueShade} strokeWidth="1.5" />
    </>
  ),
  flap: (
    <>
      <path d="M42.6 76.4 39 87 43.6 88.4 46.6 77.6Z" fill={blue} strokeWidth="1.5" />
      <path d="M44.6 77 46.6 86.6 50.6 85 48.6 76.4Z" fill={blueShade} strokeWidth="1.5" />
      <circle cx="45.4" cy="76.4" r="2.6" fill={blue} strokeWidth="1.5" />
    </>
  ),
  arm: {
    width: 6.4,
    upper: blue,
    lower: skin,
    upperShade: blueShade,
    lowerShade: skinShade,
    end: (
      <>
        <Hand skin={skin} ink={ink} />
        <path d="M36.6 70H44.6V74.4H36.6Z" fill={blue} strokeWidth="1.5" />
        <path d="M37.6 73.2H43.8" stroke={blueShade} strokeWidth="1.2" />
      </>
    ),
    detail: <path d="M35.4 57.4C38 54.8 44 55 46 57.6L45.6 64C42 65.6 38.6 65.4 35.6 63.6Z" fill={gi} strokeWidth="1.5" />,
  },
  leg: {
    width: 8.2,
    upper: gi,
    lower: gi,
    upperShade: giShade,
    lowerShade: giShade,
    end: <Boot fill={blue} shade={blueShade} ink={ink} cuff="#e8402a" sole="#f4d35e" />,
  },
  collar: <path d="M43 56.4Q51.6 61.4 60 56" stroke={blueShade} strokeWidth="2.4" strokeLinecap="round" />,
  hairBack: (
    <>
      <g className="buddy-dark">{mane("#1b182b")}</g>
      <g className="buddy-gold">{mane("#f2ad13")}</g>
    </>
  ),
  hair: (
    <>
      <g className="buddy-dark">{fringe("#2a2641", "#58538a", ink)}</g>
      <g className="buddy-gold">{fringe("#ffdc33", "#fff6b0", "#d18a0c")}</g>
    </>
  ),
  fxBack: (
    <g className="buddy-fx buddy-fx-aura" stroke="none">
      <path className="buddy-aura-a" d={flame} fill="#ffb81f" />
      <g transform="translate(9 14) scale(0.82)">
        <path className="buddy-aura-b" d={flame} fill="#fff3a6" />
      </g>
    </g>
  ),
  fxFront: (
    <>
      <g className="buddy-fx buddy-fx-cloud" stroke={ink} strokeWidth="1.8">
        <path d="M-40 106C-30 101-20 105-12 102-13 95 0 91 8 96 14 89 28 90 34 95 42 88 58 88 64 95 72 90 86 93 88 100 97 98 104 104 98 110 98 116 88 119 82 116 74 122 58 121 52 116 42 122 26 121 20 115 12 119 0 118-2 111-14 113-28 113-40 106Z" fill="#ffd42e" />
        <path d="M-24 107.4C-14 109 0 107 8 109 18 115 32 115 44 110 56 115 70 115 78 109 86 112 94 109 97 104 100 110 91 116 82 112.6 74 119 58 118 52 112 42 119 26 118 20 111 12 115 2 114 0 108.6Z" fill="#f0a013" stroke="none" />
        <path d="M6 100.4Q11 95.4 17 98.6M42 98Q50 92.6 57 97.4" stroke="#fff3a6" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="buddy-fx buddy-fx-rocks" stroke={ink} strokeWidth="1.5" fill="#b99a78">
        <path d="M2 88 9 84 13 90 7 94Z" />
        <path d="M88 80 96 78 97 86 90 87Z" />
        <path d="M16 72 21 70 23 75 18 77Z" />
        <path d="M80 94 85 91 88 96 83 99Z" />
      </g>
    </>
  ),
  overlay: (
    <g className="buddy-blink-lines" stroke="none">
      <path d="M-20 30H120V33H-20ZM-6 48H106V50H-6ZM-26 64H126V68H-26ZM0 82H100V84H0Z" fill="#fff" />
      <path d="M-10 38H110V40H-10ZM-14 74H114V76H-14Z" fill="#0c1838" />
    </g>
  ),
};

export default art;
