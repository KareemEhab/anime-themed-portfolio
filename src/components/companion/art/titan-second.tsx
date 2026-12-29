import { locks } from "../rig";
import { dress, later } from "./second";

/** Bryn, the mason who keeps the wall standing. One mallet swing raises a row of stones. */
const ink = "#2a1c16";
const mallet = (
  <>
    <path d="M-1.8-6H1.8V32H-1.8Z" fill="#b9854f" strokeWidth="1.3" />
    <path d="M-11 28H11V44H-11Z" fill="#8e979c" /><path d="M-11 28H-6V44H-11ZM6 28H11V44H6Z" fill="#5f686e" strokeWidth="1.2" />
  </>
);

const art = dress({
  ink,
  tone: ["#e9b48a", "#c58960"],
  shirt: ["#f3e6cc", "#cdb991"],
  vest: ["#6d7f3f", "#4b5a28"],
  trousers: ["#7a5a40", "#573d29"],
  boots: ["#3f3630", "#2a231f"],
  eyes: { iris: "#6d7f3f", glow: "#d3e08f", pupil: "#2a1c16", shape: "open", brow: "#a8451c", browTilt: 0.4 },
  badge: <path d="M46 68H57V76H46ZM46 72H57M51.5 68V72" fill="#d98b4a" strokeWidth="1.2" />,
  held: <g transform="translate(40.5 76.6)">{mallet}</g>,
  hairBack: <path d="M29 40C20 22 30 2 52 2 74 2 84 22 76 40L70 46 34 46Z" fill="#a8451c" />,
  tail: <path d="M30 32C18 34 14 44 18 50 12 54 12 62 18 66 14 70 16 78 21 82 25 76 26 70 23 66 29 62 29 54 24 50 30 46 32 40 34 36Z" fill="#d9662c" />,
  faceMarks: <path d="M39 42.6V42.8M42 44.4V44.6M66 42.6V42.8M69 44.2V44.4" stroke="#b5683c" strokeWidth="1.7" strokeLinecap="round" />,
  hair: (
    <>
      <path d={locks([[30, 40], [25, 26], [31, 12], [44, 4], [60, 4], [73, 11], [79, 26], [74, 40], [71, 27], [60, 20], [50, 29], [40, 26], [34, 32]], 0.06, -0.05)} fill="#d9662c" />
      <path d="M27 19C40 8 64 8 77 19L76 27C62 17 42 17 28 27Z" fill="#f2c14e" /><path d="M36 17V21M46 13.6V18M58 13.6V18M68 17V21" stroke="#b9852a" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  fxFront: (
    <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.7">
      {[[92, 30], [116, 46], [142, 66], [170, 44]].map(([x, h], i) => (
        <g key={x} className="buddy-stone" style={later(i, 0.09, 0.4)}>
          <path d={`M${x} 100V${100 - h}L${x + 9} ${93 - h} ${x + 21} ${98 - h}V100Z`} fill="#b7aa95" /><path d={`M${x} 100V${100 - h}L${x + 7} ${102 - h}V100Z`} fill="#857965" stroke="none" />
        </g>
      ))}
    </g>
  ),
});

export default art;
