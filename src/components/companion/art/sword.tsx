import type { CSSProperties } from "react";
import { Boot, Hand, locks, type BuddyArt } from "../rig";

const ink = "#0f1219";
const skin = "#f9dabd";
const skinShade = "#e2ae90";
const coat = "#2f3442";
const coatShade = "#1c202b";
const trim = "#c9d2dd";

/** Hilt at 0,0 and the point far below it. */
const Blade = ({ fill, edge, guard }: { fill: string; edge: string; guard: string }) => (
  <>
    <path d="M-2.4 4H2.4L2 34 0 38.6-2 34Z" fill={fill} strokeWidth="1.4" />
    <path d="M0.2 6V34" stroke={edge} strokeWidth="1.4" />
    <path d="M-5 2.4H5V4.8H-5Z" fill={guard} strokeWidth="1.3" />
    <path d="M0-5V2.4" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M0-4.6V2" stroke={guard} strokeWidth="1.4" strokeLinecap="round" />
  </>
);
const dark = <Blade fill="#39415a" edge="#8f9cc0" guard="#aab4c4" />;
const pale = <Blade fill="#a9ecf2" edge="#f4ffff" guard="#4fa9c4" />;

const shards = Array.from({ length: 20 }, (_, i) => {
  const angle = i * 2.4;
  const r = 6 + ((i * 7) % 26);
  const x = 50 + Math.cos(angle) * r;
  const y = 52 + Math.sin(angle) * r * 1.5;
  return {
    x: Math.round(x),
    y: Math.round(y),
    size: 8 + ((i * 5) % 11),
    fill: ["#7fdcf5", "#d9f7ff", "#3e9fd6", "#aee9f8"][i % 4],
    style: {
      "--px": `${Math.round((x - 50) * 1.9)}px`,
      "--py": `${Math.round((y - 60) * 1.3 - 26)}px`,
      "--pr": `${(i % 2 ? -1 : 1) * (90 + i * 14)}deg`,
    } as CSSProperties,
  };
});

