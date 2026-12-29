"use client";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { getTheme } from "@/lib/theme-store";
import { useReducedMotion } from "@/lib/motion";
import type { ThemeId } from "@/themes/registry";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FxLayer = dynamic(() => import("@/components/fx"), { ssr: false });
const Companion = dynamic(() => import("@/components/companion"), { ssr: false });

/** How a panel arrives in each world. */
const entrances: Record<ThemeId, gsap.TweenVars> = {
  titan: { y: 90, rotation: 0.6, duration: 0.8, ease: "power4.out" },
  note: { rotationY: -38, transformOrigin: "0% 50%", transformPerspective: 1400, opacity: 0, duration: 0.9, ease: "power3.out" },
  gate: { scaleY: 0.02, opacity: 0.4, duration: 0.5, ease: "expo.out" },
  sword: { x: 80, opacity: 0, duration: 0.6, ease: "power3.out" },
  ninja: { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "power3.inOut" },
  saiyan: { scale: 1.12, rotation: -1.5, opacity: 0, duration: 0.45, ease: "back.out(1.6)" },
};

export function Effects() {
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => root.toggleAttribute("data-paused", document.hidden);
    document.addEventListener("visibilitychange", sync);

    // On phones the panels cover the art, so it holds still while scrolling and below the hero.
    const phone = matchMedia("(max-width: 860px)");
    let rest = 0;
    const settle = () => root.toggleAttribute("data-calm", phone.matches && scrollY > innerHeight * 0.8);
    const onScroll = () => {
      if (phone.matches) root.setAttribute("data-calm", "");
      clearTimeout(rest);
      rest = window.setTimeout(settle, 180);
    };
    addEventListener("scroll", onScroll, { passive: true });
    phone.addEventListener("change", settle);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      removeEventListener("scroll", onScroll);
      phone.removeEventListener("change", settle);
      clearTimeout(rest);
    };
  }, []);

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

  return (
    <>
      <FxLayer />
      <Companion />
    </>
  );
}
