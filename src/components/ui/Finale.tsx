"use client";
import Image from "next/image";
import { useEffect, type CSSProperties } from "react";
import { forms } from "@/content/forms";
import { play } from "@/lib/sound";
import { requestTheme } from "@/lib/theme-store";
import { OPEN_THEMES, SECRET_THEME, THEMES } from "@/themes/registry";
import { Dialog } from "./Dialog";
import "./finale.css";

const STEP = 170;

/** The reward for finding every form: all six together. Each panel leads to its world. */
export default function Finale({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const timers = OPEN_THEMES.map((_, index) => setTimeout(() => play("hit"), 250 + index * STEP));
    timers.push(setTimeout(() => play("success"), 400 + OPEN_THEMES.length * STEP));
    return () => timers.forEach(clearTimeout);
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} label="All six forms" className="dialog-finale">
      <h2>Six worlds, one Kareem</h2>
      <ul className="finale">
        {OPEN_THEMES.map((id, index) => (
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
        <p>You found every form, and that opened a seventh world. It stays in the world picker from now on.</p>
        <button
          type="button"
          className="btn"
          onClick={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            onClose();
            requestTheme(SECRET_THEME, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
          }}
        >
          Set sail
        </button>
      </div>
    </Dialog>
  );
}
