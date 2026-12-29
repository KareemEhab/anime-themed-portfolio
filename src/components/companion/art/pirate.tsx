import { Boot, Hand, locks, type BuddyArt } from "../rig";

/** A young captain in a teal coat and a feathered hat, with an anchor on a rope. */
const ink = "#14202b";
const skin = "#c98a5e";
const skinShade = "#a2663f";
const coat = "#1f8a86";
const coatShade = "#13615f";
const gold = "#eec14f";
const hat = "#2b3560";
const hatShade = "#1c2444";
const hair = "#7a3320";

export const raft = (
  <g className="buddy-fx buddy-fx-cloud" stroke={ink} strokeWidth="1.8">
    <path d="M-34 86C-10 95 100 95 128 80 124 106 108 118 90 120H2C-16 118-30 104-34 86Z" fill="#9a5a2e" />
    <path d="M-30 95C-8 104 98 104 124 91 118 108 106 118 90 120H2C-14 118-26 108-30 95Z" fill="#6a3719" stroke="none" />
    <path d="M-34 86C-10 95 100 95 128 80" stroke="#e8b23a" strokeWidth="4" fill="none" />
    <path d="M-52 122Q-36 108-20 122 Q-4 108 12 122 28 108 44 122 60 108 76 122 92 108 108 122 124 108 140 122" stroke="#d9fff6" strokeWidth="5" fill="none" strokeLinecap="round" />
  </g>
);

const art: BuddyArt = {
  ink,
  skin,
  skinShade,
  ghosts: 0,
  eyes: { iris: "#2f7f6f", glow: "#9fe6cf", pupil: "#14202b", shape: "open", brow: "#5a2416", browTilt: 0.8 },
  back: <path d="M39 58C32 68 27 80 25 92 33 95 40 92 46 94 54 92 63 95 77 91 75 79 70 67 62 58Z" fill={coatShade} />,
  torso: (
    <>
      <path d="M40.6 56.5C47 55 55 55 60.4 56.5L62.6 80.4C55 82.8 46.5 82.8 39 80.4Z" fill="#f4ead6" />
      <path d="M40.6 56.6 47 56 45 81.2 38.8 80.4ZM60.4 56.6 56.4 56 58.4 81.2 62.8 80.4Z" fill={coat} />
      <path d="M45 72.6Q52 75 58.6 72.6L58.8 77.4Q52 79.6 45 77.4Z" fill="#7b4a2a" strokeWidth="1.2" />
      <rect x="49.4" y="72.6" width="5" height="5" rx="1" fill={gold} strokeWidth="1.1" />
    </>
  ),
  arm: {
    width: 6.8,
    upper: coat,
    lower: coat,
    upperShade: coatShade,
    lowerShade: coatShade,
    end: (<><Hand skin={skin} ink={ink} /><path d="M35.6 69H45.4V74H35.6Z" fill={gold} strokeWidth="1.3" /></>),
  },
  leg: { width: 7.6, upper: "#efe2c8", lower: "#efe2c8", upperShade: "#c9b48e", lowerShade: "#c9b48e", end: <Boot fill="#5b3420" shade="#3b2013" ink={ink} cuff="#8a5533" /> },
  collar: <path d="M42 55.4 51.4 63 60 55.4 62 60 51.6 67 40 60Z" fill="#e4643c" strokeWidth="1.4" />,
  hairBack: <path d={locks([[30, 26], [24, 40], [28, 41], [25, 54], [34, 50], [70, 48], [79, 52], [75, 40], [80, 37], [74, 24]], 0.1, -0.04)} fill="#54210f" />,
  hair: (
    <>
      <path d={locks([[30, 22], [27, 40], [33, 32], [38, 35], [44, 25], [54, 33], [60, 25], [69, 34], [72, 27], [76, 38], [75, 20]], 0.1, -0.05)} fill={hair} />
      <path d="M34 13C36-3 45-9 54-9 64-9 71-2 73 13Z" fill={hat} />
      <path d="M12 9C24 13 34 9 40 4 48 11 60 11 67 4 73 9 83 12 94 7 90 20 74 25 53 25 32 25 16 21 12 9Z" fill={hat} />
      <path d="M17 13C28 18 40 20 53 20 67 20 80 18 90 12" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M61-9C67-6 71 1 72.6 8L66 5C66-1 64-5 61-9Z" fill={hatShade} stroke="none" />
      <path d="M30 8C18 2 10-8 14-19 24-19 33-9 36 5Z" fill="#f0774d" /><path d="M32 5C26-3 21-10 17-15" stroke="#ffd1b8" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="53.4" cy="13.6" r="3.2" fill={gold} strokeWidth="1.2" />
    </>
  ),
  fxFront: (
    <>
      {raft}
      <g className="buddy-fx buddy-fx-throw" stroke={ink} strokeWidth="1.6">
        <path className="buddy-throw-rope" d="M58 62H150V66H58Z" fill="#d8b071" />
        <g className="buddy-throw-end" fill="#8fa3b5">
          <path d="M148 60H172V68H148ZM154 48H160V80H154Z" />
          <path d="M168 40C192 46 192 82 168 88L174 78C182 72 182 56 174 50Z" />
          <circle cx="148" cy="64" r="6" fill="none" strokeWidth="3" />
        </g>
      </g>
    </>
  ),
};

export default art;
