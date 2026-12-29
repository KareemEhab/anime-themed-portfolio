"use client";
import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { burstFrom } from "@/lib/bus";
import { reducedMotion } from "@/lib/motion";
import { gamePlayed } from "@/lib/cast";
import { play } from "@/lib/sound";
import { SIGNS, TECHNIQUES, signSequence, signsInRound, techniqueFor, type SignIndex } from "./logic";
import { Status, now, useTimers } from "./kit";
import { SignIcon } from "./signs";

type Phase = "idle" | "watch" | "repeat" | "technique" | "failed";

const ALL = [0, 1, 2, 3, 4] as const satisfies readonly SignIndex[];

function Traveller() {
  return (
    <svg viewBox="0 0 100 120" aria-hidden="true">
      <path d="M36 108v8M62 108v8" stroke="#2a1a0c" strokeWidth="9" strokeLinecap="round" />
      <path d="M50 48 C24 50 16 84 14 106 Q50 118 86 106 C84 84 76 50 50 48Z" fill="#17406f" stroke="#2a1a0c" strokeWidth="3.5" />
      <path d="M32 66 L26 104M68 66 L74 104" stroke="#2f649e" strokeWidth="4" strokeLinecap="round" />
      <path d="M30 54 Q50 68 70 54 L72 64 Q50 78 28 64Z" fill="#c4320a" stroke="#2a1a0c" strokeWidth="3" />
      <path d="M70 60 C84 58 92 68 98 62 C96 76 84 78 70 70Z" fill="#c4320a" stroke="#2a1a0c" strokeWidth="3" />
      <ellipse cx="50" cy="42" rx="21" ry="17" fill="#f3b98a" stroke="#2a1a0c" strokeWidth="3" />
      <path d="M41 42v5M59 42v5" stroke="#2a1a0c" strokeWidth="4" strokeLinecap="round" />
      <path d="M46 52q4 3 8 0" stroke="#2a1a0c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M50 4 L98 38 Q50 48 2 38Z" fill="#dfb35a" stroke="#2a1a0c" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M50 6 L30 41M50 6 L50 43M50 6 L70 41" stroke="#a87a2c" strokeWidth="2.4" />
    </svg>
  );
}

const LEAF = "M0 0 C8 -14 26 -14 34 0 C26 12 8 12 0 0Z";

