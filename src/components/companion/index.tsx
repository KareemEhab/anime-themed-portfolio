"use client";
import { useEffect, useRef, useState } from "react";
import { onCheer } from "@/lib/bus";
import { takeEntrance, useCast } from "@/lib/cast";
import { useReducedMotion } from "@/lib/motion";
import { usePref } from "@/lib/prefs";
import { getFoundForms, getPlayedGames } from "@/lib/progress";
import { useTheme } from "@/lib/theme-store";
import { hasAllSix } from "@/lib/world-list";
import { THEMES, type ThemeId } from "@/themes/registry";
import { CompanionEngine } from "./engine";
import { FORM_HINTS, GAME_HINTS, LINES } from "./lines";
import { Rig, Smoke, type BuddyArt } from "./rig";
import "./companion.css";

type ArtLoader = () => Promise<{ default: BuddyArt }>;

/** Only the active character is downloaded. */
const loaders: Record<ThemeId, readonly [ArtLoader, ArtLoader]> = {
  titan: [() => import("./art/titan"), () => import("./art/titan-second")],
  note: [() => import("./art/note"), () => import("./art/note-second")],
  gate: [() => import("./art/gate"), () => import("./art/gate-second")],
  sword: [() => import("./art/sword"), () => import("./art/sword-second")],
  ninja: [() => import("./art/ninja"), () => import("./art/ninja-second")],
  saiyan: [() => import("./art/saiyan"), () => import("./art/saiyan-second")],
  pirate: [() => import("./art/pirate"), () => import("./art/pirate-second")],
};

function hints() {
  return [...(hasAllSix(getFoundForms()) ? [] : FORM_HINTS), ...(hasAllSix(getPlayedGames()) ? [] : GAME_HINTS)];
}

export default function Companion() {
  const shown = usePref("kh-buddy");
  return shown ? <Loader /> : null;
}

function Loader() {
  const theme = useTheme();
  const still = useReducedMotion();
  const { second } = useCast();
  const [loaded, setLoaded] = useState<{ theme: ThemeId; second: boolean; art: BuddyArt } | null>(null);

  useEffect(() => {
    let current = true;
    loaders[theme][second ? 1 : 0]()
      .then((file) => {
        if (current) setLoaded({ theme, second, art: file.default });
      })
      .catch(() => {
        // Offline or blocked. The page works without the character.
      });
    return () => {
      current = false;
    };
  }, [theme, second]);

  // Hide the old character at once, so two worlds never mix.
  if (!loaded || loaded.theme !== theme || loaded.second !== second) return null;
  return <Stage key={`${theme}-${second}-${still}`} theme={theme} second={second} art={loaded.art} still={still} />;
}

function Stage({ theme, second, art, still }: { theme: ThemeId; second: boolean; art: BuddyArt; still: boolean }) {
  const root = useRef<HTMLButtonElement>(null);
  const tilt = useRef<HTMLSpanElement>(null);
  const flip = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const bubbleText = useRef<HTMLSpanElement>(null);
  const bubbleTail = useRef<SVGSVGElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const name = THEMES[theme].cast[second ? 1 : 0];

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
      { theme, lines: LINES[theme][second ? 1 : 0], hints, second, still },
    );
    if (takeEntrance()) engine.introduce();
    const stop = onCheer(() => engine.cheer());
    return () => {
      stop();
      engine.destroy();
    };
  }, [theme, second, still]);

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
        data-cast={second ? "second" : "first"}
        data-still={still ? "" : undefined}
        aria-label={`${name}, the companion. Press Enter to play.`}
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
