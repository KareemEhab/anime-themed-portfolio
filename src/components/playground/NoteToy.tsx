"use client";
import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { burstFrom } from "@/lib/bus";
import { reducedMotion } from "@/lib/motion";
import { gamePlayed } from "@/lib/cast";
import { play } from "@/lib/sound";
import { BUG_MAX, BUG_SECONDS, cleanText, fixedLine, writingPlan, type WritingPlan } from "./logic";
import { Status, useTimers } from "./kit";

const KEEP = 6;
const PAUSE = 260;

interface Entry {
  id: number;
  name: string;
  /** Written by hand in front of the visitor, or already on the page. */
  live: boolean;
  /** Clock time when the bug is fixed. Null until the pen stops. */
  due: number | null;
  fixed: boolean;
}

const EXAMPLE: Entry = { id: 0, name: "Button off by one pixel", live: false, due: null, fixed: true };

const plans = (name: string) => {
  const title = writingPlan(name, 92);
  const cause = writingPlan(fixedLine(name), 46);
  return { title, cause, total: title.total + PAUSE + cause.total };
};

function Handwriting({ plan, offset, struck }: { plan: WritingPlan; offset: number; struck?: boolean }) {
  return (
    <span aria-hidden="true">
      {plan.words.map((word, w) => (
        <span className="toy-note-word" key={w}>
          {word.map((glyph, g) => (
            <span
              className="toy-note-glyph"
              key={g}
              style={
                {
                  "--at": `${offset + glyph.start}ms`,
                  "--for": `${glyph.duration}ms`,
                  transform: `translateY(${glyph.dy}em) rotate(${glyph.rotate}deg)`,
                } as CSSProperties
              }
            >
              <span className="toy-note-mask">
                <span className="toy-note-ink">{glyph.char}</span>
              </span>
              {glyph.dot && <i className="toy-note-dot" />}
            </span>
          ))}
          {struck !== undefined && (
            <i
              className="toy-note-strike"
              data-on={struck || undefined}
              data-last={w === plan.words.length - 1 || undefined}
              style={{ "--at": `${w * 130}ms` } as CSSProperties}
            />
          )}
        </span>
      ))}
    </span>
  );
}

function Pen() {
  return (
    <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
      <path d="M6 118 L70 74 L112 40 L118 48 L78 86Z" fill="#1a161d" opacity=".14" />
      <path d="M0 120 L10 98 L21 109Z" fill="#c9b27a" />
      <path d="M1 119 L13 106" stroke="#5c4c22" strokeWidth="1.2" />
      <path d="M10 98 L20 86 L33 99 L21 109Z" fill="#a4142a" />
      <path d="M20 86 L88 14 Q98 6 106 13 Q113 21 105 31 L33 99Z" fill="#241d2b" />
      <path d="M26 86 L91 18" stroke="#6d5f7a" strokeWidth="3" strokeLinecap="round" />
      <path d="M62 41 L79 58 L83 54 L66 37Z" fill="#c9b27a" />
    </svg>
  );
}

