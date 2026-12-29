"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, type ComponentType } from "react";
import { useTheme } from "@/lib/theme-store";
import { useReducedMotion } from "@/lib/motion";
import type { ThemeId } from "@/themes/registry";
import { SCENE_LOADERS } from "./load";
import { Surge } from "./Surge";
import TitanScene from "./TitanScene";

const scenes: Record<ThemeId, ComponentType> = {
  titan: TitanScene,
  note: dynamic(SCENE_LOADERS.note, { ssr: false }),
  gate: dynamic(SCENE_LOADERS.gate, { ssr: false }),
  sword: dynamic(SCENE_LOADERS.sword, { ssr: false }),
  ninja: dynamic(SCENE_LOADERS.ninja, { ssr: false }),
  saiyan: dynamic(SCENE_LOADERS.saiyan, { ssr: false }),
  element: dynamic(SCENE_LOADERS.element, { ssr: false }),
  pirate: dynamic(SCENE_LOADERS.pirate, { ssr: false }),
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
