"use client";
import dynamic from "next/dynamic";
import { useRef, type ComponentType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useTheme } from "@/lib/theme-store";
import { useReducedMotion } from "@/lib/motion";
import type { ThemeId } from "@/themes/registry";
import TitanScene from "./TitanScene";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const scenes: Record<ThemeId, ComponentType> = {
  titan: TitanScene,
  note: dynamic(() => import("./NoteScene"), { ssr: false }),
  gate: dynamic(() => import("./GateScene"), { ssr: false }),
  sword: dynamic(() => import("./SwordScene"), { ssr: false }),
  ninja: dynamic(() => import("./NinjaScene"), { ssr: false }),
  saiyan: dynamic(() => import("./SaiyanScene"), { ssr: false }),
};

/** Fixed backdrop. Layers with data-depth drift with the scroll and the pointer. */
export function SceneStage() {
  const root = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const reduced = useReducedMotion();
  const Scene = scenes[theme];

  useGSAP(
    () => {
      const stage = root.current;
      if (!stage || reduced || matchMedia("(max-width: 860px)").matches) return;
      let clean: (() => void) | undefined;

      const attach = () => {
        const layers = [...stage.querySelectorAll<HTMLElement>("[data-depth]")];
        if (layers.length === 0) return false;
        const depth = (layer: HTMLElement) => Number(layer.dataset.depth ?? 0);
        const scroll = gsap.to(layers, {
          y: (_, layer: HTMLElement) => -220 * depth(layer),
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.6 },
        });
        const movers = layers.map((layer) => ({
          depth: depth(layer),
          to: gsap.quickTo(layer, "x", { duration: 0.9, ease: "power3" }),
        }));
        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const offset = event.clientX / innerWidth - 0.5;
          movers.forEach((mover) => mover.to(-40 * offset * mover.depth));
        };
        addEventListener("pointermove", onMove, { passive: true });
        clean = () => {
          removeEventListener("pointermove", onMove);
          scroll.scrollTrigger?.kill();
          scroll.kill();
        };
        return true;
      };

      // Scenes other than the default arrive a moment later, so wait for their layers.
      const watcher = new MutationObserver(() => {
        if (attach()) watcher.disconnect();
      });
      if (!attach()) watcher.observe(stage, { childList: true, subtree: true });
      return () => {
        watcher.disconnect();
        clean?.();
      };
    },
    { scope: root, dependencies: [theme, reduced], revertOnUpdate: true },
  );

  return (
    <div className="scene-stage" ref={root} data-scene={theme} aria-hidden="true">
      <Scene />
    </div>
  );
}
