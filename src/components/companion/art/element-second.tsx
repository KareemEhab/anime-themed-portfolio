import { dress, later } from "./second";

/** Nana Clay: a potter with a grey bun who raises clay out of the ground. */
const ink = "#2a1d18";
const pillar = (x: number, h: number, i: number) => (
  <g key={x} transform={`translate(${x} 0)`}><g className="buddy-beast" style={later(i, 0.12)}>
    <path d={`M-14 102 -11 ${102 - h} 11 ${102 - h} 14 102Z`} fill="#c8743f" /><path d={`M-14 102-11 ${102 - h}H-4L-5 102Z`} fill="#9a5128" stroke="none" />
    <path d={`M-10 ${100 - h}C-16 ${86 - h}-8 ${78 - h}-6 ${74 - h}H6C8 ${78 - h} 16 ${86 - h} 10 ${100 - h}Z`} fill={["#4f8f8a", "#e2a63c", "#a6485a"][i]} /><path d={`M-10 ${88 - h}H10`} stroke="#fbf0d6" strokeWidth="2.4" />
  </g></g>
);

export default dress({
  ink,
  tone: ["#8a5a40", "#6a412c"],
  shirt: ["#4f8f8a", "#356661"],
  vest: ["#e6d3ae", "#c2aa7c"],
  trousers: ["#7a4a5a", "#573340"],
  boots: ["#9a5128", "#6e381a"],
  eyes: { iris: "#6a4a2c", glow: "#d8b071", pupil: ink, shape: "open", brow: "#c9ccd0", browTilt: -0.6 },
  badge: <path d="M46 68 44 74 47 77M56 72 59 70 58 78" stroke="#c8743f" strokeWidth="3" strokeLinecap="round" />,
  faceMarks: <path d="M38 42 35 44M38 45 36 48M70 42 72 44M54 42.500Q56 44 58 42.500" strokeWidth="1.1" strokeLinecap="round" />,
  hairBack: <><circle cx="50" cy="-2" r="13" fill="#aeb4ba" /><path d="M29 36C24 14 36 3 52 3 68 3 80 14 75 36L70 42H34Z" fill="#8f979e" /></>,
  hair: (
    <>
      <path d="M29 36C24 14 37 3 52 3 67 3 80 14 75 36 73 24 64 16 52 15 40 16 31 24 29 36Z" fill="#d3d8dc" />
      <path d="M33 14C40 6 64 6 71 14L73 20C62 12 42 12 31 20Z" fill="#a6485a" /><path d="M36-6 66-8" stroke="#8a5a34" strokeWidth="3.4" strokeLinecap="round" />
    </>
  ),
  fxBack: <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.8">{pillar(100, 44, 0)}{pillar(132, 70, 1)}{pillar(164, 98, 2)}</g>,
});
