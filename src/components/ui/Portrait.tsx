"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import photo from "@/assets/kareem.webp";
import { forms } from "@/content/forms";
import { burstFrom, cheer, showFinale } from "@/lib/bus";
import { setFormWorld, useFormWorld } from "@/lib/form";
import { markFormFound } from "@/lib/progress";
import { play } from "@/lib/sound";
import { useReducedMotion } from "@/lib/motion";
import { useTheme } from "@/lib/theme-store";
import { THEMES, type ThemeId } from "@/themes/registry";
import { FormQuest } from "./Quests";

const LENGTH = 1300;
/** Leaves time to enjoy the sixth form before the finale opens. */
const FINALE_WAIT = 2600;

/** Turns true once the page has loaded, so the second picture never slows the first one down. */
function useAfterLoad() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const go = () => {
      timer = setTimeout(() => setReady(true), 400);
    };
    if (document.readyState === "complete") go();
    else addEventListener("load", go, { once: true });
    return () => {
      removeEventListener("load", go);
      clearTimeout(timer);
    };
  }, []);
  return [ready, () => setReady(true)] as const;
}

/** Kareem's photo. A click plays the world's effect and turns the photo into that world's version of Kareem. */
export function Portrait() {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const [ready, wake] = useAfterLoad();
  // Both are kept per world, so a new world starts from the photo.
  const changedIn = useFormWorld();
  const [loadedIn, setLoadedIn] = useState<ThemeId | null>(null);
  const changed = changedIn === theme;
  const words = THEMES[theme];
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const finale = useRef<ReturnType<typeof setTimeout>>(undefined);
  const behind = useRef<HTMLCanvasElement>(null);
  const before = useRef<HTMLCanvasElement>(null);
  const dragon = useRef<() => void>(undefined);

  useEffect(() => () => {
    clearTimeout(timer.current);
    clearTimeout(finale.current);
    dragon.current?.();
  }, []);

  function callDragon() {
    void import("./dragon").then(({ flyDragon }) => {
      dragon.current?.();
      if (behind.current && before.current) dragon.current = flyDragon(behind.current, before.current);
    });
  }

  return (
    <div
      className="portrait"
      data-playing={playing || undefined}
      data-changed={(changed && loadedIn === theme) || undefined}
      onPointerEnter={wake}
    >
      <span className="portrait-glow" aria-hidden="true" />
      {theme === "saiyan" && <canvas ref={behind} className="portrait-dragon portrait-dragon-behind" aria-hidden="true" />}
      <button
        type="button"
        className="portrait-button"
        aria-pressed={changed}
        aria-label="Photo of Kareem. Press to transform it to match this world."
        onClick={(event) => {
          wake();
          setFormWorld(changed ? null : theme);
          if (!changed) {
            if (markFormFound(theme)) finale.current = setTimeout(showFinale, FINALE_WAIT);
            cheer();
          }
          play("special");
          if (reduced) return;
          if (theme === "saiyan" && !changed) callDragon();
          burstFrom(event.currentTarget, 2);
          setRun((value) => value + 1);
          setPlaying(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setPlaying(false), LENGTH);
        }}
      >
        <span className="portrait-back" key={`back-${run}`} aria-hidden="true">{playing && <Behind theme={theme} />}</span>
        <span className="portrait-frame">
          <Image src={photo} alt="" preload fetchPriority="high" sizes="(max-width: 860px) 62vw, 380px" className="portrait-photo" />
          <span className="portrait-form">
            {ready && (
              <Image
                key={theme}
                src={forms[theme]}
                alt=""
                loading="eager"
                sizes="(max-width: 860px) 62vw, 380px"
                onLoad={() => setLoadedIn(theme)}
              />
            )}
          </span>
          <span className="portrait-front" key={`front-${run}`} aria-hidden="true">{playing && <Front theme={theme} />}</span>
        </span>
      </button>
      {theme === "saiyan" && <canvas ref={before} className="portrait-dragon" aria-hidden="true" />}
      <p className="portrait-caption">{changed ? words.photoDone : words.photoHint}</p>
      <FormQuest />
    </div>
  );
}

const spokes = Array.from({ length: 14 }, (_, index) => index);

