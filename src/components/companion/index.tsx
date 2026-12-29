"use client";
import { useEffect, useRef, useState } from "react";
import { onCheer } from "@/lib/bus";
import { useReducedMotion } from "@/lib/motion";
import { usePref } from "@/lib/prefs";
import { useTheme } from "@/lib/theme-store";
import { THEMES, type ThemeId } from "@/themes/registry";
import { CompanionEngine } from "./engine";
import { Rig, Smoke, type BuddyArt } from "./rig";
import "./companion.css";

/** Only the active character is downloaded. */
const loaders: Record<ThemeId, () => Promise<{ default: BuddyArt }>> = {
  titan: () => import("./art/titan"),
  note: () => import("./art/note"),
  gate: () => import("./art/gate"),
  sword: () => import("./art/sword"),
  ninja: () => import("./art/ninja"),
  saiyan: () => import("./art/saiyan"),
};

export default function Companion() {
  const shown = usePref("kh-buddy");
  return shown ? <Loader /> : null;
}

function Loader() {
  const theme = useTheme();
  const still = useReducedMotion();
  const [loaded, setLoaded] = useState<{ theme: ThemeId; art: BuddyArt } | null>(null);

  useEffect(() => {
    let current = true;
    loaders[theme]()
      .then((file) => {
        if (current) setLoaded({ theme, art: file.default });
      })
      .catch(() => {
        // Offline or blocked. The page works without the character.
      });
    return () => {
      current = false;
    };
  }, [theme]);

  // Hide the old character at once, so two worlds never mix.
  if (!loaded || loaded.theme !== theme) return null;
  return <Stage key={`${theme}-${still}`} theme={theme} art={loaded.art} still={still} />;
}

function Stage({ theme, art, still }: { theme: ThemeId; art: BuddyArt; still: boolean }) {
  const root = useRef<HTMLButtonElement>(null);
  const tilt = useRef<HTMLSpanElement>(null);
  const flip = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const bubbleText = useRef<HTMLSpanElement>(null);
  const bubbleTail = useRef<SVGSVGElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const { buddy } = THEMES[theme];

  useEffect(() => {
    if (!layer.current || !root.current || !tilt.current || !flip.current) return;
    if (!bubble.current || !bubbleText.current || !bubbleTail.current) return;
    const engine = new CompanionEngine(
      {
        root: root.current,
        tilt: tilt.current,
        flip: flip.current,
        bubble: bubble.current,
        bubbleText: bubbleText.current,
        bubbleTail: bubbleTail.current,
        cables: Array.from(layer.current.querySelectorAll<HTMLElement>(".buddy-cable")),
        ghosts: Array.from(root.current.querySelectorAll<HTMLElement>(".buddy-ghost")),
      },
      { theme, buddy: THEMES[theme].buddy, still },
    );
    const stop = onCheer(() => engine.cheer());
    return () => {
      stop();
      engine.destroy();
    };
  }, [theme, still]);

  return (
    <div className="buddy-layer" ref={layer}>
      {theme === "titan" && (
        <>
          <span className="buddy-cable" aria-hidden="true" />
          <span className="buddy-cable" aria-hidden="true" />
        </>
      )}
      <button
        type="button"
        className="buddy-root"
        ref={root}
        data-still={still ? "" : undefined}
        aria-label={`${buddy.name}, the companion. Press Enter to play.`}
      >
        <span className="buddy-pop">
          {Array.from({ length: art.ghosts }, (_, i) => (
            <span key={i} className={`buddy-ghost buddy-ghost-${i + 1}`}>
              <span className="buddy-ghost-in">
                {theme === "ninja" ? (
                  <>
                    <span className="buddy-clone">
                      <Rig art={art} />
                    </span>
                    <svg className="buddy-svg" viewBox="0 0 100 100" fill="none">
                      <Smoke className="buddy-smoke-in" fill="#fffaf0" shade="#e3d5bd" ink={art.ink} />
                      <Smoke className="buddy-smoke-out" fill="#fffaf0" shade="#e3d5bd" ink={art.ink} />
                    </svg>
                  </>
                ) : (
                  <Rig art={art} />
                )}
              </span>
            </span>
          ))}
          <span className="buddy-tilt" ref={tilt}>
            <span className="buddy-flip" ref={flip}>
              <Rig art={art} />
            </span>
            {art.decoy}
          </span>
          {art.overlay && (
            <span className="buddy-over">
              <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" focusable="false">
                {art.overlay}
              </svg>
            </span>
          )}
        </span>
      </button>
      <div className="buddy-bubble" ref={bubble} aria-hidden="true" data-still={still ? "" : undefined}>
        <span className="buddy-bubble-in">
          <span ref={bubbleText} />
          <svg className="buddy-bubble-tail" ref={bubbleTail} viewBox="0 0 18 13">
            <path d="M1 0 9 11 17 0" />
          </svg>
        </span>
      </div>
    </div>
  );
}
