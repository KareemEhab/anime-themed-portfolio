"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { onBurst } from "@/lib/bus";
import { reducedMotion, useReducedMotion } from "@/lib/motion";
import { getTheme, onThemeRequest, useTheme } from "@/lib/theme-store";
import { startAmbient } from "./ambient";
import { createBursts, warmBurst } from "./bursts";
import { createTransitionRunner } from "./transition-runner";
import "./cursors.css";

const layer = (zIndex: number): CSSProperties => ({
  position: "fixed",
  inset: 0,
  width: "100%",
  height: "100%",
  pointerEvents: "none",
  zIndex,
});
const AMBIENT = layer(1);
const BURSTS = layer(60);
const COVER: CSSProperties = { ...layer(1000), display: "none", touchAction: "none" };

/** Theme transitions, floating particles, click effects and cursors. Mounted once for the whole site. */
export default function FxLayer() {
  const ambient = useRef<HTMLCanvasElement>(null);
  const bursts = useRef<HTMLCanvasElement>(null);
  const cover = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ambient.current) return;
    return startAmbient(ambient.current, theme);
  }, [theme, reduced]);

  // Well after a world change has settled, and only when the browser has nothing better to do.
  useEffect(() => {
    if (reduced) return;
    let idle = 0;
    const timer = setTimeout(() => {
      if ("requestIdleCallback" in window) idle = requestIdleCallback(() => warmBurst(theme), { timeout: 2000 });
    }, 1200);
    return () => {
      clearTimeout(timer);
      if (idle) cancelIdleCallback(idle);
    };
  }, [theme, reduced]);

  useEffect(() => {
    if (!cover.current) return;
    const runner = createTransitionRunner(cover.current);
    const stop = onThemeRequest(runner.request);
    const early = new AbortController();
    const prepare = () => {
      early.abort();
      runner.prepare();
    };
    addEventListener("pointerover", prepare, { signal: early.signal, passive: true });
    addEventListener("focusin", prepare, { signal: early.signal });
    return () => {
      early.abort();
      stop();
      runner.dispose();
    };
  }, []);

  useEffect(() => {
    if (!bursts.current) return;
    const engine = createBursts(bursts.current, getTheme, reducedMotion);
    const stop = onBurst(engine.add);
    const off = new AbortController();
    const hit = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable]")) return;
      engine.add({ x: event.clientX, y: event.clientY, power: 1 });
    };
    document.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "touch" && event.button === 0) hit(event);
    }, { signal: off.signal, passive: true });
    // On touch screens wait for a real tap, so scrolling does not set off effects.
    document.addEventListener("click", (event) => {
      if (event instanceof PointerEvent && event.pointerType === "touch") hit(event);
    }, { signal: off.signal, passive: true });
    return () => {
      off.abort();
      stop();
      engine.dispose();
    };
  }, []);

  return (
    <>
      <canvas ref={ambient} style={AMBIENT} aria-hidden="true" />
      <canvas ref={bursts} style={BURSTS} aria-hidden="true" />
      <canvas ref={cover} style={COVER} aria-hidden="true" />
    </>
  );
}
