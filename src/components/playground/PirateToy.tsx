"use client";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { burstFrom } from "@/lib/bus";
import { gamePlayed } from "@/lib/cast";
import { play } from "@/lib/sound";
import { DIGS, MAP_SIZE, digClue, digDistance } from "./logic";
import { Status } from "./kit";

const CELLS = MAP_SIZE * MAP_SIZE;
const newSpot = () => Math.floor(Math.random() * CELLS);
const HEAT = ["#ffd34a", "#e8622c", "#e29a3a", "#8fb8a0", "#5d9bab"];

export default function PirateToy() {
  const [spot, setSpot] = useState(newSpot);
  const [dug, setDug] = useState<number[]>([]);
  const [focus, setFocus] = useState(12);
  const [message, setMessage] = useState(`The chest is under one of these squares. You have ${DIGS} digs.`);
  const grid = useRef<HTMLDivElement>(null);
  const found = dug.includes(spot);
  const over = found || dug.length >= DIGS;

  function dig(cell: number, square: Element) {
    setFocus(cell);
    if (over || dug.includes(cell)) return;
    const steps = digDistance(cell, spot);
    const next = [...dug, cell];
    setDug(next);
    if (steps === 0 || next.length === DIGS) gamePlayed("pirate");
    if (steps === 0) {
      setMessage(`You found it in ${next.length} ${next.length === 1 ? "dig" : "digs"}! It's full of snacks.`);
      play("success");
      burstFrom(square, 3);
      return;
    }
    play("hit");
    burstFrom(square, 0.5);
    setMessage(next.length === DIGS ? "Out of digs. The X shows where it was." : `${digClue(steps)} ${DIGS - next.length} left.`);
  }

  function move(event: KeyboardEvent) {
    const row = Math.floor(focus / MAP_SIZE), column = focus % MAP_SIZE;
    const to = { ArrowUp: [row - 1, column], ArrowDown: [row + 1, column], ArrowLeft: [row, column - 1], ArrowRight: [row, column + 1] }[event.key];
    if (!to) return;
    event.preventDefault();
    if (to.some((value) => value < 0 || value >= MAP_SIZE)) return;
    const next = to[0] * MAP_SIZE + to[1];
    setFocus(next);
    (grid.current?.children[next] as HTMLElement | undefined)?.focus();
  }

  function restart() {
    setSpot(newSpot());
    setDug([]);
    setMessage(`New map. ${DIGS} digs.`);
    play("open");
  }

  return (
    <div className="toy-pirate">
      <div className="toy-pirate-map">
        <svg viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice" className="toy-scene" aria-hidden="true">
          <path d="M0 0H600V320H0z" fill="#2f8f98" /><path d="M20 60q14 -12 28 0t28 0M500 40q14 -12 28 0t28 0M30 260q14 -12 28 0t28 0M516 282q14 -12 28 0t28 0M22 160q12 -10 24 0M556 170q12 -10 24 0" fill="none" stroke="#bff3ec" strokeWidth="4" strokeLinecap="round" />
          <path d="M126 40C190 -6 300 18 380 10C470 4 516 66 506 140C528 220 480 306 380 304C300 318 210 316 150 292C84 270 92 200 100 150C88 100 94 62 126 40z" fill="#f0dca4" stroke="#7a4a26" strokeWidth="5" />
          <path d="M126 40C190 -6 300 18 380 10C470 4 516 66 506 140C528 220 480 306 380 304C300 318 210 316 150 292C84 270 92 200 100 150C88 100 94 62 126 40z" fill="none" stroke="#fff3cf" strokeWidth="16" strokeOpacity=".5" transform="translate(12 6) scale(.96)" />
        </svg>
        <div className="toy-pirate-grid" ref={grid} role="group" aria-label="Treasure map" onKeyDown={move}>
          {Array.from({ length: CELLS }, (_, cell) => {
            const open = dug.includes(cell);
            const chest = cell === spot && over;
            const steps = digDistance(cell, spot);
            const name = `Row ${Math.floor(cell / MAP_SIZE) + 1}, column ${(cell % MAP_SIZE) + 1}`;
            return (
              <button
                key={cell}
                type="button"
                tabIndex={cell === focus ? 0 : -1}
                aria-label={chest ? `${name}, the chest` : open ? `${name}, dug, ${steps} away` : name}
                aria-disabled={over || open || undefined}
                data-open={open || undefined}
                style={open ? ({ "--heat": HEAT[Math.min(steps, HEAT.length - 1)] } as CSSProperties) : undefined}
                onClick={(event) => dig(cell, event.currentTarget)}
              >
                {chest ? <Chest found={found} /> : open ? steps : null}
              </button>
            );
          })}
        </div>
      </div>
      <div className="toy-row">
        <button type="button" className="toy-button toy-button-big" onClick={restart}>New map</button>
        <Status>{message}</Status>
      </div>
    </div>
  );
}

function Chest({ found }: { found: boolean }) {
  if (!found) return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 9 31 31M31 9 9 31" stroke="#b8261f" strokeWidth="7" strokeLinecap="round" /></svg>;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="toy-pirate-chest">
      <path d="M6 17 3 7C8 1 32 1 37 7L34 17z" fill="#6a3719" stroke="#2c1a0e" strokeWidth="2" /><path d="M7 18C10 9 30 9 33 18z" fill="#ffd34a" stroke="#2c1a0e" strokeWidth="1.500" />
      <path d="M6 17H34V35H6z" fill="#8a4d26" stroke="#2c1a0e" strokeWidth="2" /><path d="M6 17H11V35H6zM29 17H34V35H29zM17 16H23V24H17z" fill="#e8b23a" stroke="#2c1a0e" strokeWidth="1.500" />
    </svg>
  );
}
