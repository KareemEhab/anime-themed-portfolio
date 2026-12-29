"use client";
import { useEffect, useRef, useState } from "react";
import { onCheer } from "@/lib/bus";
import { useFormWorld } from "@/lib/form";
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

/** The main character, the one that joins later, and what the main one turns into. */
type Kind = "first" | "second" | "form";
const SLOT: Record<Kind, 0 | 1 | 2> = { first: 0, second: 1, form: 2 };

type ArtLoader = () => Promise<{ default: BuddyArt }>;

/** Only the active character is downloaded. */
const loaders: Record<ThemeId, readonly [ArtLoader, ArtLoader, ArtLoader]> = {
  titan: [() => import("./art/titan"), () => import("./art/titan-second"), () => import("./art/titan-form")],
  note: [() => import("./art/note"), () => import("./art/note-second"), () => import("./art/note-form")],
  gate: [() => import("./art/gate"), () => import("./art/gate-second"), () => import("./art/gate-form")],
  sword: [() => import("./art/sword"), () => import("./art/sword-second"), () => import("./art/sword-form")],
  ninja: [() => import("./art/ninja"), () => import("./art/ninja-second"), () => import("./art/ninja-form")],
  saiyan: [() => import("./art/saiyan"), () => import("./art/saiyan-second"), () => import("./art/saiyan-form")],
  element: [() => import("./art/element"), () => import("./art/element-second"), () => import("./art/element-form")],
  pirate: [() => import("./art/pirate"), () => import("./art/pirate-second"), () => import("./art/pirate-form")],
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
  const kind: Kind = useFormWorld() === theme && !second ? "form" : second ? "second" : "first";
  const [loaded, setLoaded] = useState<{ theme: ThemeId; kind: Kind; art: BuddyArt } | null>(null);

  useEffect(() => {
    let current = true;
    loaders[theme][SLOT[kind]]()
      .then((file) => {
        if (current) setLoaded({ theme, kind, art: file.default });
        // Ready for the photo, so the change is instant.
        if (kind === "first") void loaders[theme][SLOT.form]().catch(() => {});
      })
      .catch(() => {
        // Offline or blocked. The page works without the character.
      });
    return () => {
      current = false;
    };
  }, [theme, kind]);

  // Hide the old character at once, so two worlds never mix.
  if (!loaded || loaded.theme !== theme || (loaded.kind === "second") !== second) return null;
  return <Stage key={`${theme}-${loaded.kind}-${still}`} theme={theme} kind={loaded.kind} art={loaded.art} still={still} />;
}

function Stage({ theme, kind, art, still }: { theme: ThemeId; kind: Kind; art: BuddyArt; still: boolean }) {
  const root = useRef<HTMLButtonElement>(null);
  const tilt = useRef<HTMLSpanElement>(null);
  const flip = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const bubbleText = useRef<HTMLSpanElement>(null);
  const bubbleTail = useRef<SVGSVGElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const second = kind === "second";
  const name = THEMES[theme].cast[SLOT[kind]];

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
      { theme, lines: LINES[theme][SLOT[kind]], hints, second, still },
    );
    if (takeEntrance() || kind === "form") engine.introduce();
    const stop = onCheer(() => engine.cheer());
    return () => {
      stop();
      engine.destroy();
    };
  }, [theme, kind, second, still]);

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
        data-cast={kind}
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