/** Drawn behind the frame while the effect plays. */
function Behind({ theme }: { theme: ThemeId }) {
  if (theme === "saiyan") {
    return (
      <svg viewBox="-100 -125 200 250" className="fx-aura">
        <path d="M-62 118Q-104 70-84 18L-98-22-72-20-86-70-54-58-52-108-22-84 0-125 22-84 52-108 54-58 86-70 72-20 98-22 84 18Q104 70 62 118z" fill="#ffd62e" />
        <path d="M-52 112Q-84 66-68 18L-78-10-58-8-66-52-42-42-40-84-16-64 0-100 16-64 40-84 42-42 66-52 58-8 78-10 68 18Q84 66 52 112z" fill="#fff3a8" />
      </svg>
    );
  }
  if (theme === "sword") {
    return (
      <svg viewBox="-100 -100 200 200" className="fx-ring">
        <circle r="88" fill="none" stroke="#0a5f96" strokeWidth="3" strokeDasharray="60 12" />
        <circle r="96" fill="none" stroke="#f08a00" strokeWidth="2" strokeDasharray="8 14" />
      </svg>
    );
  }
  if (theme === "ninja") return <><span className="fx-clone fx-clone-a" /><span className="fx-clone fx-clone-b" /></>;
  return null;
}

/** Drawn over the photo while the effect plays. */
function Front({ theme }: { theme: ThemeId }) {
  switch (theme) {
    case "titan":
      return (
        <>
          <span className="fx-flash" />
          <svg viewBox="0 0 100 125" className="fx-bolt">
            <path d="M58-4 40 36l14 2-24 38 16 1-18 52 46-66-18-2 24-34-17-3 14-28z" fill="#fff6c9" stroke="#f6b61e" strokeWidth="2.500" />
          </svg>
          {spokes.slice(0, 7).map((n) => <span key={n} className="fx-puff" style={{ left: `${n * 15 - 6}%`, animationDelay: `${n * 45}ms` }} />)}
        </>
      );
    case "note":
      return (
        <svg viewBox="0 0 100 125" className="fx-pen">
          <path d="M0 0 9-5 34-46l-5-4L2-9z" fill="#17131a" stroke="#d9c9a0" strokeWidth="1.500" />
        </svg>
      );
    case "gate":
      return <>{spokes.slice(0, 6).map((n) => <span key={n} className="fx-slice" style={{ top: `${n * 17}%`, animationDelay: `${n * 38}ms` }} />)}</>;
    case "sword":
      return (
        <svg viewBox="-50 -62 100 124" className="fx-streaks">
          {spokes.map((n) => (
            <rect key={n} x="14" y="-1" width="70" height="2.500" fill={["#0a5f96", "#f08a00", "#e23e6d", "#26a66b"][n % 4]} transform={`rotate(${n * 25.700})`} />
          ))}
        </svg>
      );
    case "ninja":
      return <>{spokes.slice(0, 9).map((n) => <span key={n} className="fx-smoke" style={{ left: `${(n % 3) * 34 - 4}%`, top: `${Math.floor(n / 3) * 32}%`, animationDelay: `${n * 26}ms` }} />)}</>;
    case "saiyan":
      return <span className="fx-flash" />;
    case "element":
      return <>{spokes.slice(0, 8).map((n) => <span key={n} className="fx-element" style={{ background: ["#f2e6b8", "#e2683a", "#7d9a4a", "#4fa6c4"][n % 4], left: `${(n * 37) % 90}%`, animationDelay: `${n * 50}ms` }} />)}</>;
    case "pirate":
      return (
        <svg viewBox="0 0 100 125" className="fx-tide" preserveAspectRatio="none">
          <path d="M-20 30Q-5 12 10 30Q25 12 40 30Q55 12 70 30Q85 12 100 30Q115 12 130 30V260H-20z" fill="#bff3ec" />
          <path d="M-20 44Q-2 24 16 44Q34 24 52 44Q70 24 88 44Q106 24 124 44V260H-20z" fill="#2f9aa3" />
          <path d="M-20 62Q0 40 20 62Q40 40 60 62Q80 40 100 62Q120 40 140 62V260H-20z" fill="#125566" />
        </svg>
      );
  }
}
