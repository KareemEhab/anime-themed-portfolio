"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { onCheer } from "@/lib/bus";
import { reducedMotion } from "@/lib/motion";
import type { ThemeId } from "@/themes/registry";
import "./surge.css";

const LENGTH = 4200;
const count = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Even but irregular spread, the same on every run. */
const spread = (i: number, step = 0.618) => ((i * step) % 1) * 100;

/**
 * The background's answer when Kareem's photo transforms. It marks the stage, so surge.css can move
 * the drawings that are already there, and adds a few extra shapes that go away again.
 */
export function Surge({ stage, theme }: { stage: RefObject<HTMLDivElement | null>; theme: ThemeId }) {
  const [run, setRun] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const stop = onCheer(() => {
      if (reducedMotion()) return;
      // Taking the mark off and reading the layout starts the animations again on a second click.
      element.removeAttribute("data-surge");
      void element.offsetWidth;
      element.setAttribute("data-surge", "");
      setRun((value) => Math.abs(value) + 1);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        element.removeAttribute("data-surge");
        setRun((value) => -value);
      }, LENGTH);
    });
    return () => {
      stop();
      clearTimeout(timer.current);
      element.removeAttribute("data-surge");
    };
  }, [stage]);

  if (run <= 0) return null;
  return (
    <div className="surge" key={run}>
      <span className="surge-tint" />
      <Extras theme={theme} />
    </div>
  );
}

const BOLTS = ["M300 -20 250 190 292 184 214 400 330 160 284 168 350 -20z", "M760 -20 720 150 756 144 690 330 796 122 752 130 800 -20z", "M520 -20 560 130 530 134 600 300 520 110 552 104 480 -20z"];

function Extras({ theme }: { theme: ThemeId }) {
  switch (theme) {
    case "titan":
      return (
        <>
          {count(4).map((i) => <span key={i} className="surge-roar" style={{ animationDelay: `${900 + i * 260}ms` }} />)}
          {count(9).map((i) => <span key={i} className="surge-steam" style={{ left: `${38 + i * 7}%`, animationDelay: `${i * 110}ms` }} />)}
        </>
      );
    case "note":
      return count(26).map((i) => (
        <svg key={i} viewBox="0 0 20 60" className="surge-feather" style={{ left: `${spread(i)}%`, animationDelay: `${spread(i, 0.37) * 16}ms`, width: `${14 + (i % 4) * 6}px` }}>
          <path d="M10 60C9 40 1 34 2 18C3 8 8 2 11 0C17 10 19 22 16 34C14 42 11 46 10 60z" fill={i % 3 ? "#09070c" : "#3a3144"} stroke="#5d5169" />
        </svg>
      ));
    case "gate":
      return (
        <>
          <svg viewBox="0 0 1000 420" className="surge-bolts" preserveAspectRatio="xMidYMin slice">{BOLTS.map((d, i) => <path key={i} d={d} fill={i % 2 ? "#ffd9a8" : "#b8ffe4"} style={{ animationDelay: `${i * 170}ms` }} />)}</svg>
          {count(8).map((i) => <span key={i} className="surge-slip" style={{ top: `${spread(i)}%`, animationDelay: `${i * 90}ms` }} />)}
        </>
      );
    case "sword":
      return count(11).map((i) => <span key={i} className="surge-beam" style={{ left: `${30 + spread(i) * 0.7}%`, width: `${6 + (i % 4) * 9}px`, background: i % 4 ? undefined : "linear-gradient(transparent, #f08a00 40%, transparent)", animationDelay: `${i * 130}ms` }} />);
    case "ninja":
      return count(13).map((i) => (
        <svg key={i} viewBox="0 0 60 160" className="surge-flame" style={{ left: `${28 + i * 5.6}%`, animationDelay: `${spread(i) * 7}ms` }}>
          <path d="M30 0C40 40 60 60 58 104C56 140 44 160 30 160C14 160 2 140 2 108C2 84 18 78 20 50C26 62 32 40 30 0z" fill="#e0420c" />
          <path d="M31 50C36 78 48 90 46 118C44 144 38 158 30 158C20 158 14 142 14 122C14 104 26 98 26 80C30 84 32 70 31 50z" fill="#ffd23c" />
        </svg>
      ));
    case "saiyan":
      return <svg viewBox="0 0 1000 420" className="surge-bolts" preserveAspectRatio="xMidYMin slice">{BOLTS.map((d, i) => <path key={i} d={d} fill="#fff6b0" style={{ animationDelay: `${300 + i * 420}ms` }} />)}</svg>;
    case "element":
      return count(12).map((i) => <span key={i} className="surge-spray" style={{ left: `${10 + spread(i) * 0.8}%`, background: ["#f2e6b8", "#e2683a", "#7d9a4a", "#4fa6c4"][i % 4], animationDelay: `${i * 120}ms` }} />);
    case "pirate":
      return (
        <>
          <svg viewBox="0 0 1000 420" className="surge-bolts" preserveAspectRatio="xMidYMin slice">{BOLTS.map((d, i) => <path key={i} d={d} fill="#d9fff6" style={{ animationDelay: `${200 + i * 520}ms` }} />)}</svg>
          {count(18).map((i) => <span key={i} className="surge-spray" style={{ left: `${44 + spread(i) * 0.4}%`, animationDelay: `${500 + spread(i, 0.37) * 9}ms` }} />)}
        </>
      );
  }
}
