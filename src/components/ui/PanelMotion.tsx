"use client";
import { useEffect } from "react";
import { getTheme } from "@/lib/theme-store";
import { useReducedMotion } from "@/lib/motion";
import type { ThemeId } from "@/themes/registry";

interface Entrance {
  from: Keyframe;
  origin?: string;
  duration: number;
  easing: string;
}

const OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
/** Goes a little too far and settles. */
const BACK = "cubic-bezier(0.34, 1.4, 0.64, 1)";

/** How a panel arrives in each world. Only transform and opacity, so the browser can run it off the main thread. */
const ENTRANCES: Record<ThemeId, Entrance> = {
  titan: { from: { transform: "translateY(90px) rotate(0.6deg)" }, duration: 800, easing: OUT },
  note: { from: { transform: "perspective(1400px) rotateY(-38deg)", opacity: 0 }, origin: "0 50%", duration: 900, easing: OUT },
  gate: { from: { transform: "scaleY(0.02)", opacity: 0.4 }, duration: 500, easing: OUT },
  sword: { from: { transform: "translateX(80px)", opacity: 0 }, duration: 600, easing: OUT },
  ninja: { from: { transform: "scaleY(0.04)", opacity: 0.3 }, origin: "50% 0", duration: 700, easing: OUT },
  saiyan: { from: { transform: "scale(1.12) rotate(-1.5deg)", opacity: 0 }, duration: 450, easing: BACK },
  element: { from: { transform: "translateY(60px) scale(0.97)", opacity: 0 }, duration: 750, easing: BACK },
  pirate: { from: { transform: "translateY(70px) rotate(-2.2deg)", opacity: 0 }, origin: "50% 0", duration: 800, easing: BACK },
};

/** Panel entrances. The experience line fills with a scroll timeline in globals.css. */
export default function PanelMotion() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const running = new Set<Animation>();
    const watcher = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          // A panel above the screen was passed already, so it stays as it is.
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          watcher.unobserve(target);
          if (!isIntersecting) continue;
          const { from, origin, duration, easing } = ENTRANCES[getTheme()];
          const first = origin ? { ...from, transformOrigin: origin } : from;
          const last = origin ? { transformOrigin: origin } : {};
          const move = target.animate([first, last], { duration, easing, delay: order++ * 80, fill: "backwards" });
          running.add(move);
          move.onfinish = () => running.delete(move);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll(".panel").forEach((panel) => watcher.observe(panel));
    return () => {
      watcher.disconnect();
      running.forEach((move) => move.cancel());
    };
  }, [reduced]);

  return null;
}
