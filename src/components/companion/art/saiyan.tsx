import { Hand, type BuddyArt } from "../rig";

const ink = "#141226";

const flame =
  "M20 103C-2 100-14 86-12 68-11 60-15 54-20 49-9 50-5 46-7 36-9 26-15 20-21 15-7 16 3 10 4-2 5-10 2-17-3-23 12-19 21-20 27-30 32-38 33-46 31-54 43-46 49-38 50-28 54-40 62-46 73-50 68-41 68-33 73-26 79-18 90-18 102-23 96-14 93-7 96 1 100 11 109 14 121 12 113 19 108 26 109 36 110 45 114 49 121 50 113 55 110 61 111 69 113 87 101 100 80 103 62 106 38 106 20 103Z";

const art: BuddyArt = {
  ink,
  skin: "#8e5a3c",
  skinShade: "#6c3f27",
  blush: "#c4604a",
  ghosts: 0,
  eyes: { iris: "#c98a1e", glow: "#ffe08a", pupil: "#100e1c", shape: "open", brow: "#a33a34", browTilt: 1 },
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill="#f7f1e0" />
      <path d="M40.6 60 39.4 80C42 81 44 81.2 46 81.4L45 60Z" fill="#d3c7a8" stroke="none" />
      <path d="M41 57 59 80 62.600 80 61 57 56 56Z" fill="#17938c" strokeWidth="1.300" /><path d="M39 74Q51 78 62.400 74V78.600Q51 82 38.600 78.600Z" fill="#e2574c" />
    </>
  ),
  flap: <path d="M43 77 38 91 45 89 49 78Z" fill="#e2574c" strokeWidth="1.500" />,
  arm: { width: 6.400, upper: "#8e5a3c", lower: "#f7f1e0", upperShade: "#6c3f27", lowerShade: "#d3c7a8", end: <Hand skin="#8e5a3c" ink={ink} /> },
  leg: { width: 8, upper: "#17938c", lower: "#17938c", upperShade: "#0f6a65", lowerShade: "#0f6a65", end: <path d="M41 91H49.400C53 93 55 95.400 54.800 98.600H41.200Z" fill="#8e5a3c" strokeWidth="1.600" /> },
  collar: <path d="M43 56.400Q51.600 61.400 60 56" stroke="#17938c" strokeWidth="2.600" strokeLinecap="round" />,
  hairBack: <><circle cx="30" cy="4" r="12" fill="#c43f38" /><circle cx="73" cy="4" r="12" fill="#c43f38" /><path d="M29 34C25 14 37 3 52 3 68 3 79 14 75 34L70 40H34Z" fill="#a33a34" /></>,
  hair: (
    <>
      <path d="M29 34C24 14 37 3 52 3 67 3 80 14 75 34 71 26 64 20 52 12 41 20 33 26 29 34Z" fill="#e2574c" />
      <path d="M37 13C42 9 47 8 50 8" stroke="#ffab9c" strokeWidth="2.200" strokeLinecap="round" />
      <path d="M24 11Q31 15 37 9M66 9Q72 15 79 11" stroke="#f4d35e" strokeWidth="3" strokeLinecap="round" />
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
