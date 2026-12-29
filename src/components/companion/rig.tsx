import type { CSSProperties, ReactNode } from "react";

/**
 * Shared chibi skeleton. Everything is drawn on a 100 x 100 stage with the feet at y = 99,
 * facing right. Each joint is a group whose own origin sits on the joint, so companion.css
 * can pose every character with plain rotations.
 */

export type Expression = "normal" | "happy" | "surprised" | "dizzy";

export interface LimbArt {
  width: number;
  upper: string;
  lower: string;
  upperShade: string;
  lowerShade: string;
  /** Hand or boot, drawn over the lower half in stage coordinates of the near limb. */
  end: ReactNode;
  /** Drawn on top of the upper half, such as a sleeve edge or a strap. */
  detail?: ReactNode;
  /** Extra piece held in the near hand only. */
  held?: ReactNode;
  heldFar?: ReactNode;
}

export interface EyeArt {
  iris: string;
  glow: string;
  pupil: string;
  shape: "open" | "sharp" | "round";
  brow: string;
  /** Lifts the inner end of the brows when negative. */
  browTilt?: number;
  white?: string;
}

export interface BuddyArt {
  ink: string;
  skin: string;
  skinShade: string;
  blush?: string;
  eyes: EyeArt;
  mouths?: Partial<Record<Expression, ReactNode>>;
  /** Behind the whole body: wings, cape, swords on the back. */
  back?: ReactNode;
  torso: ReactNode;
  /** Swings from the waist: coat tails, belt ends. */
  flap?: ReactNode;
  arm: LimbArt;
  leg: LimbArt;
  collar?: ReactNode;
  hairBack?: ReactNode;
  ear?: boolean;
  faceMarks?: ReactNode;
  hair: ReactNode;
  /** Swings from the back of the head: headband ends. */
  tail?: ReactNode;
  /** Effects drawn around the body. They turn and flip with it. */
  fxBack?: ReactNode;
  fxFront?: ReactNode;
  /** Effects that stay upright, drawn over the character. */
  overlay?: ReactNode;
  /** What is left behind when the character is gone. */
  decoy?: ReactNode;
  /** How many copies of the character the theme needs. */
  ghosts: number;
}

type Pt = readonly [number, number];
const n = (value: number) => Math.round(value * 100) / 100;

/**
 * Thorn shaped locks. Points alternate between valleys and tips; each side is a curve, so
 * the locks sweep in one direction like brushed hair.
 */
export function locks(points: readonly Pt[], out = 0.16, back = -0.06, close = ""): string {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i += 1) {
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    const bend = i % 2 === 1 ? out : back;
    const cx = (ax + bx) / 2 + (by - ay) * bend;
    const cy = (ay + by) / 2 - (bx - ax) * bend;
    d += `Q${n(cx)} ${n(cy)} ${bx} ${by}`;
  }
  return `${d}${close}Z`;
}

function Joint({ x, y, className, children }: { x: number; y: number; className: string; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <g transform={`translate(${-x} ${-y})`}>{children}</g>
      </g>
    </g>
  );
}

interface LimbProps {
  art: LimbArt;
  ink: string;
  x: number;
  y: number;
  a: number;
  b: number;
  side: "n" | "f";
  kind: "arm" | "leg";
  lower: string;
}

