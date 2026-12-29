"use client";
import { useState } from "react";
import { burstFrom } from "@/lib/bus";
import { gamePlayed } from "@/lib/cast";
import { play } from "@/lib/sound";
import { BALANCE_ROUNDS, ELEMENTS, balances, nextElement, type ElementIndex } from "./logic";
import { Status } from "./kit";

const COLORS = ["#f2e6b8", "#6fbdd6", "#a9bf72", "#f0935c"];
const MARKS = [
  "M6 16H26C34 16 34 6 27 6M6 24H34C42 24 42 34 34 34M6 32H20",
  "M22 5C32 18 36 24 32 32 27 40 16 40 12 32 8 24 12 18 22 5Z",
  "M5 37 16 13 24 25 30 17 40 37Z",
  "M22 4C24 14 36 19 34 31 32 40 13 41 10 31 8 23 15 21 15 12 21 15 23 10 22 4Z",
];
const WHY = ["Wind wears the stone down.", "Water puts the fire out.", "Stone holds the water back.", "Fire uses up the wind."];
const anyElement = () => Math.floor(Math.random() * 4) as ElementIndex;
const another = (last: ElementIndex) => nextElement(last, Math.random());

const Mark = ({ kind }: { kind: ElementIndex }) => (
  <svg viewBox="0 0 44 44" aria-hidden="true"><path d={MARKS[kind]} fill={kind === 0 ? "none" : "#fff"} fillOpacity="0.7" stroke="#14302b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function ElementToy() {
  const [asked, setAsked] = useState<ElementIndex>(anyElement);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Which element balances this one?");
  const over = round === BALANCE_ROUNDS;

  function answer(kind: ElementIndex, button: Element) {
    if (over) return;
    const right = balances(kind, asked);
    const total = score + (right ? 1 : 0);
    const next = round + 1;
    const fix = ELEMENTS.findIndex((_, i) => balances(i as ElementIndex, asked));
    setScore(total);
    setRound(next);
    burstFrom(button, right ? 1.4 : 0.5);
    if (next === BALANCE_ROUNDS) {
      gamePlayed("element");
      play("success");
      setMessage(`${WHY[fix]} You balanced ${total} of ${BALANCE_ROUNDS}.`);
      return;
    }
    play(right ? "hit" : "close");
    setMessage(right ? `Yes. ${WHY[fix]}` : `No, it was ${ELEMENTS[fix].toLowerCase()}. ${WHY[fix]}`);
    setAsked(another(asked));
  }

  return (
    <div className="toy-element">
      <div className="toy-element-stage" style={{ background: COLORS[asked] }}>
        <div key={round} className="toy-element-asked"><Mark kind={asked} /><strong>{over ? "Balanced" : ELEMENTS[asked]}</strong></div>
        <p>{over ? "Done" : `Round ${round + 1} of ${BALANCE_ROUNDS}`}</p>
      </div>
      <div className="toy-element-row" role="group" aria-label="Elements">
        {ELEMENTS.map((name, i) => (
          <button key={name} type="button" aria-disabled={over || undefined} style={{ background: COLORS[i] }} onClick={(event) => answer(i as ElementIndex, event.currentTarget)}>
            <Mark kind={i as ElementIndex} />{name}
          </button>
        ))}
      </div>
      <div className="toy-row">
        <button type="button" className="toy-button toy-button-big" onClick={() => { setRound(0); setScore(0); setAsked(anyElement()); setMessage("Which element balances this one?"); play("open"); }}>Start over</button>
        <Status>{message}</Status>
      </div>
    </div>
  );
}
