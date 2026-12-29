"use client";
import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import { burstFrom } from "@/lib/bus";
import { reducedMotion } from "@/lib/motion";
import { gamePlayed } from "@/lib/cast";
import { play } from "@/lib/sound";
import { CUTS_TO_WIN, advancePhase, bandFor, judgeCut, markerAt, seconds, sweepMs } from "./logic";
import { PressButton, Status, now, useLoop, useTimers } from "./kit";

type Phase = "idle" | "playing" | "falling" | "done";

interface Effect {
  id: number;
  kind: "hit" | "perfect" | "miss";
  flip: boolean;
}

const PUFFS = [
  [-120, 20, 1], [-70, -30, 1.3], [-20, 10, 1.6], [40, -26, 1.4], [90, 14, 1.2], [140, -10, 0.9], [-160, 50, 1.1], [10, 56, 1.7], [170, 48, 1.1],
] as const;

/* Fibres down one side of the back. Mirrored for the other side. */
const FIBRES = [
  "M-8 118 C-26 160 -70 178 -132 192",
  "M-10 136 C-34 178 -84 200 -160 214",
  "M-10 158 C-36 200 -90 226 -178 240",
  "M-10 182 C-34 226 -86 254 -176 270",
  "M-9 208 C-28 246 -70 280 -140 300",
  "M-14 84 C-20 104 -26 124 -44 146",
  "M-26 82 C-32 104 -42 126 -64 148",
];

function Giant() {
  const side = (
    <>
      <path d="M0 96 C-34 104 -44 138 -88 154 C-150 172 -214 184 -236 240 L-250 330 L0 330Z" fill="#a4573d" />
      <path d="M-60 158 C-120 176 -196 186 -226 246 L-238 330 L-168 330 C-160 260 -128 200 -60 158Z" fill="#8a4330" />
      <path d="M-14 170 C-40 206 -96 226 -122 262 C-90 268 -40 262 -12 236Z" fill="#b9694b" />
      {FIBRES.map((d) => (
        <path key={d} d={d} fill="none" stroke="#6b2f22" strokeWidth="2.4" strokeLinecap="round" opacity=".62" />
      ))}
      <path d="M-196 200 C-216 176 -204 160 -190 152 C-190 170 -176 180 -162 184Z" fill="#6f7f4e" />
      <path d="M-222 236 C-206 206 -176 192 -140 184 C-150 204 -196 210 -222 236Z" fill="#7f9058" />
    </>
  );
  return (
    <>
      <g>{side}</g>
      <g transform="scale(-1 1)">{side}</g>
      <path d="M-34 60 C-34 100 -40 120 -52 142 L52 142 C40 120 34 100 34 60Z" fill="#b9694b" />
      <path d="M-24 80 C-22 108 -26 126 -34 142M24 80 C22 108 26 126 34 142M-10 84V142M10 84V142" stroke="#6b2f22" strokeWidth="2.2" fill="none" opacity=".6" />
      <path d="M-52 26 C-74 20 -78 48 -56 58ZM52 26 C74 20 78 48 56 58Z" fill="#a4573d" />
      <circle cx="-66" cy="58" r="8" fill="none" stroke="#c9b27a" strokeWidth="4" />
      <circle cx="66" cy="58" r="8" fill="none" stroke="#c9b27a" strokeWidth="4" />
      <path d="M0 -44 C-44 -44 -60 -8 -56 34 C-54 62 -34 82 0 82 C34 82 54 62 56 34 C60 -8 44 -44 0 -44Z" fill="#a4573d" />
      <path d="M0 -48 C-48 -48 -64 -8 -58 30 C-48 46 -40 28 -30 48 C-20 30 -10 52 0 40 C10 52 20 30 30 48 C40 28 48 46 58 30 C64 -8 48 -48 0 -48Z" fill="#3c4a30" />
      <path d="M-40 -22 C-46 0 -44 20 -40 32M-18 -34 C-22 -6 -20 14 -18 32M18 -34 C22 -6 20 14 18 32M40 -22 C46 0 44 20 40 32" stroke="#5d6e45" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M-13 -44 C-20 -66 20 -66 13 -44Z" fill="#3c4a30" />
      <circle cy="-64" r="17" fill="#3c4a30" />
      <path d="M-12 -70 C-4 -62 4 -62 12 -70M-15 -60 C-5 -51 5 -51 15 -60" stroke="#5d6e45" strokeWidth="3" fill="none" />
      <rect x="-15" y="-51" width="30" height="7" rx="3" fill="#c9b27a" />
    </>
  );
}