/** Two halves drawn as outlines first and fills second, so the bend has no seam. */
function Limb({ art, ink, x, y, a, b, side, kind, lower }: LimbProps) {
  const far = side === "f";
  const mid = y + a;
  const end = mid + b;
  const upperFill = far ? art.upperShade : art.upper;
  const lowerFill = far ? art.lowerShade : art.lower;
  const outline = art.width + 3.2;
  return (
    <Joint x={x} y={y} className={`buddy-${kind}-${side}`}>
      <path d={`M${x} ${y}V${mid}`} stroke={ink} strokeWidth={outline} strokeLinecap="round" />
      <Joint x={x} y={mid} className={`buddy-${lower}-${side}`}>
        <path d={`M${x} ${mid}V${end}`} stroke={ink} strokeWidth={outline} />
        {far ? art.heldFar : art.held}
      </Joint>
      <path d={`M${x} ${y}V${mid}`} stroke={upperFill} strokeWidth={art.width} strokeLinecap="round" />
      <Joint x={x} y={mid} className={`buddy-${lower}-${side}`}>
        <path d={`M${x} ${mid}V${end}`} stroke={lowerFill} strokeWidth={art.width} />
        <circle cx={x} cy={mid} r={art.width / 2} fill={lowerFill} stroke="none" />
        {!far && <path d={`M${x - art.width * 0.34} ${mid - 0.6}V${end}`} stroke={art.lowerShade} strokeWidth={art.width * 0.3} strokeLinecap="round" />}
        {art.end}
      </Joint>
      {!far && (
        <path d={`M${x - art.width * 0.34} ${y}V${mid - 0.6}`} stroke={art.upperShade} strokeWidth={art.width * 0.3} strokeLinecap="round" />
      )}
      {art.detail}
    </Joint>
  );
}

const WHITES = {
  open: "M-4.7-2.6C-4-6.6 3.8-7 4.8-2.6 5 2.6 3.3 6.1 0 6.2-3.4 6.1-5 2.2-4.7-2.6Z",
  sharp: "M-4.9-2.2C-3.4-4.9 2.8-5.4 5-2.6 4.9 2 3.2 4.9.2 5-3 5-4.7 2-4.9-2.2Z",
  round: "M-6 0A6 6.2 0 1 1 6 0A6 6.2 0 1 1-6 0Z",
};
const LASHES = {
  open: "M-6.2-1.2C-5.8-6.9 2.4-9.3 5.9-3.4 6.1-2.6 5.6-2 5-2.5 2.4-5.9-3-5.6-4.4-1.6-4.9-.4-6-.2-6.2-1.2Z",
  sharp: "M-6.6-1.4C-4.8-5.8 2.6-8 6.3-3.5 6.6-2.7 5.8-1.9 5.1-2.4 2.4-4.6-2.6-4.3-4.6-1.5-5.3-.5-6.6-.4-6.6-1.4Z",
  round: "",
};

function Eye({ art, x, scale }: { art: EyeArt; x: number; scale: number }) {
  const round = art.shape === "round";
  const tall = art.shape === "sharp" ? 0.86 : 1;
  return (
    <g transform={`translate(${x} 37) scale(${scale} 1)`} stroke="none">
      <path d={WHITES[art.shape]} fill={art.white ?? "#fffdf8"} stroke={round ? "#120d1a" : "none"} strokeWidth={round ? 1.7 : 0} />
      <g className="buddy-iris">
        <g className="buddy-iris-size">
          {round ? (
            <>
              <circle r="2.9" fill={art.iris} />
              <circle r="1.3" fill={art.pupil} />
              <circle cx="-1" cy="-1.2" r="0.8" fill="#fff" />
            </>
          ) : (
            <g transform={`scale(1 ${tall})`}>
              <ellipse cy="0.3" rx="3.5" ry="5" fill={art.iris} />
              <path d="M-3 2.4C-2 5.6 2 5.6 3 2.4 1.6 1 -1.6 1 -3 2.4Z" fill={art.glow} />
              <ellipse cy="-0.3" rx="1.7" ry="2.7" fill={art.pupil} />
              <circle cx="-1.3" cy="-2.5" r="1.5" fill="#fff" />
              <circle cx="1.5" cy="2.5" r="0.75" fill="#fff" />
            </g>
          )}
        </g>
      </g>
      {!round && <path d={LASHES[art.shape]} fill={art.pupil} />}
    </g>
  );
}