const art: BuddyArt = {
  ink,
  skin,
  skinShade,
  blush: "#f09f8d",
  ghosts: 0,
  eyes: { iris: "#4a5c7d", glow: "#9dc3e6", pupil: "#10131c", shape: "open", brow: "#171a24", browTilt: 0.8 },
  back: (
    <>
      <g className="buddy-sheathed">
        <g transform="translate(24 48) rotate(-42)">{dark}</g>
        <g transform="translate(77 47) rotate(42)">{pale}</g>
      </g>
      <path d="M39 60C33 70 29 80 27 91 32 93.6 37 93 41 91 45 93.6 57 93.6 61 91 65 93 70.6 93 75.4 90 73 79 68.6 69 62 60Z" fill={coatShade} />
      <path d="M31 88C32.6 80 35 73 38.4 67M71 87.6C69.6 80 67 73 64 67" stroke="#454d61" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill={coat} />
      <path d="M41 60 39.8 80C42 80.8 44 81.2 46 81.4L45 60Z" fill={coatShade} stroke="none" />
      <path d="M47 56.6 51.4 66 56.6 56.6Z" fill="#59627a" strokeWidth="1.2" />
      <path d="M51.6 66V81.6" stroke={trim} strokeWidth="1.3" />
      <path d="M41 59 60.6 73" stroke="#7c5a3b" strokeWidth="2.6" />
      <path d="M39.4 75.6Q51 78.6 62.2 75.6" stroke="#0f1219" strokeWidth="3" />
      <rect x="49" y="75" width="5.2" height="4" rx="0.8" fill={trim} strokeWidth="1.2" />
    </>
  ),
  flap: (
    <>
      <path d="M39.4 78.6C36.6 83 34.6 88 33.6 93 38 94.6 43 94 46.4 92 48.6 87 50 83 50.4 80.6Z" fill={coat} />
      <path d="M38.4 82C36.8 85.6 35.8 89 35.2 92.2 36.6 92.8 38 93 39.4 93 39.8 89 40.8 85 42.4 81Z" fill={coatShade} stroke="none" />
      <path d="M46 92 50 81.4" stroke={trim} strokeWidth="1.2" />
      <path d="M62.4 78.6C65 83 67 87.6 68.4 92 65 94 60.6 94 57 92.4 55.6 88 54 84 53.4 80.8Z" fill={coat} />
      <path d="M57.4 92 53.8 81.6" stroke={trim} strokeWidth="1.2" />
    </>
  ),
  arm: {
    width: 6.4,
    upper: coat,
    lower: coat,
    upperShade: coatShade,
    lowerShade: coatShade,
    end: (
      <>
        <Hand skin="#4b536a" ink={ink} />
        <path d="M36.8 71.6H44.4" stroke={trim} strokeWidth="1.4" />
      </>
    ),
    held: <g className="buddy-drawn" transform="translate(40.5 76.6) rotate(38)">{dark}</g>,
    heldFar: <g className="buddy-drawn" transform="translate(40.5 76.6) rotate(-38)">{pale}</g>,
  },
  leg: {
    width: 7,
    upper: "#3c4254",
    lower: "#3c4254",
    upperShade: "#252a37",
    lowerShade: "#252a37",
    end: <Boot fill="#2a2e3b" shade="#161922" ink={ink} cuff="#59627a" />,
  },
  collar: (
    <>
      <path d="M38 55.6C36.6 58.6 37 62 39.4 64.6L51 66 47.6 58.6ZM64 55.6C66 58.6 65.4 62 63 64.6L52.4 66 56 58.6Z" fill={coat} />
      <path d="M39.6 64 50.4 65.4M62.8 64 53 65.4" stroke={trim} strokeWidth="1.2" />
    </>
  ),
  hairBack: (
    <path
      d={locks([[33, 52], [25, 53], [27, 45], [21, 41], [25.6, 34], [21, 22], [29, 14], [32, 4], [43, 4], [52, -3], [59, 3], [70, 4], [73, 12], [80, 22], [77, 32], [81, 42], [75.6, 44], [76, 52], [68, 50]], 0.12, -0.05)}
      fill="#171a26"
    />
  ),
  hair: (
    <>
      <path
        d={locks([[30, 44], [24, 40], [27, 28], [27, 16], [37, 9], [47, 1.6], [56, 4], [68, 5.6], [72, 13], [79.4, 24], [76, 32], [76.6, 45], [70.6, 36], [70, 24], [66.6, 35], [61, 21], [59.6, 35.4], [52.6, 20.6], [48.6, 34], [45, 21.6], [39, 34.4], [37, 24], [34.6, 46], [31.6, 36]], 0.12, -0.09)}
        fill="#262b3c"
      />
      <path d="M33 21C36 14 42 10.6 48 10.4 43 13 39.6 17 38.6 22ZM58 10C64 10.6 69 14.6 71.4 20.6 67.6 16.6 63 14.4 59 14.4Z" fill="#566488" stroke="none" />
      <path d="M45 21Q47.6 15.6 52 13M61 20.4Q60.6 16 58.6 13.4M31.4 36Q30.6 30 32 25" strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  fxBack: (
    <g className="buddy-fx buddy-fx-trail" stroke="none">
      <path d="M48 40H-90L-60 44H48Z" fill="#7fdcf5" />
      <path d="M52 54H-130L-80 61H52Z" fill="#eafcff" />
      <path d="M48 70H-104L-70 75H48Z" fill="#3e9fd6" />
      <path d="M44 86H-70L-50 89H44Z" fill="#bff1fb" />
    </g>
  ),
  fxFront: (
    <>
      <g className="buddy-fx buddy-fx-cut1" stroke="none">
        <path d="M-8 6C40-8 100 26 112 92 92 40 50 14-8 6Z" fill="#2f6fd0" />
        <path d="M4 7C46 2 92 34 107 82 88 40 50 16 4 7Z" fill="#eaf6ff" />
      </g>
      <g className="buddy-fx buddy-fx-cut2" stroke="none">
        <path d="M110 4C60-6 2 26-12 94 10 42 54 14 110 4Z" fill="#35c6dd" />
        <path d="M98 6C54 2 8 34-6 84 14 42 52 16 98 6Z" fill="#f2ffff" />
      </g>
    </>
  ),
  overlay: (
    <>
      <g className="buddy-hp">
        <path d="M8-26H92L88-15H4Z" fill="#101a26" opacity="0.88" />
        <path d="M11-23.6H88.4L86-17.4H8.6Z" fill="#33485c" />
        <g transform="translate(9.6 0)">
          <path className="buddy-hp-fill" d="M1.4-23.6H78.8L76.4-17.4H-1Z" fill="#e8472e" />
        </g>
      </g>
      <g className="buddy-shards">
        {shards.map((shard, i) => (
          <g key={i} transform={`translate(${shard.x} ${shard.y})`}>
            <path className="buddy-shard" style={shard.style} d={`M0 ${-shard.size}L${shard.size * 0.7} ${shard.size * 0.3} ${-shard.size * 0.5} ${shard.size * 0.7}Z`} fill={shard.fill} />
          </g>
        ))}
      </g>
      <g className="buddy-pillar">
        <path d="M22-120H78V99H22Z" fill="#8fe3f7" opacity="0.5" />
        <path d="M36-120H64V99H36Z" fill="#f4feff" opacity="0.85" />
        <ellipse cx="50" cy="98" rx="42" ry="7" stroke="#3e9fd6" strokeWidth="2.4" />
      </g>
    </>
  ),
};

export default art;
