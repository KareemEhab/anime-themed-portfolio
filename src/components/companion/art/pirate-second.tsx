import { locks } from "../rig";
import { raft } from "./pirate";
import { dress, later } from "./second";

/** Nell, a diver, and Button, her octopus. Button waves back. */
const ink = "#1a2230";
const arm = "M0 40C-10 20 12 6 2-14-2-24 8-34 18-28 24-24 20-16 14-18 10-20 14 0 14 10 14 24 14 30 18 40Z";

const art = dress({
  ink,
  tone: ["#f6cfa9", "#d49b73"],
  shirt: ["#f7f3ea", "#c8c0b0"],
  vest: ["#d9542f", "#a5381b"],
  trousers: ["#33475f", "#223245"],
  boots: ["#b98a3a", "#876120"],
  eyes: { iris: "#2f74b8", glow: "#a9dcff", pupil: "#1a2230", shape: "open", brow: "#b08a3a", browTilt: -0.5 },
  badge: <><path d="M40 66H61.5M39.6 71.5H62" stroke="#f7f3ea" strokeWidth="2" /></>,
  back: <><path d="M22 54H36V86H22Z" fill="#c99a45" /><path d="M22 62H36M22 78H36" stroke="#876120" strokeWidth="1.8" /></>,
  hairBack: <circle cx="52" cy="26" r="36" fill="#a97a2c" />,
  hair: (
    <>
      <path d={locks([[31, 40], [30, 22], [38, 11], [54, 8], [69, 13], [75, 25], [72, 40], [68, 26], [56, 29], [46, 20], [38, 30]], 0.1, -0.05)} fill="#f0d27a" />
      <path fillRule="evenodd" d="M52-14A39 39 0 0 1 82 52L72 59H32L22 52A39 39 0 0 1 52-14ZM52 1C36 1 27 14 27 31S36 55 51 55 77 48 77 31 68 1 52 1Z" fill="#d9a94e" />
      <path d="M30 4C36-3 44-7 52-7" stroke="#fbe3a4" strokeWidth="3" strokeLinecap="round" /><path d="M35 57H69" stroke="#876120" strokeWidth="3" strokeLinecap="round" />
      <g fill="#876120" stroke="none"><circle cx="24" cy="12" r="2" /><circle cx="21" cy="30" r="2" /><circle cx="26" cy="47" r="2" /><circle cx="80" cy="12" r="2" /><circle cx="83" cy="30" r="2" /></g>
    </>
  ),
  fxFront: (
    <>
      {raft}
      <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.8">
        {[[-52, 1, 1], [-24, 1.25, -1], [92, 1.25, 1], [122, 1, -1], [150, 0.8, 1]].map(([x, size, side], i) => (
          <g key={x} transform={`translate(${x} ${100 - 40 * size}) scale(${size * side} ${size})`}><g className="buddy-wave-arm" style={later(i, 0.08)}><path d={arm} fill="#b566c4" /><circle cx="7" cy="28" r="2.4" fill="#f3c6f7" stroke="none" /><circle cx="8" cy="16" r="2.1" fill="#f3c6f7" stroke="none" /><circle cx="7" cy="4" r="1.8" fill="#f3c6f7" stroke="none" /></g></g>
        ))}
        <path d="M-62 101Q-50 92-38 101T-14 101 10 101 34 101 58 101 82 101 106 101 130 101 154 101 174 101" stroke="#2fa7b8" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
    </>
  ),
});

export default art;