function Face({ art }: { art: BuddyArt }) {
  const { eyes, ink } = art;
  const line = { stroke: ink, strokeWidth: 1.5, strokeLinecap: "round" as const, fill: "none" };
  const tilt = eyes.browTilt ?? 0;
  const mouths = art.mouths ?? {};
  return (
    <>
      {art.blush && (
        <g fill={art.blush} stroke="none" opacity="0.55">
          <ellipse cx="38" cy="44.6" rx="3.6" ry="1.9" />
          <ellipse cx="68" cy="44.6" rx="2.8" ry="1.9" />
        </g>
      )}
      {art.faceMarks}
      <g className="buddy-m-normal">{mouths.normal ?? <path d="M53 48Q56 50.2 59 47.7" {...line} />}</g>
      <g className="buddy-m-happy">
        {mouths.happy ?? (
          <>
            <path d="M50.5 46.2Q56 47.6 61 45.8 60.6 52 55.8 52.1 51.2 52 50.5 46.2Z" fill="#7a1f2c" stroke={ink} strokeWidth="1.3" />
            <path d="M52.8 50.6Q56 48.2 59.2 50.4 57.8 51.7 55.8 51.6 54 51.6 52.8 50.6Z" fill="#ef7f7a" stroke="none" />
          </>
        )}
      </g>
      <g className="buddy-m-surprised">
        {mouths.surprised ?? <ellipse cx="56" cy="49" rx="2.3" ry="2.9" fill="#7a1f2c" stroke={ink} strokeWidth="1.3" />}
      </g>
      <g className="buddy-m-dizzy">{mouths.dizzy ?? <path d="M50.5 49.4Q52 47 53.8 49T57 49 60.6 48.6" {...line} />}</g>

      <Joint x={54} y={38} className="buddy-lids">
        <g className="buddy-e-open">
          <Eye art={eyes} x={45.5} scale={1} />
          <Eye art={eyes} x={63} scale={0.88} />
        </g>
        <g className="buddy-e-happy" stroke={eyes.shape === "round" ? ink : eyes.pupil} strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M40.6 38.6Q45.4 32 50.2 38.4" />
          <path d="M59 38.4Q63 32 67.2 38.6" />
        </g>
        <g className="buddy-e-dizzy" stroke={eyes.shape === "round" ? ink : eyes.pupil} strokeWidth="1.5" strokeLinecap="round" fill="none">
          <path d="M45.5 37.4a.9.9 0 0 1 1.4 1 2.4 2.4 0 0 1-4.2-.6 3.8 3.8 0 0 1 6.8-2.2 4.6 4.6 0 0 1-1.6 6.6" />
          <path d="M63 37.4a.9.9 0 0 1 1.2 1 2.2 2.2 0 0 1-3.8-.6 3.5 3.5 0 0 1 6.2-2.2 4.4 4.4 0 0 1-1.4 6.4" />
        </g>
      </Joint>
      {eyes.shape !== "round" && (
        <g className="buddy-brows" stroke={eyes.brow} strokeWidth="1.9" strokeLinecap="round" fill="none">
          <path d={`M40.4 ${27.6 - tilt * 0.4}Q45 25.6 49.4 ${27.4 + tilt}`} />
          <path d={`M59.6 ${27.4 + tilt}Q63.4 25.6 67.2 ${27.6 - tilt * 0.4}`} />
        </g>
      )}
    </>
  );
}

export const FACE = "M29.5 30C28.6 43 37 54.6 52.5 55 66 54.6 74 44.6 73.6 30 73.4 14 63 8 51.5 8 38 8 30 15 29.5 30Z";

