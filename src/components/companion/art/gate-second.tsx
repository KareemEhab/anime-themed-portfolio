import gate from "./gate";
import { dress, later } from "./second";

/** Pim, who runs a tiny radio station. She sings her own jingle, and the radios dance. */
const ink = "#1b2a2a";
const radio = (fill: string) => (
  <>
    <path d="M-13-8H13V9H-13Z" fill={fill} /><circle cx="-5.5" cy="0.5" r="5" fill="#fff6e0" strokeWidth="1.3" /><path d="M3-3.5H9.5M3 0.5H9.5M3 4.5H9.5" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M8-8 14-20" strokeWidth="1.5" strokeLinecap="round" /><circle cx="14" cy="-20" r="2" fill="#fff6e0" strokeWidth="1" />
  </>
);
const tune = (x: number, y: number, fill: string, i: number) => (
  <g key={i} transform={`translate(${x} ${y})`}><g className="buddy-note" style={later(i, 0.16)}>
    <path d="M5.5-20V0M5.5-20Q14-18 14-9" stroke={ink} strokeWidth="5.5" strokeLinecap="round" /><ellipse rx="7" ry="5.4" fill={fill} strokeWidth="2" /><path d="M5.5-20V-1M5.5-20Q14-18 14-9" stroke={fill} strokeWidth="2.4" strokeLinecap="round" />
  </g></g>
);

const art = dress({
  ink,
  tone: ["#ffdcbf", "#e4ac8b"],
  shirt: ["#fff3d6", "#d9c49a"],
  vest: ["#f0803c", "#c25a1f"],
  trousers: ["#f0803c", "#c25a1f"],
  boots: ["#2f8f8a", "#1f6663"],
  ghosts: gate.ghosts,
  overlay: gate.overlay,
  eyes: { iris: "#8a4fae", glow: "#e6b8ff", pupil: "#1b2a2a", shape: "open", brow: "#3c8f78", browTilt: -1 },
  badge: <path d="M46 68H57V76H46Z" fill="#fff3d6" strokeWidth="1.2" />,
  hairBack: <g fill="#4fb394"><circle cx="24" cy="12" r="15" /><circle cx="82" cy="12" r="15" /><path d="M30 44C22 26 32 6 52 6 74 6 82 26 75 44L68 48 36 48Z" /></g>,
  hair: (
    <>
      <path d="M29 38C24 18 34 4 53 4 72 4 81 18 76 38 74 30 71 25 66 21 58 27 44 28 37 23 33 27 30 32 29 38Z" fill="#7fdcb9" />
      <path d="M40 9C46 6 54 6 60 8" stroke="#d8fff0" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M27 32C24 8 36-3 53-3 70-3 81 8 78 32" stroke={ink} strokeWidth="6.5" fill="none" /><path d="M27 32C24 8 36-3 53-3 70-3 81 8 78 32" stroke="#f5c93b" strokeWidth="3.6" fill="none" />
      <rect x="21" y="28" width="11" height="17" rx="5" fill="#e4508a" /><rect x="73" y="28" width="10" height="17" rx="5" fill="#e4508a" />
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.8">
      {[[4, 40, "#f0803c"], [94, 26, "#7fdcb9"], [-12, 70, "#e4508a"], [112, 60, "#f5c93b"], [22, 2, "#b98ae0"], [82, -2, "#f0803c"]].map(([x, y, fill], i) => tune(Number(x), Number(y), String(fill), i))}
      {[["#e4508a", -30], ["#f5c93b", 132]].map(([fill, x], i) => <g key={fill} transform={`translate(${x} 88)`}><g className="buddy-dance" style={later(i, -0.2)}>{radio(String(fill))}</g></g>)}
    </g>
  ),
});

export default art;
