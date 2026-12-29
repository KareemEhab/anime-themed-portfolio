"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { burstFrom } from "@/lib/bus";
import { reducedMotion } from "@/lib/motion";
import { gamePlayed } from "@/lib/cast";
import { play } from "@/lib/sound";
import { MESSAGE_MAX, cleanText, hash, worldLine } from "./logic";
import { Status, useTimers } from "./kit";

const START = "204863";
const FLIGHT = 900;
const FIRST_LOCK = 700;
const LOCK_GAP = 280;
const FLIP = 130;

type Phase = "ready" | "flying" | "crackle" | "scramble";

/* One tile of a station board. The key restarts the fall when the digit changes. */
function Flap({ char, before, locked }: { char: string; before: string; locked: boolean }) {
  return (
    <span className="toy-flap" data-locked={locked || undefined}>
      <span className="toy-flap-half">
        <b>{char}</b>
      </span>
      <span className="toy-flap-half toy-flap-low">
        <b>{before}</b>
      </span>
      {char !== before && (
        <span key={char + before}>
          <span className="toy-flap-half toy-flap-fall">
            <b>{before}</b>
          </span>
          <span className="toy-flap-half toy-flap-low toy-flap-land">
            <b>{char}</b>
          </span>
        </span>
      )}
    </span>
  );
}

const BOLTS = [
  "M150 6 L168 -2 L162 -10 L184 -18",
  "M112 -34 L124 -44 L118 -50 L134 -60",
  "M10 28 L-4 18 L2 10 L-16 0",
  "M88 -36 L76 -46 L82 -52 L68 -62",
];

/* The lab's own time machine: a toaster with an aerial. */
function Toaster({ phase }: { phase: Phase }) {
  return (
    <svg className="toy-toaster" data-phase={phase} viewBox="-20 -66 210 184" aria-hidden="true">
      <ellipse cx="84" cy="110" rx="92" ry="6" fill="#000" opacity=".35" />
      <path d="M100 4 V-26" stroke="#c9b27a" strokeWidth="4" />
      <path d="M86 -36 A18 18 0 0 1 114 -36M92 -30 A11 11 0 0 1 108 -30" stroke="#c9b27a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle className="toy-toaster-led" cx="100" cy="-26" r="5" fill="#8fd6b8" />
      <g className="toy-toaster-mail">
        <rect x="38" y="-24" width="48" height="34" rx="2" fill="#f6e4cd" />
        <path d="M38 -22l24 16 24 -16" fill="none" stroke="#7a4a20" strokeWidth="2" />
      </g>
      <rect x="18" y="102" width="20" height="8" rx="3" fill="#3a2416" />
      <rect x="128" y="102" width="20" height="8" rx="3" fill="#3a2416" />
      <path d="M8 104 V34 A32 32 0 0 1 40 2 H126 A32 32 0 0 1 158 34 V104Z" fill="#c98a3c" />
      <path d="M8 104 V84 H158 V104Z" fill="#8a5620" />
      <path d="M16 78 V36 A26 26 0 0 1 42 10 H56 A34 34 0 0 0 26 44 V78Z" fill="#ecc07a" />
      <path d="M30 6 H94" stroke="#241409" strokeWidth="8" strokeLinecap="round" />
      <g className="toy-toaster-light">
        <path d="M32 6 H92" stroke="#ffe0a8" strokeWidth="5" strokeLinecap="round" />
        <path d="M44 34h64v34h-64z" fill="#ff9238" />
      </g>
      <path d="M44 34h64v34h-64z" fill="none" stroke="#5c3814" strokeWidth="5" />
      <path d="M57 34v34M70 34v34M83 34v34M96 34v34" stroke="#5c3814" strokeWidth="3.5" />
      <circle cx="132" cy="50" r="12" fill="#5c3814" />
      <path className="toy-toaster-knob" d="M132 50v-9" stroke="#f6e4cd" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M162 28 V84" stroke="#5c3814" strokeWidth="5" strokeLinecap="round" />
      <rect className="toy-toaster-lever" x="154" y="32" width="22" height="10" rx="4" fill="#8fd6b8" />
      {BOLTS.map((d, i) => (
        <path key={d} className="toy-toaster-bolt" style={{ "--n": i } as CSSProperties} d={d} fill="none" stroke="#c9ffe9" strokeWidth="3.4" strokeLinejoin="bevel" />
      ))}
    </svg>
  );
}