export function Rig({ art }: { art: BuddyArt }) {
  const { ink } = art;
  return (
    <svg className="buddy-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false" fill="none" strokeLinejoin="round">
      {art.fxBack}
      <Joint x={50} y={62} className="buddy-body">
        <g stroke={ink} strokeWidth="1.7">
          {art.back && (
            <Joint x={49} y={60} className="buddy-back">
              {art.back}
            </Joint>
          )}
          <g transform="translate(19 0)">
            <Limb art={art.arm} ink={ink} x={40.5} y={60} a={8} b={7} side="f" kind="arm" lower="fore" />
          </g>
          <g transform="translate(10.5 0)">
            <Limb art={art.leg} ink={ink} x={45} y={79} a={7.5} b={7} side="f" kind="leg" lower="shin" />
          </g>
          <Limb art={art.leg} ink={ink} x={45} y={79} a={7.5} b={7} side="n" kind="leg" lower="shin" />
          <g className="buddy-torso">{art.torso}</g>
          {art.flap && (
            <Joint x={50} y={74} className="buddy-flap">
              {art.flap}
            </Joint>
          )}
          <Joint x={51} y={56} className="buddy-head">
            {art.tail && (
              <Joint x={30} y={25} className="buddy-tail">
                {art.tail}
              </Joint>
            )}
            {art.hairBack}
            <path d={FACE} fill={art.skin} />
            <path
              d="M30.4 30C29.6 43 37.5 53.6 52.5 54 60 53.8 65.6 50.4 69 45.6 62 50.6 52 51.4 44.6 47.6 36.6 43.4 34 36 34.4 26Z"
              fill={art.skinShade}
              stroke="none"
            />
            {art.ear !== false && (
              <>
                <path d="M32.6 35.4C29.4 32.6 26.4 35 27.4 39 28.2 42.4 31 44 33.4 42.6" fill={art.skin} />
                <path d="M31.6 37.2C30 36.6 29.2 38 30.4 40" strokeWidth="1.1" />
              </>
            )}
            <Face art={art} />
            {art.hair}
          </Joint>
          {art.collar}
          <Limb art={art.arm} ink={ink} x={40.5} y={60} a={8} b={7} side="n" kind="arm" lower="fore" />
        </g>
      </Joint>
      {art.fxFront}
    </svg>
  );
}

export function Hand({ skin, ink }: { skin: string; ink: string }) {
  return (
    <g fill={skin} stroke={ink} strokeWidth="1.6">
      <circle cx="40.5" cy="76.6" r="3.3" />
      <path d="M42.6 74.6Q45 75 44.4 77.2" fill={skin} strokeWidth="1.2" />
    </g>
  );
}

/** Boot for the near leg. `cuff` is the band at its top. */
export function Boot({ fill, shade, ink, cuff, sole }: { fill: string; shade: string; ink: string; cuff?: string; sole?: string }) {
  return (
    <g stroke={ink} strokeWidth="1.6">
      <path d="M41 89.6H49.2L49.6 93C52.6 93.4 54.8 95 54.6 98.6H41.2C40.4 95.6 40.6 92.6 41 89.6Z" fill={fill} />
      <path d="M41.9 91.5C41.6 94 41.7 96.2 42 97.8H46C44.6 96 44 93.6 44.2 91.5Z" fill={shade} stroke="none" />
      {sole && <path d="M41.2 97.4H54.4" stroke={sole} strokeWidth="1.8" />}
      {cuff && <path d="M40.4 87.8H49.8V91H40.4Z" fill={cuff} />}
    </g>
  );
}

const PUFFS: readonly (readonly [number, number, number])[] = [
  [50, 56, 25], [27, 64, 17], [74, 63, 18], [33, 40, 16], [64, 37, 18], [48, 26, 12], [40, 80, 15], [62, 81, 15], [15, 80, 9], [87, 82, 9],
];

/** One cloud of smoke that swells and fades. Outlines sit under the fills, so the puffs read as one shape. */
export function Smoke({ fill, shade, ink, className }: { fill: string; shade: string; ink: string; className: string }) {
  const puff = (key: string, children: (r: number) => ReactNode) =>
    PUFFS.map(([x, y, r], i) => (
      <g key={`${key}${i}`} transform={`translate(${x} ${y})`}>
        <g className="buddy-puff" style={{ "--px": `${n((x - 50) * 0.55)}px`, "--py": `${n((y - 62) * 0.5)}px` } as CSSProperties}>
          {children(r)}
        </g>
      </g>
    ));
  return (
    <g className={`buddy-smoke ${className}`}>
      {puff("a", (r) => <circle r={r + 1.8} fill={ink} />)}
      {puff("b", (r) => <circle r={r} fill={shade} />)}
      {puff("c", (r) => <circle cx={n(-r * 0.1)} cy={n(-r * 0.16)} r={n(r * 0.84)} fill={fill} />)}
    </g>
  );
}