function Line({ entry, onWritten }: { entry: Entry; onWritten: (id: number) => void }) {
  const root = useRef<HTMLLIElement>(null);
  const pen = useRef<HTMLSpanElement>(null);
  const stamp = useRef<HTMLSpanElement>(null);
  const { title, cause, total } = plans(entry.name);
  const { id, live, fixed } = entry;
  const written = useEffectEvent(() => onWritten(id));

  // The pen follows the letters. Positions are measured once, then the browser runs the animation.
  useLayoutEffect(() => {
    const li = root.current;
    const tip = pen.current;
    if (!live || !li || !tip) return;
    if (reducedMotion()) {
      const now = window.setTimeout(written, 300);
      return () => clearTimeout(now);
    }
    const plan = plans(entry.name);
    const timing = [
      ...plan.title.words.flat(),
      ...plan.cause.words.flat().map((g) => ({ ...g, start: g.start + plan.title.total + PAUSE })),
    ];
    const base = li.getBoundingClientRect();
    const frames: Keyframe[] = [];
    let previous = -1;
    li.querySelectorAll<HTMLElement>(".toy-note-glyph").forEach((element, i) => {
      const glyph = timing[i];
      if (!glyph) return;
      const box = element.getBoundingClientRect();
      const x = box.left - base.left;
      const y = box.top - base.top + box.height * 0.72;
      const at = (ms: number) => Math.min(1, ms / plan.total);
      const place = (px: number, py: number, tilt = 0) => `translate(${px}px, ${py}px) rotate(${tilt}deg)`;
      if (glyph.start - previous > 4) {
        // Lift between words.
        const middle = (glyph.start + Math.max(0, previous)) / 2;
        frames.push({ offset: at(middle), transform: place(x - 5, y - 15, 5) });
      }
      frames.push(
        { offset: at(glyph.start), transform: place(x, y) },
        { offset: at(glyph.start + glyph.duration * 0.4), transform: place(x + box.width * 0.45, y - box.height * 0.3, -3) },
        { offset: at(glyph.start + glyph.duration * 0.75), transform: place(x + box.width * 0.7, y + 1, 2) },
        { offset: at(glyph.start + glyph.duration), transform: place(x + box.width, y - 2) },
      );
      previous = glyph.start + glyph.duration;
    });
    const last = frames[frames.length - 1];
    if (last) frames.push({ offset: 1, transform: last.transform });
    tip.style.opacity = "1";
    const move = tip.animate(frames, { duration: plan.total, fill: "forwards" });
    let leave: Animation | undefined;
    move.onfinish = () => {
      written();
      leave = tip.animate([{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: "50px -40px" }], {
        duration: 420,
        easing: "ease-in",
        fill: "forwards",
      });
    };
    return () => {
      move.onfinish = null;
      move.cancel();
      leave?.cancel();
    };
  }, [live, entry.name]);

  useEffect(() => {
    if (!live || !fixed || !stamp.current) return;
    const element = stamp.current;
    const timer = window.setTimeout(() => {
      play("success");
      burstFrom(element, 1.6);
    }, reducedMotion() ? 0 : 900);
    return () => clearTimeout(timer);
  }, [live, fixed]);

  return (
    <li ref={root} className="toy-note-entry" data-live={live || undefined} style={{ "--total": `${total}ms` } as CSSProperties}>
      <span className="toy-hidden">
        {entry.name}. {fixedLine(entry.name)}
      </span>
      <span className="toy-note-name">
        <Handwriting plan={title} offset={0} struck={fixed} />
      </span>
      <span className="toy-note-cause">
        <Handwriting plan={cause} offset={title.total + PAUSE} />
        {fixed && (
          <span ref={stamp} className="toy-note-stamp" aria-hidden="true">
            fixed
          </span>
        )}
      </span>
      {live && (
        <span ref={pen} className="toy-note-pen">
          <Pen />
        </span>
      )}
    </li>
  );
}

function Clock({ left }: { left: number | null }) {
  const value = left ?? BUG_SECONDS;
  return (
    <svg className="toy-note-clock" viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r="47" fill="#1a161d" />
      <circle r="41" fill="#fffdf6" />
      {Array.from({ length: BUG_SECONDS }, (_, i) => (
        <line
          key={i}
          y1={i % 10 === 0 ? -31 : -34}
          y2="-38"
          transform={`rotate(${(i * 360) / BUG_SECONDS})`}
          stroke={left !== null && i < value ? "#a4142a" : "#b9b1bd"}
          strokeWidth={i % 10 === 0 ? 3 : 1.7}
        />
      ))}
      <g className="toy-note-hand" style={{ transform: `rotate(${(value * 360) / BUG_SECONDS}deg)` }}>
        <path d="M-1.6 7 L0 -30 L1.6 7Z" fill="#a4142a" />
      </g>
      <circle r="3.4" fill="#1a161d" />
    </svg>
  );
}

