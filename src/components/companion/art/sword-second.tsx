import { locks } from "../rig";
import { dress, later } from "./second";
import sword from "./sword";

/** Tilda, who sells potions from a backpack. One bottle makes a shield. */
const ink = "#241a33";
const flask = (fill: string) => <><path d="M-3-8H3V-3L8 6C9 10 7 12 4 12H-4C-7 12-9 10-8 6L-3-3Z" fill="#eaf7ff" strokeWidth="1.3" /><path d="M-5.6 3H5.6L7 7C7.6 9.6 6 11 4 11H-4C-6 11-7.6 9.6-7 7Z" fill={fill} stroke="none" /><path d="M-3.6-10H3.6V-7H-3.6Z" fill="#a9713f" strokeWidth="1.1" /></>;

const art = dress({
  ink,
  tone: ["#b97b52", "#8f5836"],
  shirt: ["#f7e3b4", "#cfae6d"],
  vest: ["#d9a02b", "#a87614"],
  trousers: ["#4d3b6b", "#35284c"],
  boots: ["#7b4a2f", "#553019"],
  overlay: sword.overlay,
  fxBack: sword.fxBack,
  eyes: { iris: "#3f8f5c", glow: "#b6f0bd", pupil: "#241a33", shape: "open", brow: "#4b2450", browTilt: -0.3 },
  back: (
    <>
      <path d="M14 52C14 44 22 42 30 42H40V90H26C18 90 14 86 14 78Z" fill="#8a5a3a" /><path d="M14 66H40" strokeWidth="1.5" /><path d="M18 70H32V82H18Z" fill="#a9713f" strokeWidth="1.4" />
      <g transform="translate(20 36) rotate(-14)">{flask("#e4508a")}</g><g transform="translate(33 33) rotate(8)">{flask("#48b8d8")}</g>
    </>
  ),
  held: <g className="buddy-drawn" transform="translate(40.5 84)">{flask("#7fe0c0")}</g>,
  hairBack: <g fill="#5e2c63"><circle cx="50" cy="-5" r="13" /><path d="M29 44C21 24 30 5 52 5 75 5 83 24 76 44L69 48 35 48Z" /></g>,
  hair: (
    <>
      <path d={locks([[30, 42], [26, 24], [33, 10], [50, 5], [67, 9], [78, 23], [75, 42], [70, 28], [52, 17], [42, 28], [34, 30]], 0.08, -0.05)} fill="#8b4591" />
      <path d="M37-3C44 3 57 3 63-3L62 3C56 8 44 8 38 3Z" fill="#48b8d8" strokeWidth="1.4" /><path d="M38 14Q46 9 55 10" stroke="#c98bd0" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-skill">
      <g className="buddy-dome"><path d="M50-34 118 4V76L50 114-18 76V4Z" fill="#7fe0f0" opacity="0.34" /><path d="M50-34 118 4V76L50 114-18 76V4ZM50-34V114M-18 4 118 76M118 4-18 76" fill="none" stroke="#1d7fa3" strokeWidth="2.6" /><path d="M-6 10 40-16" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>
      {[[-22, 20], [120, 34], [20, -30], [94, -18], [-14, 88], [112, 92]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path className="buddy-spark" style={later(i, 0.1, 0.35)} d="M0-10 2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5Z" fill="#ffd34d" stroke={ink} strokeWidth="1.2" /></g>)}
    </g>
  ),
});

export default art;