export default function GateToy() {
  const [board, setBoard] = useState({ digits: START, before: START });
  const [locked, setLocked] = useState(6);
  const [phase, setPhase] = useState<Phase>("ready");
  const [text, setText] = useState("");
  const [message, setMessage] = useState("No message sent yet.");
  const phone = useRef<HTMLDivElement>(null);
  const toaster = useRef<HTMLDivElement>(null);
  const mail = useRef<HTMLSpanElement>(null);
  const sign = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const timers = useTimers();
  const busy = phase !== "ready";
  const scrambling = phase === "scramble";

  // Tiles that have not settled yet jump between digits.
  useEffect(() => {
    if (!scrambling) return;
    let step = 0;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      step += 1;
      setBoard(({ digits }) => ({
        before: digits,
        digits: Array.from(digits, (char, i) => (i < locked ? char : String(hash(`${i}-${step}`) % 10))).join(""),
      }));
    }, FLIP);
    return () => clearInterval(timer);
  }, [scrambling, locked]);

  function settle(target: string, line: string) {
    setBoard(({ digits }) => ({ before: digits, digits: target }));
    setLocked(6);
    setPhase("ready");
    setMessage(line);
    play("success");
    gamePlayed("gate");
    if (sign.current) burstFrom(sign.current, 2);
  }

  function send(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    const note = cleanText(text, MESSAGE_MAX);
    if (!note) {
      setMessage("Type a message first. The past needs something to read.");
      field.current?.focus();
      return;
    }
    const line = worldLine(note);
    setText("");
    if (reducedMotion()) {
      settle(line.digits, line.text);
      return;
    }

    play("whoosh");
    setPhase("flying");
    setMessage("Message on its way.");
    const from = phone.current?.getBoundingClientRect();
    const to = toaster.current?.getBoundingClientRect();
    if (from && to && mail.current) {
      const x = to.left + to.width * 0.39 - (from.left + from.width / 2);
      const y = to.top + to.height * 0.3 - (from.top + 60);
      mail.current.animate(
        [
          { transform: "translate(0, 0) scale(.3) rotate(0deg)", opacity: 0 },
          { transform: "translate(0, -34px) scale(1.25) rotate(-8deg)", opacity: 1, offset: 0.25, easing: "cubic-bezier(.5,0,.8,.4)" },
          { transform: `translate(${x * 0.55}px, ${Math.min(0, y) - 46}px) scale(1) rotate(10deg)`, opacity: 1, offset: 0.62 },
          { transform: `translate(${x}px, ${y}px) scale(.55) rotate(0deg)`, opacity: 1, offset: 0.95 },
          { transform: `translate(${x}px, ${y}px) scale(.5) rotate(0deg)`, opacity: 0 },
        ],
        { duration: FLIGHT },
      );
    }

    timers.after(FLIGHT - 60, () => {
      setPhase("crackle");
      play("special");
      if (toaster.current) burstFrom(toaster.current, 1.4);
    });
    timers.after(FLIGHT + 650, () => {
      setPhase("scramble");
      setLocked(0);
      setMessage("The world line is moving.");
    });
    Array.from(line.digits).forEach((_, i) => {
      timers.after(FLIGHT + 650 + FIRST_LOCK + i * LOCK_GAP, () => {
        if (i === line.digits.length - 1) {
          settle(line.digits, line.text);
          return;
        }
        play("tap");
        setLocked(i + 1);
        setBoard(({ digits }) => ({ before: digits, digits: line.digits.slice(0, i + 1) + digits.slice(i + 1) }));
      });
    });
  }

  return (
    <div className="toy-gate">
      <div className="toy-board" ref={sign} data-moving={scrambling || undefined}>
        <span className="toy-board-name">World line</span>
        <div className="toy-board-flaps" role="img" aria-label={scrambling ? "World line board, turning" : `World line ${board.digits}`}>
          {Array.from(board.digits, (char, i) => (
            <Flap key={i} char={char} before={board.before[i]} locked={i < locked} />
          ))}
        </div>
      </div>
      <Status>{message}</Status>
      <div className="toy-gate-bench">
        <div className="toy-phone" ref={phone}>
          <div className="toy-phone-top">
            <span className="toy-phone-ear" />
            <form className="toy-phone-screen" onSubmit={send}>
              <label htmlFor="toy-gate-message">Message to your past self</label>
              <input
                ref={field}
                id="toy-gate-message"
                className="toy-field"
                value={text}
                maxLength={MESSAGE_MAX}
                autoComplete="off"
                aria-describedby="toy-gate-count"
                placeholder="Start testing earlier"
                onChange={(event) => setText(event.target.value)}
              />
              <span id="toy-gate-count" className="toy-phone-count">
                {MESSAGE_MAX - text.length} characters left
              </span>
              <button className="toy-button" type="submit" aria-disabled={busy || undefined}>
                Send it back
              </button>
            </form>
          </div>
          <span className="toy-phone-hinge" />
          <span className="toy-phone-keys" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          <span ref={mail} className="toy-mail" aria-hidden="true">
            <svg viewBox="0 0 44 30" width="44" height="30">
              <rect x="1" y="1" width="42" height="28" rx="3" fill="#f6e4cd" stroke="#ff9238" strokeWidth="2" />
              <path d="M2 3l20 14L42 3" fill="none" stroke="#b05a18" strokeWidth="2" />
            </svg>
          </span>
        </div>
        <div className="toy-gate-toaster" ref={toaster}>
          <Toaster phase={phase} />
        </div>
      </div>
    </div>
  );
}
