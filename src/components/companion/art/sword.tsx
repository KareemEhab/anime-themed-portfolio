import type { CSSProperties } from "react";
import { Boot, Hand, type BuddyArt } from "../rig";

const ink = "#0f1219";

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
  skin: "#a9704b",
  skinShade: "#86532f",
  blush: "#f09f8d",
  ghosts: 0,
  eyes: { iris: "#3f9a6a", glow: "#b5f0c8", pupil: "#10131c", shape: "sharp", brow: "#8f9aa6", browTilt: 0.8 },
  back: (
    <>
      <g className="buddy-sheathed">
        <g transform="translate(24 48) rotate(-42)">{dark}</g>
        <g transform="translate(77 47) rotate(42)">{pale}</g>
      </g>
      <path d="M40 58C26 58 14 64 2 60 6 68 4 74-2 78 14 80 30 74 44 66Z" fill="#c4552e" />
    </>
  ),
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill="#3f8f63" />
      <path d="M40.6 60 39.4 80C42 81 44 81.2 46 81.4L45 60Z" fill="#2a6846" stroke="none" />
      <path d="M39 73Q51 77 62.400 73V78Q51 82 38.600 78Z" fill="#7b4a2a" /><path d="M51 57V72" stroke="#f0e2b8" strokeWidth="2.200" />
    </>
  ),
  flap: <path d="M39 78 34 90 44 88 51 92 58 88 68 90 63 78Z" fill="#3f8f63" />,
  arm: {
    width: 6.400, upper: "#f0e2b8", lower: "#7b4a2a", upperShade: "#cdb986", lowerShade: "#54301a", end: <Hand skin="#a9704b" ink={ink} />,
    held: <g className="buddy-drawn" transform="translate(40.5 76.6) rotate(38)">{dark}</g>,
    heldFar: <g className="buddy-drawn" transform="translate(40.5 76.6) rotate(-38)">{pale}</g>,
  },
  leg: { width: 7, upper: "#d8c79a", lower: "#d8c79a", upperShade: "#b09c6a", lowerShade: "#b09c6a", end: <Boot fill="#7b4a2a" shade="#54301a" ink={ink} cuff="#c4552e" /> },
  collar: <path d="M34 54C42 60 61 60 69 54L71 62C60 70 43 70 33 62Z" fill="#c4552e" />,
  hairBack: <path d="M29 34C25 14 37 3 52 3 68 3 79 14 75 34L72 40H32Z" fill="#9aa6b2" />,
  hair: (
    <>
      <path d="M28 35C22 13 37 1 54 2 71 3 81 16 75 35L70 25C58 25 46 21 41 14 39 23 34 29 28 35Z" fill="#dfe6ec" />
      <path d="M46 8C54 5 64 8 70 15" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" />
      <path d="M27 34 22 50 31 46Z" fill="#dfe6ec" /><path d="M23 44 31 44" stroke="#c4552e" strokeWidth="2.400" />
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
