"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { getTheme } from "@/lib/theme-store";
import { useReducedMotion } from "@/lib/motion";
import type { ThemeId } from "@/themes/registry";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** How a panel arrives in each world. */
const entrances: Record<ThemeId, gsap.TweenVars> = {
  titan: { y: 90, rotation: 0.6, duration: 0.8, ease: "power4.out" },
  note: { rotationY: -38, transformOrigin: "0% 50%", transformPerspective: 1400, opacity: 0, duration: 0.9, ease: "power3.out" },
  gate: { scaleY: 0.02, opacity: 0.4, duration: 0.5, ease: "expo.out" },
  sword: { x: 80, opacity: 0, duration: 0.6, ease: "power3.out" },
  ninja: { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "power3.inOut" },
  saiyan: { scale: 1.12, rotation: -1.5, opacity: 0, duration: 0.45, ease: "back.out(1.6)" },
  pirate: { y: 70, rotation: -2.2, transformOrigin: "50% 0%", opacity: 0, duration: 0.8, ease: "back.out(1.4)" },
};

/** Panel entrances and the experience line that fills as you scroll. */
export default function PanelMotion() {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      ScrollTrigger.batch(".panel", {
        start: "top 88%",
        once: true,
        onEnter: (panels) =>
          gsap.from(panels, { ...entrances[getTheme()], stagger: 0.08, clearProps: "all" }),
      });
      gsap.fromTo(
        ".rail-fill",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".rail", start: "top 70%", end: "bottom 60%", scrub: 0.4 } },
      );
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );

  return null;
}