export default function NoteToy() {
  const [entries, setEntries] = useState<Entry[]>([EXAMPLE]);
  const [text, setText] = useState("");
  const [message, setMessage] = useState("The page is ready.");
  const [left, setLeft] = useState<number | null>(null);
  const page = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);
  const timers = useTimers();
  const newest = entries[entries.length - 1];
  const writing = newest.live && newest.due === null && !newest.fixed;
  const counting = entries.some((entry) => entry.due !== null && !entry.fixed);

  // Keep the newest entry in view without moving the page around the notebook.
  useLayoutEffect(() => {
    const element = page.current;
    if (!element || newest.id === 0) return;
    element.scrollTo({ top: element.scrollHeight, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [newest.id]);

  function finish(now: number) {
    const done = entries.filter((entry) => entry.due !== null && !entry.fixed && entry.due <= now);
    if (!done.length) return;
    play("whoosh");
    setEntries((list) => list.map((entry) => (done.some((d) => d.id === entry.id) ? { ...entry, fixed: true } : entry)));
    setMessage(`Fixed: ${done[done.length - 1].name}.`);
  }

  const tick = useEffectEvent(() => {
    const now = Date.now();
    const waiting = entries.filter((entry) => entry.due !== null && !entry.fixed && entry.due > now);
    const due = waiting[waiting.length - 1]?.due;
    const next = due ? Math.ceil((due - now) / 1000) : null;
    if (next !== left) {
      setLeft(next);
      if (next !== null && next <= 5 && !document.hidden) play("tap");
    }
    finish(now);
  });

  useEffect(() => {
    if (!counting) return;
    const timer = window.setInterval(tick, 200);
    return () => clearInterval(timer);
  }, [counting]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const name = cleanText(text, BUG_MAX);
    if (!name) {
      setMessage("Write the name of a bug first.");
      field.current?.focus();
      return;
    }
    if (writing) {
      setMessage("One moment, the pen is still moving.");
      return;
    }
    play("tap");
    const entry: Entry = { id: nextId.current++, name, live: true, due: null, fixed: false };
    setEntries((list) => [...list, entry].slice(-KEEP));
    setText("");
    setMessage("Writing it down.");
  }

  function written(id: number) {
    play("hit");
    gamePlayed("note");
    const due = Date.now() + BUG_SECONDS * 1000;
    setEntries((list) => list.map((entry) => (entry.id === id && entry.due === null ? { ...entry, due } : entry)));
    setLeft(BUG_SECONDS);
    setMessage(`${BUG_SECONDS} seconds from now, it is fixed.`);
  }

  function skip() {
    if (!counting) return;
    setLeft(null);
    finish(Infinity);
    // The button is about to be switched off, so hand the focus back to the form.
    timers.after(50, () => field.current?.focus({ preventScroll: true }));
  }

  return (
    <div className="toy-note">
      <div className="toy-note-book">
        <div className="toy-note-page toy-note-left">
          <form onSubmit={submit} className="toy-note-form">
            <label htmlFor="toy-note-bug">Name of the bug</label>
            <input
              ref={field}
              id="toy-note-bug"
              className="toy-field"
              value={text}
              maxLength={BUG_MAX}
              autoComplete="off"
              spellCheck={false}
              placeholder="Login loops forever"
              onChange={(event) => setText(event.target.value)}
            />
            <button className="toy-button" type="submit" aria-disabled={writing || undefined}>
              Write it down
            </button>
          </form>
          <div className="toy-note-timer">
            <Clock left={left} />
            <div>
              <p className="toy-note-left-text" aria-hidden="true">
                <b>{left ?? BUG_SECONDS}</b> {left === 1 ? "second" : "seconds"}
              </p>
              <button className="toy-button toy-button-plain" type="button" onClick={skip} disabled={!counting}>
                Skip ahead
              </button>
            </div>
          </div>
          <Status>{message}</Status>
        </div>
        <div className="toy-note-page toy-note-right" ref={page} tabIndex={0} role="group" aria-label="Bugs written so far">
          <ol className="toy-note-list">
            {entries.map((entry) => (
              <Line key={entry.id} entry={entry} onWritten={written} />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