function Roofs() {
  return (
    <g>
      <path d="M0 250 h900 v70 H0z" fill="#46503f" />
      {[-20, 96, 214, 560, 676, 792].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? 232 : 220})`}>
          <path d="M0 40 L56 0 L116 40Z" fill={i % 2 ? "#6e3a2c" : "#7d4633"} />
          <path d="M56 0 L116 40 H74Z" fill="#54291f" />
          <rect x="8" y="40" width="100" height="70" fill="#d3ccb4" />
          <rect x="24" y="52" width="16" height="22" fill="#5b5a48" />
          <rect x="72" y="52" width="16" height="22" fill="#5b5a48" />
          <rect x="80" y="4" width="12" height="22" fill="#4b4d40" />
        </g>
      ))}
    </g>
  );
}

/* A kite rider with a pruning hook. */
function Rider() {
  return (
    <g>
      <path d="M-92 -30 L-10 -74 L74 -40 L-6 -46Z" fill="#e8b13c" stroke="#26342b" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-10 -74 L-6 -46 L-92 -30Z" fill="#c4622d" stroke="#26342b" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-46 -38 L-4 0M32 -42 L10 0M-92 -30 C-112 -20 -118 -34 -138 -22" stroke="#26342b" strokeWidth="1.8" fill="none" />
      <path d="M-20 -2 C-44 -12 -58 2 -80 -8 C-64 10 -44 14 -20 8Z" fill="#c4622d" />
      <path d="M-18 2 C-6 -10 12 -8 20 0 L10 9 L-14 12Z" fill="#26342b" />
      <circle cx="24" cy="-6" r="8" fill="#26342b" />
      <path d="M17 -10 C20 -19 32 -17 33 -7Z" fill="#8d6b3a" />
      <path d="M-12 9 L-34 20M-8 11 L-26 28" stroke="#26342b" strokeWidth="6" strokeLinecap="round" />
      <path d="M12 6 L30 14" stroke="#26342b" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 14 C48 10 60 0 66 -14 C52 -6 40 2 28 10Z" fill="#f4f7ef" stroke="#26342b" strokeWidth="1.4" />
    </g>
  );
}

export default function TitanToy() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [cuts, setCuts] = useState(0);
  const [misses, setMisses] = useState(0);
  const [effect, setEffect] = useState<Effect | null>(null);
  const [message, setMessage] = useState("Three vines hold this giant together.");
  const [best, setBest] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const nape = useRef<SVGCircleElement>(null);
  const sweep = useRef({ phase: 0, started: 0, quiet: 0 });
  const timers = useTimers();
  const band = bandFor(cuts);

  useLoop(root, phase === "playing", (dt) => {
    const state = sweep.current;
    if (state.quiet > 0) {
      state.quiet -= dt;
      return;
    }
    const pace = sweepMs(cuts, misses) * (reducedMotion() ? 1.4 : 1);
    state.phase = advancePhase(state.phase, dt, pace);
    if (marker.current) marker.current.style.transform = `translateX(${markerAt(state.phase) * 100}%)`;
  });

  function start() {
    sweep.current = { phase: 0, started: now(), quiet: 0 };
    setPhase("playing");
    setCuts(0);
    setMisses(0);
    setEffect(null);
    setMessage("Wait for the red band.");
    play("whoosh");
  }

  function strike() {
    const state = sweep.current;
    // The marker rests for a moment after each strike. Ignore presses until it moves again.
    if (state.quiet > 0) return;
    const result = judgeCut(markerAt(state.phase), band);
    state.quiet = result === "miss" ? 620 : 520;
    setEffect((last) => ({ id: (last?.id ?? 0) + 1, kind: result === "clean" ? "hit" : result, flip: !last?.flip }));

    if (result === "miss") {
      play("grab");
      setMisses(misses + 1);
      setMessage("Missed. The hand is coming, and the marker is faster now.");
      return;
    }
    play("hit");
    gamePlayed("titan");
    if (nape.current) burstFrom(nape.current, result === "perfect" ? 2 : 1.4);
    const total = cuts + 1;
    setCuts(total);
    if (total < CUTS_TO_WIN) {
      const left = CUTS_TO_WIN - total;
      setMessage(`${result === "perfect" ? "Perfect cut" : "Clean cut"}. ${left} to go.`);
      return;
    }
    const time = now() - state.started;
    setPhase("falling");
    setMessage("The vines are loose. Stand back.");
    play("special");
    timers.after(reducedMotion() ? 200 : 1900, () => {
      setPhase("done");
      setBest((old) => (old === null ? time : Math.min(old, time)));
      setMessage(`Down in ${seconds(time)} seconds with ${misses === 1 ? "1 miss" : `${misses} misses`}.`);
      play("success");
    });
  }

  function act() {
    if (phase === "idle" || phase === "done") start();
    else if (phase === "playing") strike();
  }

  const down = phase === "falling" || phase === "done";
  const label = phase === "idle" ? "Start" : phase === "done" ? "Again" : "Strike";

  return (
    <div className="toy-titan" ref={root}>
      <div className="toy-arena">
        <svg className="toy-scene" viewBox="0 0 900 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <defs>
            <linearGradient id="toy-t-sky" x2="0" y2="1">
              <stop stopColor="#93a596" />
              <stop offset="1" stopColor="#e6dfc4" />
            </linearGradient>
            <radialGradient id="toy-t-steam">
              <stop stopColor="#fbf8ee" stopOpacity=".95" />
              <stop offset=".6" stopColor="#f2eddd" stopOpacity=".6" />
              <stop offset="1" stopColor="#f2eddd" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="900" height="320" fill="url(#toy-t-sky)" />
          <circle cx="690" cy="76" r="36" fill="#f7efd2" />
          <path d="M0 196 L70 168 L150 190 L260 150 L380 188 L520 158 L640 186 L760 148 L900 182 V320 H0Z" fill="#a9b39c" />
          <path d="M0 222 H900 V320 H0Z" fill="#8b9681" />
          <path d="M0 216h900" stroke="#77836f" strokeWidth="12" strokeDasharray="26 12" />
          <g transform="translate(450 80) scale(.84)">
            <g className="toy-titan-body" data-phase={phase}>
              <g key={effect?.id ?? 0} className="toy-titan-flinch" data-kind={effect?.kind}>
                <Giant />
                <circle ref={nape} cy="112" r="17" fill="none" stroke="#fff6ee" strokeWidth="2.5" strokeDasharray="7 6" className="toy-titan-aim" />
                {Array.from({ length: CUTS_TO_WIN }, (_, i) => (
                  <g key={i} transform={`translate(0 ${98 + i * 14}) rotate(${i % 2 ? -7 : 6})`} fill="none" strokeWidth="8" strokeLinecap="round">
                    {i < cuts ? (
                      <path d="M-39 0 Q-34 10 -36 20M39 0 Q34 10 36 20" stroke="#8fa35c" />
                    ) : (
                      <>
                        <path d="M-38 0 Q0 9 38 0" stroke="#4d6136" />
                        <path d="M-8 4 l6 -9M10 4 l8 -8" stroke="#a9bd6e" strokeWidth="5" />
                      </>
                    )}
                  </g>
                ))}
              </g>
            </g>
          </g>
          {effect && effect.kind !== "miss" && (
            <g key={`h${effect.id}`} transform={`translate(450 172) scale(${effect.flip ? 1 : -1} 1)`}>
              <g transform="rotate(-14)">
                <path className="toy-titan-arc" d="M-190 26 Q0 -66 190 -10 Q0 -30 -190 26Z" fill="#fff" />
              </g>
              <g transform="rotate(20)">
                <path className="toy-titan-arc toy-titan-arc-late" d="M-150 -10 Q0 52 170 6 Q0 22 -150 -10Z" fill="#ffd9b8" />
              </g>
              <g className="toy-titan-dash">
                <g transform="scale(1.35)">
                  <Rider />
                </g>
              </g>
              {PUFFS.slice(1, 5).map(([x, y, s], i) => (
                <circle key={i} className="toy-puff" style={{ "--x": `${x * 0.7}px`, "--y": `${y - 60}px`, "--s": s, "--n": i } as CSSProperties} r="34" fill="url(#toy-t-steam)" />
              ))}
            </g>
          )}
          {effect?.kind === "miss" && (
            <g key={`m${effect.id}`}>
              <g className="toy-titan-dodge">
                <g transform="scale(1.35)">
                  <Rider />
                </g>
              </g>
              <g className="toy-titan-hand">
                <path d="M330 -40 C230 -30 150 -10 90 6 L98 74 C170 60 250 50 340 52Z" fill="#8a4330" />
                <path d="M110 -6 C70 -20 20 -16 0 10 C-10 40 10 78 60 84 C96 86 116 74 122 58Z" fill="#a4573d" />
                {[-6, 14, 34, 54].map((y, i) => (
                  <path key={y} d={`M34 ${y + 6} L${-46 + Math.abs(i - 1.5) * 10} ${y - 8 + i * 4}`} stroke={i % 2 ? "#a4573d" : "#b9694b"} strokeWidth="21" strokeLinecap="round" />
                ))}
                <path d="M70 2 L30 -40" stroke="#b9694b" strokeWidth="22" strokeLinecap="round" />
                <path d="M120 8 C170 -2 240 -14 320 -20M116 40 C170 28 240 20 320 18" stroke="#6b2f22" strokeWidth="3" fill="none" opacity=".6" />
              </g>
            </g>
          )}
          <Roofs />
          {down && (
            <g transform="translate(450 190)">
              {PUFFS.map(([x, y, s], i) => (
                <circle key={i} className="toy-puff toy-puff-big" style={{ "--x": `${x}px`, "--y": `${y - 110}px`, "--s": s * 2.6, "--n": i } as CSSProperties} r="40" fill="url(#toy-t-steam)" />
              ))}
            </g>
          )}
        </svg>
        <div className="toy-titan-cuts" aria-hidden="true">
          {Array.from({ length: CUTS_TO_WIN }, (_, i) => (
            <i key={i} data-on={i < cuts || undefined} />
          ))}
        </div>
        {phase === "done" && (
          <p className="toy-titan-result" aria-hidden="true">
            Giant down
            {best !== null && <span>Best this visit: {seconds(best)} s</span>}
          </p>
        )}
      </div>
      <div className="toy-titan-bar" data-live={phase === "playing" || undefined} aria-hidden="true">
        <span className="toy-titan-band" style={{ transform: `translateX(${band.left * 100}%) scaleX(${band.width})` }} />
        <span className="toy-titan-marker" ref={marker}>
          <i />
        </span>
      </div>
      <div className="toy-row">
        <PressButton waiting={phase === "falling"} onPress={act}>
          {label}
        </PressButton>
        <Status>{message}</Status>
      </div>
    </div>
  );
}
