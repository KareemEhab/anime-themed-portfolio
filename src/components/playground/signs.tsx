import type { SignIndex } from "./logic";

type Stroke = [d: string, width?: number];

const LINE = "#2a1a0c";
const SKIN = "#f3b98a";
const SHADE = "#d98f5c";

/* Shadow puppet style hands: every finger is one thick stroke with an outline. */
const HANDS: Record<SignIndex, { back?: Stroke[]; front: Stroke[]; marks: string }> = {
  // Two hands clasped, four claws up.
  0: {
    back: [["M34 58 L27 26"], ["M66 58 L73 26"]],
    front: [["M44 58 L42 14"], ["M56 58 L58 14"], ["M34 64 H66", 26], ["M38 80 H62", 20]],
    marks: "M50 54V88M36 62h9M36 72h9M55 62h9M55 72h9",
  },
  // A fist resting on an open palm.
  1: {
    back: [["M12 78 H88", 16]],
    front: [["M36 46 H64", 32], ["M34 58 H60", 16], ["M88 78 L92 62", 11]],
    marks: "M40 34v18M50 33v19M60 34v18M36 60h22",
  },
  // Thumbs crossed, fingers spread like wings.
  2: {
    back: [["M44 60 L20 24"], ["M44 62 L11 38"], ["M56 60 L80 24"], ["M56 62 L89 38"]],
    front: [["M44 66 L9 54"], ["M56 66 L91 54"], ["M42 72 L18 70", 13], ["M58 72 L82 70", 13], ["M42 70 L55 40", 12], ["M58 70 L45 40", 12]],
    marks: "M38 78 Q50 86 62 78",
  },
  // One raised arm, the hand bent forward like a head.
  3: {
    back: [["M46 48 L78 54", 12]],
    front: [["M34 90 C22 66 30 40 48 34 L82 32", 22]],
    marks: "M52 28h26M54 37h26M28 74h14M31 82h14",
  },
  // Two fists with the outer fingers curled into horns.
  4: {
    back: [["M32 54 C8 48 8 18 26 20 C36 22 32 36 24 34", 11], ["M68 54 C92 48 92 18 74 20 C64 22 68 36 76 34", 11]],
    front: [["M34 64 H42", 30], ["M58 64 H66", 30], ["M46 80 H54", 16]],
    marks: "M50 52V84M32 54v14M40 53v15M60 53v15M68 54v14",
  },
};

export function SignIcon({ sign }: { sign: SignIndex }) {
  const { back = [], front, marks } = HANDS[sign];
  const layer = (strokes: Stroke[], fill: string) => (
    <>
      {strokes.map(([d, width = 14]) => (
        <path key={`o${d}`} d={d} stroke={LINE} strokeWidth={width + 5} />
      ))}
      {strokes.map(([d, width = 14]) => (
        <path key={d} d={d} stroke={fill} strokeWidth={width} />
      ))}
    </>
  );
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {layer(back, SHADE)}
      {layer(front, SKIN)}
      <path d={marks} stroke={LINE} strokeWidth="2.6" />
    </svg>
  );
}
