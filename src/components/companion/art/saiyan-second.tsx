import { dress, later } from "./second";
import saiyan from "./saiyan";

/** Bo, who drums at every match. Each hit sends out a ring. */
const ink = "#1d1a2e";
const stick = <><path d="M-1.5-4H1.5V22H-1.5Z" fill="#e7c48c" strokeWidth="1.2" /><circle cy="24" r="4" fill="#fff6e0" strokeWidth="1.3" /></>;

const art = dress({
  ink,
  tone: ["#8a5638", "#643a24"],
  shirt: ["#fdf1d8", "#d5bf94"],
  vest: ["#2f9e6e", "#1f6f4c"],
  trousers: ["#e9e2f3", "#b8aecb"],
  boots: ["#f2b632", "#bd8415"],
  overlay: saiyan.overlay,
  eyes: { iris: "#5a3a20", glow: "#e0ae74", pupil: "#1d1a2e", shape: "open", brow: "#a82f66", browTilt: -0.4 },
  badge: <path d="M51.5 65.5 53.6 70 58.5 70.6 55 74 55.8 79 51.5 76.6 47.2 79 48 74 44.5 70.6 49.4 70Z" fill="#f2b632" strokeWidth="1.2" />,
  held: <g transform="translate(40.5 76.6)">{stick}</g>,
  hairBack: <g fill="#c03d78">{[[30, 30], [24, 14], [34, 0], [50, -8], [67, -2], [79, 12], [76, 30]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="13" />)}</g>,
  hair: (
    <>
      <g fill="#ec6ba0" stroke="none">{[[34, 16], [42, 5], [54, 1], [66, 6], [73, 17], [53, 13]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="11.5" />)}</g>
      <path d="M28 24C42 17 64 17 77 24L76 30C62 24 42 24 29 30Z" fill="#fdf1d8" /><path d="M40 21.5V26M52 19.6V24.6M65 21.5V26" stroke="#2f9e6e" strokeWidth="2.6" />
      <path d="M44 0Q50-5 57-4" stroke="#ffc6dd" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  fxFront: (
    <>
      <g className="buddy-fx buddy-fx-cloud" stroke={ink} strokeWidth="1.8"><path d="M-22 96H120V108H-22Z" fill="#c23b32" /><path d="M-26 92H124V98H-26Z" fill="#f2b632" /><path d="M-8 98V108M20 98V108M50 98V108M80 98V108M106 98V108" stroke="#f2b632" strokeWidth="3" /></g>
      <g className="buddy-fx buddy-fx-skill" stroke={ink} strokeWidth="1.8">
        {[0, 1, 2].map((i) => <g key={i} transform="translate(92 72)"><ellipse className="buddy-ring" style={later(i, 0.45, 0.25)} rx="46" ry="58" fill="none" stroke={i % 2 ? "#ec6ba0" : "#f2b632"} strokeWidth="6" /></g>)}
        <g className="buddy-drum"><path d="M72 54H114V94H72Z" fill="#c23b32" /><ellipse cx="93" cy="94" rx="21" ry="6" fill="#c23b32" /><ellipse cx="93" cy="54" rx="21" ry="7" fill="#fff6e0" /><path d="M72 62 82 84 93 64 104 84 114 62" fill="none" stroke="#f2b632" strokeWidth="2.6" /></g>
      </g>
    </>
  ),
});

export default art;
