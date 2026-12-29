"use client";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { burstFrom } from "@/lib/bus";
import { reducedMotion } from "@/lib/motion";
import { gamePlayed } from "@/lib/cast";
import { play } from "@/lib/sound";
import { BOSS_HP, DROPS, RECOVER_AFTER, healed, hitDamage, hpLevel, isSkill, nextCombo, pick, seconds } from "./logic";
import { PressButton, Status, now, useTimers } from "./kit";

const BOSS = "Mossback, keeper of legacy code";
const SEGMENTS = 20;
const TICK = 100;

interface Fight {
  hp: number;
  combo: number;
  best: number;
  phase: "ready" | "fighting" | "dying" | "won";
  healing: boolean;
}

interface Hit {
  id: number;
  damage: number;
  skill: boolean;
  arc: number;
  x: number;
  y: number;
}

const FRESH: Fight = { hp: BOSS_HP, combo: 0, best: 0, phase: "ready", healing: false };

const ARCS = [
  { rotate: -24, flip: 1 },
  { rotate: 22, flip: -1 },
  { rotate: -72, flip: 1 },
  { rotate: 4, flip: -1 },
];

function Beast() {
  const half = (
    <>
      <path d="M0 40 C-40 30 -96 34 -138 74 C-190 120 -206 190 -196 262 L0 262Z" fill="#26364a" />
      <path d="M-138 74 L-150 44 L-120 62 L-116 30 L-94 54 L-80 28 L-66 52Z" fill="#31465f" />
      <path d="M-196 262 C-214 210 -204 150 -168 110 C-176 160 -160 214 -128 262Z" fill="#1b2838" />
      <path d="M-160 120 C-140 108 -112 106 -92 116 C-110 130 -140 134 -160 120Z" fill="#4d7a5e" />
      <path d="M-128 82 C-108 70 -84 70 -68 82 C-86 92 -110 94 -128 82Z" fill="#5f9270" />
      <path d="M-30 -20 C-58 -34 -84 -58 -88 -100 C-72 -82 -64 -74 -56 -72 C-66 -92 -64 -112 -54 -128 C-50 -104 -44 -88 -34 -78 C-34 -92 -30 -102 -22 -112 C-20 -84 -14 -52 -12 -26Z" fill="#7fd4e6" />
      <path d="M-30 -20 C-52 -40 -66 -58 -70 -78 C-56 -62 -50 -58 -44 -56 C-40 -46 -28 -34 -12 -26Z" fill="#c9f3fa" />
      <path d="M0 -34 C-30 -36 -46 -14 -44 14 C-42 44 -26 76 0 88Z" fill="#3a526e" />
      <path d="M-44 4 C-66 -4 -76 6 -80 20 C-66 26 -54 24 -43 18Z" fill="#31465f" />
      <path d="M-34 6 L-10 16 L-30 20Z" fill="#ffc65c" />
      <path d="M-30 28 L-14 32 L-26 36Z" fill="#ffc65c" />
      <path d="M-8 58 L-22 54 L-26 34 L-15 48Z" fill="#eef4f8" transform="translate(-4 22)" />
      <path d="M0 48 L-12 52 L-8 62 L0 64Z" fill="#1b2838" />
      <path d="M-60 130 L-40 150 M-70 158 L-46 178 M-60 190 L-36 206" stroke="#1b2838" strokeWidth="5" strokeLinecap="round" />
    </>
  );
  return (
    <>
      <g>{half}</g>
      <g transform="scale(-1 1)">{half}</g>
      <path d="M0 116 L20 146 L0 190 L-20 146Z" fill="#7fd4e6" />
      <path d="M0 116 L20 146 L0 146Z" fill="#c9f3fa" />
    </>
  );
}

