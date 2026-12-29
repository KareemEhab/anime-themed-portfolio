import type { ReactNode } from "react";
import { Boot, Hand, type BuddyArt } from "../rig";

type Pair = readonly [string, string];

interface Look extends Partial<BuddyArt> {
  ink: string;
  eyes: BuddyArt["eyes"];
  hair: ReactNode;
  /** Every color comes with its shade. */
  tone: Pair;
  shirt: Pair;
  vest: Pair;
  trousers: Pair;
  boots: Pair;
  /** Drawn on the chest, over the vest. */
  badge?: ReactNode;
  held?: ReactNode;
}

/** The second characters share one outfit cut: shirt, vest, belt and boots. The rest is their own. */
export function dress({ tone, shirt, vest, trousers, boots, badge, held, ...rest }: Look): BuddyArt {
  const { ink } = rest;
  return {
    skin: tone[0],
    skinShade: tone[1],
    blush: "#f08f7f",
    ghosts: 0,
    torso: (
      <>
        <path d="M40 56.5C47 55 55 55 61 56.5L63.4 80C55 82.8 46 82.8 38.4 80Z" fill={shirt[0]} />
        <path d="M40.4 60H60.8L64 82C55 85 46 85 37.8 82Z" fill={vest[0]} />
        <path d="M40.4 60 37.8 82 44.4 83.8 45.4 60Z" fill={vest[1]} stroke="none" />
        <path d="M43 60V55.6M58 60V55.6" stroke={vest[1]} strokeWidth="2.6" strokeLinecap="round" />
        {badge}
      </>
    ),
    arm: {
      width: 6.2,
      upper: shirt[0],
      lower: shirt[0],
      upperShade: shirt[1],
      lowerShade: shirt[1],
      end: <><Hand skin={tone[0]} ink={ink} /><path d="M36.4 71H44.6V74.4H36.4Z" fill={vest[0]} strokeWidth="1.2" /></>,
      held,
    },
    leg: { width: 7.4, upper: trousers[0], lower: trousers[0], upperShade: trousers[1], lowerShade: trousers[1], end: <Boot fill={boots[0]} shade={boots[1]} ink={ink} cuff={vest[0]} /> },
    ...rest,
  };
}

/** Starts one piece of an effect a little later than the one before it. */
export const later = (index: number, step: number, start = 0) => ({ animationDelay: `${(start + index * step).toFixed(2)}s` });
