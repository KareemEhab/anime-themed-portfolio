"use client";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { burst } from "@/lib/bus";
import { reducedMotion } from "@/lib/motion";
import { gamePlayed } from "@/lib/cast";
import { play } from "@/lib/sound";
import { FIRE_MS, IMPACT_MS, drawBeam, type BeamScene } from "./beamArt";
import { GAUGE_LIMIT, powerAt, targetFor, type TargetName } from "./logic";
import { Status, useLoop, useTimers } from "./kit";

const AFTER_MS = 1300;
/** How long the charge lasts when the button is clicked by assistive tech and cannot be held. */
const AUTO_HOLD = 2600;

const number = new Intl.NumberFormat("en-US");

const RESULT: Record<TargetName, string> = {
  rock: "One rock, gone",
  mountain: "There was a mountain there",
  moon: "The tide will be strange tonight",
};

const start: BeamScene = { width: 0, height: 0, time: 0, power: 0, mode: "idle", since: 0, target: "rock", calm: false };

export default function SaiyanToy() {
  const [mode, setMode] = useState<BeamScene["mode"]>("idle");
  const [message, setMessage] = useState("Rock, mountain or moon. Your call.");
  const [best, setBest] = useState(0);
  const [cracked, setCracked] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const scene = useRef<BeamScene>({ ...start });
  const timers = useTimers();

  function draw() {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    const s = scene.current;
    if (!element || !ctx || !s.width) return;
    const ratio = element.width / s.width;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawBeam(ctx, s);
    if (readout.current) readout.current.textContent = number.format(s.power);
  }

  const resize = useEffectEvent(() => {
    const element = canvas.current;
    if (!element) return;
    const box = element.getBoundingClientRect();
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    element.width = Math.round(box.width * ratio);
    element.height = Math.round(box.height * ratio);
    Object.assign(scene.current, { width: box.width, height: box.height, calm: reducedMotion() });
    draw();
  });

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const observer = new ResizeObserver(() => resize());
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function change(next: BeamScene["mode"]) {
    Object.assign(scene.current, { mode: next, since: 0 });
    setMode(next);
  }

  function impact() {
    const s = scene.current;
    play("hit");
    gamePlayed("saiyan");
    const box = canvas.current?.getBoundingClientRect();
    if (box) {
      const spot = { rock: [0.62, 0.78], mountain: [0.79, 0.6], moon: [0.88, 0.26] }[s.target];
      burst({ x: box.left + box.width * spot[0], y: box.top + box.height * spot[1], power: 1 + s.power / 6000 });
    }
    const record = s.power > best;
    if (record) setBest(s.power);
    setMessage(`${number.format(s.power)}. ${RESULT[s.target]}.${record && best > 0 ? " New best." : ""}`);
    timers.after(500, () => play("success"));
  }

  useLoop(root, mode !== "idle", (dt) => {
    const s = scene.current;
    const before = s.since;
    s.time += dt;
    s.since += dt;
    if (s.mode === "charge") {
      const last = s.power;
      s.power = powerAt(s.since);
      if (last <= GAUGE_LIMIT && s.power > GAUGE_LIMIT) {
        setCracked(true);
        setMessage("The gauge only went up to 9,000. It broke.");
        play("grab");
      }
    } else if (s.mode === "fire") {
      if (before < IMPACT_MS && s.since >= IMPACT_MS) impact();
      if (s.since >= FIRE_MS) change("after");
    } else if (s.mode === "after" && s.since >= AFTER_MS) {
      change("idle");
    }
    draw();
  });

  function charge() {
    const s = scene.current;
    if (s.mode === "charge" || s.mode === "fire") return;
    s.power = 0;
    s.calm = reducedMotion();
    setCracked(false);
    change("charge");
    setMessage("Charging. Let go to fire.");
    play("whoosh");
  }

  function release() {
    const s = scene.current;
    if (s.mode !== "charge") return;
    s.target = targetFor(s.power);
    change("fire");
    setMessage("Loosed.");
    play("special");
  }

  const isKey = (event: KeyboardEvent) => event.key === " " || event.key === "Enter";

  return (
    <div className="toy-saiyan" ref={root}>
      <div className="toy-arena">
        <canvas ref={canvas} className="toy-saiyan-canvas" aria-hidden="true" />
        <p className="toy-saiyan-power" data-cracked={cracked || undefined} aria-hidden="true">
          <span ref={readout}>0</span>
          <small>{best > 0 ? `best ${number.format(best)}` : "power level"}</small>
        </p>
      </div>
      <div className="toy-row">
        <button
          type="button"
          className="toy-button toy-button-big toy-saiyan-hold"
          data-held={mode === "charge" || undefined}
          onPointerDown={(event: PointerEvent<HTMLButtonElement>) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            charge();
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onLostPointerCapture={release}
          onContextMenu={(event) => event.preventDefault()}
          onKeyDown={(event) => {
            if (!isKey(event)) return;
            event.preventDefault();
            if (!event.repeat) charge();
          }}
          onKeyUp={(event) => {
            if (!isKey(event)) return;
            event.preventDefault();
            release();
          }}
          onBlur={release}
          onClick={(event: MouseEvent) => {
            if (event.detail !== 0) return;
            charge();
            timers.after(AUTO_HOLD, release);
          }}
        >
          {mode === "charge" ? "Let go to fire" : "Hold to charge"}
        </button>
        <Status>{message}</Status>
      </div>
    </div>
  );
}
