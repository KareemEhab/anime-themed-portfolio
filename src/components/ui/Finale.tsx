"use client";
import Image from "next/image";
import { useEffect, type CSSProperties } from "react";
import { forms } from "@/content/forms";
import { play } from "@/lib/sound";
import { requestTheme } from "@/lib/theme-store";
import { THEMES, THEME_IDS } from "@/themes/registry";
import { Dialog } from "./Dialog";
import "./finale.css";

const STEP = 170;

/** The reward for finding every form: all six together. Each panel leads to its world. */
export default function Finale({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const timers = THEME_IDS.map((_, index) => setTimeout(() => play("hit"), 250 + index * STEP));
    timers.push(setTimeout(() => play("success"), 400 + THEME_IDS.length * STEP));
    return () => timers.forEach(clearTimeout);
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} label="All six forms" className="dialog-finale">
      <h2>Six worlds, one Kareem</h2>
      <ul className="finale">
        {THEME_IDS.map((id, index) => (
          <li key={id} style={{ "--wait": `${200 + index * STEP}ms`, "--edge": THEMES[id].swatch[1] } as CSSProperties}>
            <button
              type="button"
              aria-label={`Go to the ${THEMES[id].series} world`}
              onClick={(event) => {
                const box = event.currentTarget.getBoundingClientRect();
                onClose();
                requestTheme(id, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
              }}
            >
              <Image src={forms[id]} alt="" loading="eager" sizes="(max-width: 700px) 60vw, 420px" />
            </button>
          </li>
        ))}
      </ul>
      <div className="finale-end">
        <p>You found every form. Pick a panel to go back to its world, or tell me which one is your favorite.</p>
        <a className="btn" href="#contact" onClick={onClose}>Send me a message</a>
      </div>
    </Dialog>
  );
}
