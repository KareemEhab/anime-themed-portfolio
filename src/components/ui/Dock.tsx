"use client";
import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { GOAL, OPEN_THEMES, SECRET_THEME, THEMES, type ThemeId } from "@/themes/registry";
import { forms } from "@/content/forms";
import { showFinale } from "@/lib/bus";
import { switchCast, useCast } from "@/lib/cast";
import { useFoundForms, usePlayedGames } from "@/lib/progress";
import { countOpen, hasAllSix } from "@/lib/world-list";
import { requestTheme, useTheme } from "@/lib/theme-store";
import { setPref, usePref } from "@/lib/prefs";
import { play } from "@/lib/sound";
import { Dialog } from "./Dialog";

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
      {on ? (
        <path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="m15.5 9.5 5 5m0-5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}

function BuddyIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 11a7 7 0 0 1 14 0c0 4-3 6.5-7 6.5S5 15 5 11z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M9.5 10.5v2m5-2v2M8 20.500h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {!on && <path d="m4 21 16-18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
    </svg>
  );
}

export function Dock() {
  const theme = useTheme();
  const sound = usePref("kh-sound");
  const buddy = usePref("kh-buddy");
  const found = useFoundForms();
  const games = usePlayedGames();
  const cast = useCast();
  const secret = hasAllSix(found);
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);

  const pick = (id: ThemeId, event: MouseEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setOpen(false);
    requestTheme(id, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };

  return (
    <div className="dock" role="group" aria-label="Site settings">
      <button type="button" className="dock-main" ref={opener} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span className="dock-dot" aria-hidden="true" />
        <span>Change world</span>
      </button>
      <button
        type="button"
        className="dock-icon"
        aria-pressed={sound}
        aria-label="Sound effects"
        title={sound ? "Turn sound off" : "Turn sound on"}
        onClick={() => {
          setPref("kh-sound", !sound);
          play("success");
        }}
      >
        <SoundIcon on={sound} />
      </button>
      <button
        type="button"
        className="dock-icon"
        aria-pressed={buddy}
        aria-label="Companion character"
        title={buddy ? "Hide the companion" : "Show the companion"}
        onClick={() => setPref("kh-buddy", !buddy)}
      >
        <BuddyIcon on={buddy} />
      </button>
      {cast.open && (
        <button
          type="button"
          className="dock-icon"
          aria-label={`Switch to ${THEMES[theme].cast[cast.second ? 0 : 1]}`}
          title={`Switch to ${THEMES[theme].cast[cast.second ? 0 : 1]}`}
          onClick={() => {
            switchCast(!cast.second);
            play("tap");
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h14m-4-4 4 4-4 4M20 16H6m4-4-4 4 4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} label="Choose a world" className="dialog-worlds">
        <h2>Choose a world</h2>
        {secret ? (
          <div className="worlds-found worlds-done">
            <p>You found six of my forms, and the hidden world is open.</p>
            <button
              type="button"
              className="btn"
              onClick={() => {
                opener.current?.focus();
                setOpen(false);
                // The picker has to close before the next dialog opens.
                setTimeout(showFinale, 60);
              }}
            >
              See them together
            </button>
          </div>
        ) : (
          <p className="worlds-found">
            Forms found: {countOpen(found)} of {GOAL}. Click my photo in any six worlds to open the last one.
          </p>
        )}
        {!cast.open && (
          <p className="worlds-found">
            Games played: {countOpen(games)} of {GOAL}. Any six bring a new companion.
          </p>
        )}
        <ul className="worlds">
          {(secret ? [...OPEN_THEMES, SECRET_THEME] : OPEN_THEMES).map((id) => {
            const item = THEMES[id];
            return (
              <li key={id} className={id === SECRET_THEME ? "world-last" : undefined}>
                <button
                  type="button"
                  className="world"
                  data-theme={id}
                  aria-current={id === theme || undefined}
                  onClick={(event) => pick(id, event)}
                >
                  <span className="world-art" aria-hidden="true">
                    {found.includes(id) ? <Image src={forms[id]} alt="" sizes="280px" className="world-form" /> : <WorldMark id={id} />}
                  </span>
                  <span className="world-name">{item.series}</span>
                  {id !== SECRET_THEME && (!secret || !cast.open) && (
                    <span className="world-done">
                      <span data-done={found.includes(id) || undefined}>{found.includes(id) ? "Photo done" : "Photo"}</span>
                      <span data-done={games.includes(id) || undefined}>{games.includes(id) ? "Game done" : "Game"}</span>
                    </span>
                  )}
                  {id === theme && <span className="world-now">You are here</span>}
                </button>
              </li>
            );
          })}
          {!secret && (
            <li className="world-last world-locked">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" strokeWidth="2.500" /><rect x="4" y="11" width="16" height="10" rx="2" fill="currentColor" /></svg>
              <span>The hidden world is locked</span>
            </li>
          )}
        </ul>
      </Dialog>
    </div>
  );
}

/** One small drawing per world for the picker. */
function WorldMark({ id }: { id: ThemeId }) {
  const [, main, detail] = THEMES[id].swatch;
  const art: Record<ThemeId, React.ReactNode> = {
    titan: (<><path d="M0 60V38h120v22z" fill="#8b9484" /><path d="M0 45h120M0 52h120M15 38v7m30-7v7m30-7v7M30 45v7m30-7v7m30-7v7" stroke="#5c6657" /><path d="M62 38c0-22 8-30 21-30s20 9 20 30z" fill={detail} /><path d="M73 22h6m8 0h6" stroke="#fff" strokeWidth="4" /><path d="M70 30h26" stroke="#f4d9c6" strokeWidth="3" strokeDasharray="4 1.500" /><path d="M50 42v-9q3-4 6 0v9m2 0v-10q3-4 6 0v10" fill="#b0483a" /></>),
    note: (<><path d="m34 12 46-6 8 44-46 7z" fill="#050406" stroke="#4d4456" /><path d="m44 22 28-4m-26 11 28-4" stroke={main} strokeWidth="2.500" /><circle cx="94" cy="42" r="11" fill={detail} /><path d="M94 32q1-7 7-8" stroke="#8a6a3a" strokeWidth="2.500" fill="none" /></>),
    gate: (<>{[0, 1, 2, 3].map((n) => (<g key={n} transform={`translate(${14 + n * 24} 8)`}><rect width="20" height="42" rx="9" fill="#3a2415" stroke="#80573a" /><text x="10" y="30" textAnchor="middle" fontSize="24" fill={main}>{[1, 0, 4, 8][n]}</text></g>))}</>),
    sword: (<><path d="M38 34h44l-6 8H44zM46 24h28l5 8H41zM52 12h16l4 10H48zM60 2l5 9H55zM46 44h28L60 58z" fill="#7e93a5" stroke={main} /><path d="M20 50 34 36M100 50 86 36" stroke={detail} strokeWidth="4" /></>),
    ninja: (<><path d="M8 20h104v20H8z" fill={detail} /><rect x="30" y="14" width="60" height="30" rx="5" fill="#cdd5da" stroke="#5d6a72" strokeWidth="2" /><path d="M48 36c-6-14 8-20 18-14 8 6 0 15-6 11-4-3 0-7 3-5m3 7 8 3" fill="none" stroke="#38444b" strokeWidth="3" strokeLinecap="round" /></>),
    saiyan: (<><circle cx="60" cy="30" r="25" fill={main} stroke="#0c1838" strokeWidth="3" /><path d="m60 14 4 11h12l-9 7 3 12-10-7-10 7 3-12-9-7h12z" fill="#c22a10" /><path d="M46 17q4-6 11-7" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></>),
    element: (<><path d="M60 30V4A26 26 0 0 1 86 30z" fill="#e2683a" /><path d="M60 30H86A26 26 0 0 1 60 56z" fill="#7d9a4a" /><path d="M60 30V56A26 26 0 0 1 34 30z" fill="#4fa6c4" /><path d="M60 30H34A26 26 0 0 1 60 4z" fill="#f2e6b8" /><circle cx="60" cy="30" r="8" fill={main} stroke="#fff" strokeWidth="3" /></>),
    pirate: (<><path d="M0 48q10 8 20 0t20 0 20 0 20 0 20 0 20 0V60H0z" fill="#2f9aa3" /><path d="M36 36h48l-7 12H43z" fill="#8a4d26" stroke="#071c26" strokeWidth="2" /><path d="M60 6v30" stroke="#7a4a26" strokeWidth="3" /><path d="M42 11h36q5 10-1 20-17-5-35 0 5-10 0-20z" fill="#fbeecb" stroke="#071c26" strokeWidth="2" /><path d="m54 16-5 5 5 5m12-10 5 5-5 5" fill="none" stroke={detail} strokeWidth="3" /><path d="M60 6h12l-3 3 3 3H60z" fill={main} /></>),
  };
  return <svg viewBox="0 0 120 60">{art[id]}</svg>;
}
