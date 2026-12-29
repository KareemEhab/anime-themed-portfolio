"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { onFinale } from "@/lib/bus";
import { useTheme } from "@/lib/theme-store";
import { THEMES } from "@/themes/registry";

const PanelMotion = dynamic(() => import("./PanelMotion"), { ssr: false });
const FxLayer = dynamic(() => import("@/components/fx"), { ssr: false });
const Companion = dynamic(() => import("@/components/companion"), { ssr: false });

const Finale = dynamic(() => import("./Finale"), { ssr: false });

/** Downloads the finale only when somebody earns it. */
function FinaleHost() {
  const [wanted, setWanted] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => onFinale(() => {
    // Never open on top of another dialog. The world picker has a button for later.
    if (document.querySelector("dialog[open]")) return;
    setWanted(true);
    setOpen(true);
  }), []);
  return wanted ? <Finale open={open} onClose={() => setOpen(false)} /> : null;
}

/** Waits until the page has painted and the browser is idle, or until the visitor does something. */
function useSettled() {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const off = new AbortController();
    const go = () => {
      off.abort();
      setSettled(true);
    };
    const afterLoad = () => {
      if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 1500 });
      else setTimeout(go, 300);
    };
    for (const type of ["pointerdown", "pointermove", "keydown", "scroll"]) {
      addEventListener(type, go, { signal: off.signal, passive: true });
    }
    if (document.readyState === "complete") afterLoad();
    else addEventListener("load", afterLoad, { signal: off.signal });
    return () => off.abort();
  }, []);
  return settled;
}

export function Effects() {
  const settled = useSettled();
  const theme = useTheme();

  // The server sends the default colour, so a saved or linked world has to set its own.
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEMES[theme].bar);
  }, [theme]);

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

  if (!settled) return null;
  return (
    <>
      <PanelMotion />
      <FxLayer />
      <Companion />
      <FinaleHost />
    </>
  );
}
