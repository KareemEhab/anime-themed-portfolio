import { locks } from "../rig";
import { dress, later } from "./second";

/** Fern, who keeps the night library. She has moth wings, and her pages fly. */
const ink = "#201a2e";
const wing = (
  <g className="buddy-wing">
    <path d="M46 64C30 34 4 28-14 36-16 54 2 70 46 68Z" fill="#cbb7e8" /><path d="M46 66C26 66 6 76 4 90 20 98 40 88 47 70Z" fill="#a78fce" />
    <circle cx="8" cy="48" r="7" fill="#f6e7b0" strokeWidth="1.5" /><circle cx="8" cy="48" r="2.8" fill={ink} stroke="none" /><circle cx="18" cy="82" r="4" fill="#f6e7b0" strokeWidth="1.3" />
  </g>
);

const art = dress({
  ink,
  tone: ["#f1d3c2", "#cfa393"],
  shirt: ["#ece6f5", "#b9afcf"],
  vest: ["#5b4a86", "#40335f"],
  trousers: ["#38304f", "#251f37"],
  boots: ["#8a6a4f", "#634934"],
  eyes: { iris: "#c08a2e", glow: "#ffe39a", pupil: "#201a2e", shape: "open", brow: "#7a6699", browTilt: -0.8 },
  back: <>{wing}</>,
  badge: <path d="M46 67H51.5V77H46ZM51.5 67H57V77H51.5Z" fill="#f6e7b0" strokeWidth="1.2" />,
  hairBack: <path d="M29 48C20 30 26 4 52 4 78 4 84 30 76 48L68 53 36 53Z" fill="#8a76ad" />,
  faceMarks: <path d="M37.6 37.6A8 8 0 1 0 53.4 37.6 8 8 0 1 0 37.6 37.6ZM56 37.6A7 7.6 0 1 0 70 37.6 7 7.6 0 1 0 56 37.6ZM53.4 37Q54.6 36 56 37" stroke="#8f6a22" strokeWidth="1.4" fill="none" />,
  hair: (
    <>
      <path d={locks([[31, 52], [25, 36], [28, 16], [44, 5], [62, 5], [76, 16], [79, 36], [73, 52], [72, 34], [64, 24], [52, 28], [40, 24], [35, 36]], 0.05, -0.04)} fill="#b7a2d8" />
      <path d="M44 6C40-6 32-12 22-12M60 6C64-6 72-12 82-12" strokeWidth="2.2" strokeLinecap="round" /><path d="M22-12 15-18M24-11 16-10M82-12 89-18M80-11 88-10" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.5">
      {[[96, 50, 20], [120, 20, -14], [132, 62, 8], [104, -8, -24], [152, 30, 16], [84, 18, 30], [160, -2, -8]].map(([x, y, a], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><g className="buddy-page" style={later(i, 0.14, 0.2)}><path d="M0 0C-6-10-16-10-18-4-18 4-8 6 0 3 8 6 18 4 18-4 16-10 6-10 0 0Z" fill="#fdf6df" /><path d="M-13-3H-5M5-3H13M-11 0H-5M5 0H11" stroke="#8a76ad" strokeWidth="1.1" /></g></g>
      ))}
    </g>
  ),
});

export default art;