function Whirl({ size }: { size: number }) {
  return (
    <svg className="toy-ninja-whirl" style={{ "--size": size } as CSSProperties} viewBox="-100 -100 200 200" aria-hidden="true">
      <circle r="58" fill="#dff0c4" opacity=".85" />
      <circle r="40" fill="#fffdf6" />
      {[0, 1, 2].map((ring) => (
        <g key={ring} className="toy-ninja-ring" style={{ "--n": ring } as CSSProperties}>
          {Array.from({ length: 6 + ring * 2 }, (_, i) => (
            <g key={i} transform={`rotate(${(i * 360) / (6 + ring * 2)}) translate(${32 + ring * 23} 0) rotate(74)`}>
              <path d={LEAF} fill={["#4d8a3a", "#7bb04a", "#c4320a"][ring]} stroke="#2a1a0c" strokeWidth="2" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

function Crowd({ count }: { count: number }) {
  return (
    <div className="toy-ninja-crowd" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const side = i % 2 ? 1 : -1;
        const rank = Math.ceil(i / 2);
        return (
          <span key={i} style={{ "--x": `${side * rank * 74}%`, "--n": i, zIndex: 9 - rank } as CSSProperties}>
            <Traveller />
          </span>
        );
      })}
    </div>
  );
}

function Flock({ lanterns }: { lanterns: boolean }) {
  return (
    <div className="toy-ninja-flock" aria-hidden="true">
      {Array.from({ length: 11 }, (_, i) => (
        <span key={i} style={{ "--x": `${((i * 4) % 11) * 8 - 40}cqw`, "--y": `${-44 - ((i * 31) % 80)}px`, "--n": i, "--turn": `${((i * 29) % 40) - 20}deg` } as CSSProperties}>
          <svg viewBox="-30 -24 60 48" width="60" height="48">
            {lanterns ? (
              <>
                <rect x="-7" y="-21" width="14" height="5" fill="#2a1a0c" />
                <path d="M-15 -16h30q7 16 0 32h-30q-7 -16 0 -32z" fill={i % 2 ? "#c4320a" : "#ffb52e"} stroke="#2a1a0c" strokeWidth="2.5" />
                <path d="M-18 -5h36M-18 6h36" stroke="#2a1a0c" strokeWidth="1.6" opacity=".6" />
              </>
            ) : (
              <>
                <path d="M-6 4 L-26 -18 L6 -4Z" fill="#fffdf6" stroke="#2a1a0c" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M-8 6 L4 -22 L12 2Z" fill="#dfe8ee" stroke="#2a1a0c" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M-14 8 L14 2 L26 -10 L22 6 L4 16Z" fill="#fffdf6" stroke="#2a1a0c" strokeWidth="2.2" strokeLinejoin="round" />
              </>
            )}
          </svg>
        </span>
      ))}
    </div>
  );
}

function Technique({ round }: { round: number }) {
  const kind = techniqueFor(round);
  return (
    <div className="toy-ninja-technique">
      {kind === 1 || kind === 4 ? (
        <Crowd count={kind === 1 ? 3 : 7} />
      ) : (
        <>
          <Crowd count={1} />
          {kind === 0 && <Whirl size={0.62} />}
          {kind === 5 && <Whirl size={1.15} />}
          {(kind === 2 || kind === 3) && <Flock lanterns={kind === 3} />}
        </>
      )}
      <p className="toy-ninja-name" aria-hidden="true">
        {TECHNIQUES[kind]}
      </p>
    </div>
  );
}

const SMOKE = [[96, 122, 46], [132, 78, 52], [172, 124, 66], [214, 80, 54], [250, 124, 44], [168, 62, 42]] as const;

export default function NinjaToy() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [round, setRound] = useState(1);
  const [best, setBest] = useState(0);
  const [lit, setLit] = useState<{ sign: SignIndex; id: number } | null>(null);
  const [step, setStep] = useState(0);
  const [message, setMessage] = useState("Press Start when you are ready.");
  const [spoken, setSpoken] = useState("");
  const seed = useRef(0);
  const flash = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const timers = useTimers();
  const total = signsInRound(round);
  const running = phase !== "idle" && phase !== "failed";

  function light(sign: SignIndex, ms: number) {
    const id = ++flash.current;
    setLit({ sign, id });
    timers.after(ms, () => setLit((current) => (current?.id === id ? null : current)));
  }

  function show(next: number) {
    const list = signSequence(seed.current, signsInRound(next));
    const beat = Math.max(480, 780 - next * 35);
    setRound(next);
    setStep(0);
    setPhase("watch");
    setMessage(`Round ${next}. Watch closely.`);
    // Heard by screen readers only, so the signs can be memorised without seeing them.
    setSpoken(` Signs: ${list.map((sign) => SIGNS[sign]).join(", ")}.`);
    list.forEach((sign, i) => {
      timers.after(450 + i * beat, () => {
        light(sign, beat - 150);
        play("tap");
      });
    });
    timers.after(450 + list.length * beat, () => {
      setPhase("repeat");
      setMessage(`Your turn. ${list.length} signs.`);
      setSpoken("");
    });
  }

  function start() {
    timers.clear();
    seed.current = Math.floor(now() * 1000);
    play("open");
    show(1);
  }

  function sign(index: SignIndex) {
    if (phase !== "repeat") return;
    const list = signSequence(seed.current, total);
    light(index, 260);
    if (list[step] !== index) {
      setPhase("failed");
      setMessage(`The technique fizzled at round ${round}. It was ${SIGNS[list[step]]}.`);
      play("grab");
      gamePlayed("ninja");
      if (stage.current) burstFrom(stage.current, 1.2);
      return;
    }
    play("tap");
    setStep(step + 1);
    if (step + 1 < list.length) return;
    setPhase("technique");
    gamePlayed("ninja");
    setBest(Math.max(best, round));
    setMessage(`${TECHNIQUES[techniqueFor(round)]}! Round ${round} done.`);
    timers.after(200, () => {
      play("special");
      if (stage.current) burstFrom(stage.current, Math.min(3, 1 + round * 0.3));
    });
    timers.after(reducedMotion() ? 1200 : 2400, () => show(round + 1));
  }

  function keys(event: KeyboardEvent) {
    const index = ALL.find((i) => event.key === String(i + 1));
    if (index === undefined || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    sign(index);
  }

  return (
    <div className="toy-ninja" onKeyDown={keys}>
      <div className="toy-arena toy-ninja-stage" ref={stage}>
        <svg className="toy-scene" viewBox="0 0 900 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <rect width="900" height="260" fill="#ffe3a8" />
          <circle cx="450" cy="150" r="118" fill="#ffcb6b" />
          <path d="M0 200 C120 130 210 150 300 190 C390 140 520 150 600 192 C700 140 810 140 900 186 V260 H0Z" fill="#e8a24c" />
          <path d="M0 232 C160 206 300 220 450 222 C620 224 760 204 900 226 V260 H0Z" fill="#5f8a3c" />
          <path d="M60 232 V120M84 232 V90M820 230 V100M846 230 V126" stroke="#3f6a2c" strokeWidth="10" />
          <path d="M55 170h10M79 140h10M79 188h10M815 150h10M841 176h10" stroke="#2c4d1e" strokeWidth="4" />
        </svg>
        <div className="toy-ninja-info" aria-hidden="true">
          <span>Round {round}</span>
          <span>Best {best}</span>
        </div>
        {lit && phase !== "technique" && (
          <div key={lit.id} className="toy-ninja-card" aria-hidden="true">
            <SignIcon sign={lit.sign} />
            <b>{SIGNS[lit.sign]}</b>
          </div>
        )}
        {!lit && (phase === "idle" || phase === "watch" || phase === "repeat") && <Crowd count={1} />}
        {phase === "technique" && <Technique round={round} />}
        {phase === "failed" && (
          <div className="toy-ninja-smoke" aria-hidden="true">
            <svg viewBox="0 0 340 220" width="340" height="220">
              {[4, 0].map((edge) =>
                SMOKE.map(([x, y, r], i) => (
                  <circle key={`${edge}-${i}`} className="toy-ninja-puff" style={{ "--n": i } as CSSProperties} cx={x} cy={y} r={r + edge} fill={edge ? "#2a1a0c" : "#fffdf6"} />
                )),
              )}
            </svg>
            <b>Poof</b>
          </div>
        )}
        {(phase === "watch" || phase === "repeat") && (
          <div className="toy-ninja-steps" aria-hidden="true">
            {Array.from({ length: total }, (_, i) => (
              <i key={i} data-on={i < step || undefined} />
            ))}
          </div>
        )}
      </div>
      <div className="toy-ninja-signs">
        {ALL.map((i) => (
          <button
            key={i}
            type="button"
            className="toy-ninja-sign"
            aria-disabled={phase !== "repeat" || undefined}
            data-lit={lit?.sign === i || undefined}
            onClick={() => sign(i)}
          >
            <SignIcon sign={i} />
            <span>
              <kbd aria-hidden="true">{i + 1}</kbd> {SIGNS[i]}
            </span>
          </button>
        ))}
      </div>
      <div className="toy-row">
        <button className="toy-button toy-button-big" type="button" onClick={start}>
          {running ? "Restart" : phase === "failed" ? "Again" : "Start"}
        </button>
        <Status>
          {message}
          {spoken && <span className="toy-hidden">{spoken}</span>}
        </Status>
      </div>
    </div>
  );
}
