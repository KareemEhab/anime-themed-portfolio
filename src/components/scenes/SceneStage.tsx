"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, type ComponentType } from "react";
import { useTheme } from "@/lib/theme-store";
import { useReducedMotion } from "@/lib/motion";
import type { ThemeId } from "@/themes/registry";
import { Surge } from "./Surge";
import TitanScene from "./TitanScene";

const scenes: Record<ThemeId, ComponentType> = {
  titan: TitanScene,
  note: dynamic(() => import("./NoteScene"), { ssr: false }),
  gate: dynamic(() => import("./GateScene"), { ssr: false }),
  sword: dynamic(() => import("./SwordScene"), { ssr: false }),
  ninja: dynamic(() => import("./NinjaScene"), { ssr: false }),
  saiyan: dynamic(() => import("./SaiyanScene"), { ssr: false }),
  pirate: dynamic(() => import("./PirateScene"), { ssr: false }),
};

/** Fixed backdrop. Layers with data-depth drift with the scroll and the pointer. */
export function SceneStage() {
  const root = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const reduced = useReducedMotion();
  const Scene = scenes[theme];

  useEffect(() => {
    const stage = root.current;
    if (!stage || reduced || matchMedia("(max-width: 860px)").matches) return;
    let stop: (() => void) | undefined;
    let gone = false;
    void import("./parallax").then(({ startParallax }) => {
      if (!gone) stop = startParallax(stage);
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, [theme, reduced]);

  return (
    <div className="scene-stage" ref={root} data-scene={theme} aria-hidden="true">
      <Scene />
      <Surge key={theme} stage={root} theme={theme} />
    </div>
  );
}