function Arc({ hit }: { hit: Hit }) {
  if (hit.skill) {
    return (
      <g transform="translate(450 170)">
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 45 + 11})`}>
            <path className="toy-sword-ray" style={{ "--n": i } as CSSProperties} d="M-210 0 Q0 -13 210 0 Q0 13 -210 0Z" fill={i % 2 ? "#ffc65c" : "#fff"} />
          </g>
        ))}
        <circle className="toy-sword-ring" r="120" fill="none" stroke="#ffc65c" strokeWidth="7" />
      </g>
    );
  }
  const { rotate, flip } = ARCS[hit.arc];
  return (
    <g transform={`translate(450 175) rotate(${rotate}) scale(${flip} 1)`}>
      <path className="toy-sword-arc" d="M-230 44 Q0 -98 230 18 Q0 -44 -230 44Z" fill={hit.arc % 2 ? "#ffe2a6" : "#dff8ff"} />
      <path className="toy-sword-arc" d="M-190 26 Q0 -74 200 10 Q0 -50 -190 26Z" fill="#fff" />
    </g>
  );
}

export default function SwordToy() {
  const [fight, setFight] = useState<Fight>(FRESH);
  const [hits, setHits] = useState<Hit[]>([]);
  const [message, setMessage] = useState("The boss is asleep. For now.");
  const [result, setResult] = useState<{ time: string; drop: string } | null>(null);
  const clock = useRef({ started: 0, last: 0, id: 0 });
  const boss = useRef<SVGGElement>(null);
  const shaker = useRef<HTMLDivElement>(null);
  const timers = useTimers();
  const fighting = fight.phase === "fighting";

  const recover = useEffectEvent(() => {
    if (document.hidden || now() - clock.current.last <= RECOVER_AFTER) return;
    if (fight.hp >= BOSS_HP) {
      if (fight.healing || fight.combo) setFight({ ...fight, healing: false, combo: 0 });
      return;
    }
    if (!fight.healing) {
      setMessage("Combo lost. The boss is healing.");
      play("grab");
    }
    setFight({ ...fight, combo: 0, healing: true, hp: healed(fight.hp, TICK) });
  });

  useEffect(() => {
    if (!fighting) return;
    const timer = window.setInterval(recover, TICK);
    return () => clearInterval(timer);
  }, [fighting]);

  function shake(power: number) {
    if (reducedMotion()) return;
    const d = power;
    shaker.current?.animate(
      [
        { transform: "translate(0, 0)" },
        { transform: `translate(${-d}px, ${d * 0.6}px)` },
        { transform: `translate(${d}px, ${-d * 0.5}px)` },
        { transform: `translate(${-d * 0.4}px, 0)` },
        { transform: "translate(0, 0)" },
      ],
      { duration: 160 + power * 14 },
    );
  }

  function attack() {
    const at = now();
    const time = clock.current;
    if (fight.phase === "ready") time.started = at;
    const combo = nextCombo(fight.combo, at - time.last);
    time.last = at;
    const damage = hitDamage(combo);
    const skill = isSkill(combo);
    const id = ++time.id;
    const hit: Hit = { id, damage, skill, arc: combo % ARCS.length, x: 50 + (((id * 37) % 29) - 14), y: 40 + ((id * 23) % 17) };
    setHits((list) => [...list.slice(-6), hit]);
    timers.after(900, () => setHits((list) => list.filter((h) => h.id !== id)));

    const hp = Math.max(0, fight.hp - damage);
    const next: Fight = { hp, combo, best: Math.max(fight.best, combo), phase: hp > 0 ? "fighting" : "dying", healing: false };
    setFight(next);
    shake(skill ? 9 : 3);
    play(skill ? "special" : "hit");
    if (skill || hp === 0) gamePlayed("sword");
    if (skill && boss.current) burstFrom(boss.current, 2);
    if (fight.phase === "ready") setMessage("It woke up. Keep hitting.");
    else if (skill) setMessage(`${combo} hits. Big skill!`);

    if (hp > 0) return;
    const total = seconds(at - time.started);
    setMessage("The boss is falling apart.");
    timers.after(reducedMotion() ? 200 : 1100, () => {
      setFight({ ...next, phase: "won" });
      setResult({ time: total, drop: pick(DROPS, `${total}/${next.best}`) });
      setMessage(`Boss cleared in ${total} seconds.`);
      play("success");
      if (boss.current) burstFrom(boss.current, 3);
      clock.current.last = now();
    });
  }

  function act() {
    if (fight.phase === "dying") return;
    if (fight.phase === "won") {
      // Someone still hammering the button should get to read the result.
      if (now() - clock.current.last < 900) return;
      setFight(FRESH);
      setHits([]);
      setResult(null);
      setMessage("A new one walks in.");
      play("open");
      return;
    }
    attack();
  }

  const share = fight.hp / BOSS_HP;
  const lastHit = hits[hits.length - 1];

  return (
    <div className="toy-sword">
      <div className="toy-arena">
        <div className="toy-sword-shaker" ref={shaker}>
          <svg className="toy-scene" viewBox="0 0 900 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="toy-s-wall" x2="0" y2="1">
                <stop stopColor="#8fb2cc" />
                <stop offset="1" stopColor="#d9e9f3" />
              </linearGradient>
            </defs>
            <rect width="900" height="320" fill="url(#toy-s-wall)" />
            <path d="M330 270 V120 A120 104 0 0 1 570 120 V270Z" fill="#eef6fa" />
            {[40, 190, 640, 790].map((x) => (
              <g key={x}>
                <rect x={x} y="0" width="70" height="270" fill="#a9c6da" />
                <rect x={x} y="0" width="16" height="270" fill="#c4dae8" />
                <rect x={x - 10} y="250" width="90" height="22" fill="#7f9fb8" />
              </g>
            ))}
            <path d="M0 270 H900 V320 H0Z" fill="#6c8ba4" />
            <path d="M180 270 L60 320M330 270 L270 320M450 270V320M570 270 L630 320M720 270 L840 320" stroke="#5a7890" strokeWidth="3" />
            <ellipse cx="450" cy="288" rx="220" ry="18" fill="#3f586d" opacity=".55" />
            <g transform="translate(450 172) scale(.7)">
              <g ref={boss} className="toy-sword-boss" data-phase={fight.phase} data-healing={fight.healing || undefined}>
                <g key={lastHit?.id ?? 0} className={lastHit ? "toy-sword-flinch" : undefined}>
                  <Beast />
                </g>
              </g>
            </g>
            {fight.phase === "dying" &&
              Array.from({ length: 22 }, (_, i) => (
                <path
                  key={i}
                  className="toy-sword-shard"
                  style={{ "--x": `${((i * 71) % 420) - 210}px`, "--y": `${-60 - ((i * 47) % 170)}px`, "--n": i % 7 } as CSSProperties}
                  transform={`translate(${330 + ((i * 53) % 240)} ${90 + ((i * 31) % 160)})`}
                  d="M0 -16 L12 4 L-6 14Z"
                  fill={i % 3 ? "#7fd4e6" : "#fff"}
                />
              ))}
            {hits.map((hit) => (
              <Arc key={hit.id} hit={hit} />
            ))}
          </svg>
          {hits.map((hit) => (
            <span key={hit.id} className="toy-sword-damage" data-skill={hit.skill || undefined} style={{ left: `${hit.x}%`, top: `${hit.y}%` }} aria-hidden="true">
              {hit.damage}
            </span>
          ))}
        </div>
        <div className="toy-sword-hud">
          <p>{BOSS}</p>
          <div className="toy-sword-hp" data-level={hpLevel(fight.hp)} role="meter" aria-label="Boss health" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(share * 100)}>
            <span className="toy-sword-hp-ghost" style={{ transform: `scaleX(${share})` }} />
            <span className="toy-sword-hp-fill" style={{ transform: `scaleX(${share})` }} />
            <span className="toy-sword-hp-ticks" style={{ "--ticks": SEGMENTS } as CSSProperties} />
          </div>
        </div>
        {fight.combo > 1 && (
          <p className="toy-sword-combo" aria-hidden="true">
            <b key={fight.combo}>{fight.combo}</b> hits
          </p>
        )}
        {fight.phase === "won" && result && (
          <div className="toy-sword-win">
            <h4>Floor cleared</h4>
            <dl>
              <div>
                <dt>Time</dt>
                <dd>{result.time} s</dd>
              </div>
              <div>
                <dt>Best combo</dt>
                <dd>{fight.best}</dd>
              </div>
              <div>
                <dt>You found</dt>
                <dd>{result.drop}</dd>
              </div>
            </dl>
          </div>
        )}
      </div>
      <div className="toy-row">
        <PressButton waiting={fight.phase === "dying"} onPress={act}>
          {fight.phase === "won" ? "Again" : "Attack"}
        </PressButton>
        <Status>{message}</Status>
      </div>
    </div>
  );
}
