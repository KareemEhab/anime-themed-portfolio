import { locks } from "../rig";
import ninja from "./ninja";
import { dress, later } from "./second";

/** Suzu, a quiet ninja with a paper umbrella that calls a petal storm. */
const ink = "#1c1830";
const art = dress({
  ink,
  tone: ["#f7d2b2", "#d49f7c"],
  shirt: ["#cfc6ea", "#9a8dc4"],
  vest: ["#5a4a9c", "#3e3272"],
  trousers: ["#322a55", "#211b3b"],
  boots: ["#8c80b8", "#63588c"],
  overlay: ninja.overlay,
  decoy: ninja.decoy,
  eyes: { iris: "#e2556d", glow: "#ffc0cb", pupil: "#1c1830", shape: "sharp", brow: "#0f5f66", browTilt: 0.2 },
  flap: <path d="M39 78 34 92 42 90 47 80ZM62 78 68 91 60 90 55 80Z" fill="#e2556d" strokeWidth="1.5" />,
  held: <path className="buddy-drawn" d="M40.5 72V112" stroke="#8a5a3a" strokeWidth="2.6" strokeLinecap="round" />,
  back: <g className="buddy-sheathed" transform="translate(28 40) rotate(-28)"><path d="M-4 0H4L2 48H-2Z" fill="#e2556d" /><path d="M0 0V-9" strokeWidth="2.6" strokeLinecap="round" /></g>,
  hairBack: <path d="M30 46C22 28 28 5 52 5 77 5 82 28 76 46L69 49 35 49Z" fill="#11636b" />,
  hair: (
    <>
      <path d={locks([[31, 50], [26, 30], [32, 12], [50, 4], [68, 9], [79, 28], [74, 50], [72, 30], [70, 23], [36, 23], [35, 32]], 0.04, -0.02)} fill="#1f9aa3" />
      <path d="M36 23H70L69 27H37Z" fill="#15757d" stroke="none" /><path d="M40 11Q50 6 60 9" stroke="#9beaf0" strokeWidth="2.2" strokeLinecap="round" />
      <g transform="translate(75 14)"><circle r="6" fill="#fbe9ef" strokeWidth="1.4" /><circle r="2.2" fill="#f2c14e" strokeWidth="1" /></g>
    </>
  ),
  fxBack: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.8">
      <g className="buddy-canopy">
        <path d="M-14 22C-12-14 18-30 52-30 86-30 116-14 118 22 108 15 96 15 85 22 74 15 63 15 52 22 41 15 30 15 19 22 8 15-4 15-14 22Z" fill="#e2556d" />
        <path d="M19 22C22-4 36-22 52-30 68-22 82-4 85 22 74 15 63 15 52 22 41 15 30 15 19 22Z" fill="#fbe9ef" />
        <path d="M52 22V-36" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </g>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.2">
      <g className="buddy-storm">
        {Array.from({ length: 18 }, (_, i) => {
          const angle = i * 2.4;
          const r = 42 + ((i * 11) % 38);
          return <g key={i} transform={`translate(${Math.round(Math.cos(angle) * r)} ${Math.round(Math.sin(angle) * r)}) rotate(${i * 47})`}><path className="buddy-petal" style={later(i, 0.03)} d="M0-8C6-4 6 4 0 8-6 4-6-4 0-8Z" fill={i % 3 ? "#f58ba0" : "#fff0f4"} /></g>;
        })}
      </g>
    </g>
  ),
});

export default art;
