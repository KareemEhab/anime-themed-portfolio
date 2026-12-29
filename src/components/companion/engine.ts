import { burst } from "@/lib/bus";
import { play } from "@/lib/sound";
import type { ThemeId } from "@/themes/registry";
import { createPicker, type Lines } from "./lines";
import type { Expression } from "./rig";
import {
  bounce,
  clamp,
  easeInOut,
  easeOut,
  flightBounds,
  follow,
  groundY,
  homeX,
  integrate,
  lerp,
  pushSample,
  record,
  rewindAt,
  sampleVelocity,
  spring,
  type Body,
  type Layout,
  type PathPoint,
  type Sample,
} from "./physics";

type Mode = "home" | "special" | "drag" | "fly" | "return";
type Pose =
  | "idle" | "act" | "wave" | "walk" | "run" | "travel" | "special" | "skill" | "grab" | "fly" | "land"
  | "rewind" | "shatter" | "respawn" | "gone" | "aim" | "blinkout" | "blinkin";
type Face = Expression | "shout";

export interface StageElements {
  root: HTMLButtonElement;
  tilt: HTMLElement;
  flip: HTMLElement;
  bubble: HTMLElement;
  bubbleText: HTMLElement;
  bubbleTail: SVGSVGElement;
  cables: HTMLElement[];
  ghosts: HTMLElement[];
}

export interface EngineOptions {
  theme: ThemeId;
  lines: Lines;
  /** Extra hellos that point at a secret, while there is one left. */
  hints: () => readonly string[];
  /** The character that joins after six games. */
  second: boolean;
  still: boolean;
}

interface Cable {
  x: number;
  grow: number;
  on: boolean;
}

const DRAG_START = 6;
const RUN_SPEED = 440;
const TRAVEL_SPEED = 1500;
const IDLE_ACT_AFTER = 8000;
const SPECIAL_MS: Record<ThemeId, number> = { titan: 1100, note: 1800, gate: 1200, sword: 1150, ninja: 1760, saiyan: 1700, pirate: 1100, element: 1700 };
/** The second characters have abilities of their own. */
const SKILL_MS: Record<ThemeId, number> = { titan: 1300, note: 2400, gate: 1900, sword: 1200, ninja: 1500, saiyan: 1800, pirate: 1400, element: 1700 };
const SHOUTS: Record<ThemeId, Face> = { titan: "shout", note: "happy", gate: "surprised", sword: "shout", ninja: "shout", saiyan: "shout", pirate: "shout", element: "happy" };
/** Worlds where the character floats back down and glides home. */
const GLIDES: ReadonlySet<ThemeId> = new Set(["pirate", "element"]);
/** How long after release each theme starts its way home, if it has not settled before. */
const AIR_MS: Record<ThemeId, number> = { titan: 950, note: 950, gate: 2100, sword: 2100, ninja: 2100, saiyan: 1900, pirate: 1100, element: 1100 };

/**
 * Moves the character. One animation frame loop runs only while something is moving;
 * everything is written straight to the elements, so React does not render per frame.
 */
export class CompanionEngine {
  private body: Body = { x: 0, y: 0, vx: 0, vy: 0, rot: 0, spin: 0 };
  private layout: Layout = { width: 0, height: 0, size: 92, phone: false, dock: null };
  private mode: Mode = "home";
  private modeMs = 0;
  private facing = 1;
  private maxScroll = 1;
  private progress = 0;
  private scrollSpeed = 0;
  private lastScroll = { y: 0, t: 0 };
  private travelling = false;
  private lift = 0;
  private fall = 0;
  private clock = 0;
  private squash = { value: 1, speed: 0 };
  private look = { x: 0.9, y: 0 };
  private pointer: { x: number; y: number } | null = null;
  private pointerId: number | null = null;
  private press = { x: 0, y: 0 };
  private samples: Sample[] = [];
  private path: PathPoint[] = [];
  private tiltSpeed = 0;
  private bounces = 0;
  private lastHit = 0;
  private settledMs = 0;
  private from: PathPoint = { x: 0, y: 0, rot: 0 };
  private step = 0;
  private cables: Cable[] = [{ x: 0, grow: 0, on: false }, { x: 0, grow: 0, on: false }];
  private frame = 0;
  private last = 0;
  private acting: "wave" | "act" | null = null;
  private suppressClick = false;
  private readonly pick = createPicker();
  private actTimer = 0;
  private poseTimer = 0;
  private bubbleTimer = 0;
  private bubbleSize = { width: 0, height: 0 };
  private smokeTimer = 0;
  private flip = false;
  private readonly irises: SVGGElement[];
  private readonly abort = new AbortController();
  private readonly observer: ResizeObserver;

  constructor(private readonly el: StageElements, private readonly options: EngineOptions) {
    this.irises = Array.from(el.root.querySelectorAll<SVGGElement>(".buddy-iris"));
    this.measure();
    this.progress = this.readProgress();
    this.body.x = homeX(this.layout, this.progress);
    this.body.y = groundY(this.layout, this.body.x);
    this.setPose("idle");
    this.setFace("normal");
    this.write();
    el.root.dataset.ready = "";

    const { signal } = this.abort;
    const passive = { signal, passive: true };
    window.addEventListener("scroll", this.onScroll, passive);
    window.addEventListener("resize", this.onResize, passive);
    document.addEventListener("visibilitychange", this.onVisibility, { signal });
    el.root.addEventListener("click", this.onClick, { signal });
    el.root.addEventListener("pointerenter", this.onEnter, { signal });
    el.root.addEventListener("pointerleave", this.onLeave, { signal });
    el.root.addEventListener("focus", this.onFocus, { signal });
    if (!options.still) {
      window.addEventListener("pointermove", this.onPointer, passive);
      el.root.addEventListener("pointerdown", this.onDown, { signal });
      el.root.addEventListener("pointermove", this.onDrag, { signal });
      el.root.addEventListener("pointerup", this.onUp, { signal });
      el.root.addEventListener("pointercancel", this.onCancel, { signal });
      el.root.addEventListener("lostpointercapture", this.onCancel, { signal });
    }
    // The page can grow after load, which changes how far a scroll position is.
    this.observer = new ResizeObserver(this.onResize);
    this.observer.observe(document.body);
    this.armIdle();
  }

  destroy() {
    this.abort.abort();
    this.observer.disconnect();
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    for (const timer of [this.actTimer, this.poseTimer, this.bubbleTimer, this.smokeTimer]) clearTimeout(timer);
  }

  /* ---------- Measuring ---------- */

  private measure() {
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const size = this.el.root.offsetWidth || 92;
    const phone = width < 640;
    const box = document.querySelector(".dock")?.getBoundingClientRect();
    const dock =
      box && box.width > 0 && box.top > height / 2
        ? { left: box.left, right: box.right, top: box.top }
        : { left: width / 2 - 160, right: width / 2 + 160, top: height - 80 };
    this.layout = { width, height, size, phone, dock };
    this.maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
  }

  private readProgress() {
    return clamp(window.scrollY / this.maxScroll, 0, 1);
  }

  /* ---------- Events ---------- */

  private readonly onScroll = () => {
    const now = performance.now();
    const y = window.scrollY;
    const gap = now - this.lastScroll.t;
    // Pixels per ms. A long gap means a new gesture, so its first step says nothing about speed.
    this.scrollSpeed = gap > 0 && gap < 200 ? Math.abs(y - this.lastScroll.y) / gap : 0;
    this.lastScroll = { y, t: now };
    if (gap > 600) this.measure();
    this.progress = this.readProgress();
    if (this.options.still) this.snapHome();
    else this.wake();
  };

  private readonly onResize = () => {
    this.measure();
    this.progress = this.readProgress();
    const { body, layout } = this;
    body.x = clamp(body.x, layout.size / 2, layout.width - layout.size / 2);
    body.y = clamp(body.y, layout.size / 2, layout.height - layout.size / 2);
    if (this.options.still) this.snapHome();
    else this.wake();
  };

  private readonly onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      if (this.mode === "drag") this.release(false);
    } else {
      this.wake();
    }
  };

  private readonly onPointer = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    this.pointer = { x: event.clientX, y: event.clientY };
    if (this.mode === "home") this.wake();
  };

  private readonly onEnter = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    this.greet();
  };

  private readonly onLeave = () => {
    if (this.acting === "wave") this.stopActing();
  };

  private readonly onFocus = () => {
    if (this.el.root.matches(":focus-visible")) this.greet();
  };

  private greet() {
    if (this.mode !== "home") return;
    this.sayHello();
    if (this.options.still) return;
    this.act("wave", 1500);
  }

  private sayHello() {
    this.say(this.pick([...this.options.lines.hello, ...this.options.hints()]));
  }

  /** Said by a character that has just taken over from the other one. */
  introduce() {
    this.say(this.pick(this.options.lines.hello));
    if (this.options.still) return;
    burst({ x: this.body.x, y: this.body.y, power: 1.8 });
    this.act("wave", 1500);
  }

  /** Reacts when Kareem's photo transforms. */
  cheer() {
    if (this.mode !== "home") return;
    this.say(this.pick(this.options.lines.cheer));
    if (!this.options.still) this.act("wave", 1500);
  }

  private readonly onDown = (event: PointerEvent) => {
    if (event.button !== 0 || this.pointerId !== null) return;
    this.pointerId = event.pointerId;
    this.suppressClick = false;
    this.press = { x: event.clientX, y: event.clientY };
    this.samples = [{ x: event.clientX, y: event.clientY, t: event.timeStamp }];
    this.el.root.setPointerCapture(event.pointerId);
  };

  private readonly onDrag = (event: PointerEvent) => {
    if (event.pointerId !== this.pointerId) return;
    this.pointer = { x: event.clientX, y: event.clientY };
    pushSample(this.samples, { x: event.clientX, y: event.clientY, t: event.timeStamp });
    if (this.mode !== "drag" && Math.hypot(event.clientX - this.press.x, event.clientY - this.press.y) > DRAG_START) {
      this.startDrag();
    }
  };

  private readonly onUp = (event: PointerEvent) => {
    if (event.pointerId !== this.pointerId) return;
    this.pointerId = null;
    if (this.mode === "drag") {
      this.suppressClick = true;
      const { vx, vy } = sampleVelocity(this.samples, event.timeStamp);
      this.body.vx = vx;
      this.body.vy = vy;
      this.release(true);
    }
  };

  private readonly onCancel = (event: PointerEvent) => {
    if (event.pointerId !== this.pointerId) return;
    this.pointerId = null;
    if (this.mode === "drag") this.release(false);
  };

  private readonly onClick = (event: MouseEvent) => {
    // Enter, Space and screen readers send a click without a pointer, which is always welcome.
    if (this.suppressClick && event.detail > 0) {
      this.suppressClick = false;
      return;
    }
    if (this.mode !== "home") return;
    this.say(this.pick(this.options.lines.special));
    play("special");
    if (this.options.still) return;
    burst({ x: this.body.x, y: this.body.y, power: 1.6 });
    this.stopActing();
    // Copies stay on screen near the edges.
    const { size, width } = this.layout;
    const reach = 80;
    const roomLeft = this.body.x - size * 0.5 > reach;
    const roomRight = this.body.x + size * 0.5 + reach < width;
    this.el.root.style.setProperty("--buddy-c1", `${roomLeft ? -reach : reach * 2}px`);
    this.el.root.style.setProperty("--buddy-c2", `${roomRight ? reach : -reach * 2}px`);
    this.placeGhosts(null);
    this.setMode("special");
    // Abilities that reach far point at the middle of the page.
    if (this.options.second || this.options.theme === "pirate") this.facing = this.body.x > width / 2 ? -1 : 1;
    this.setPose(this.options.second ? "skill" : "special");
    this.setFace(this.options.second && this.options.theme === "gate" ? "happy" : SHOUTS[this.options.theme]);
    this.wake();
  };

  /* ---------- Changing state ---------- */

  private setMode(mode: Mode) {
    this.mode = mode;
    this.modeMs = 0;
    this.step = 0;
    if (mode !== "home") clearTimeout(this.actTimer);
  }

  private setPose(pose: Pose) {
    if (this.el.root.dataset.pose !== pose) this.el.root.dataset.pose = pose;
  }

  private setFace(face: Face) {
    if (this.el.root.dataset.face !== face) this.el.root.dataset.face = face;
  }

  private act(kind: "wave" | "act", ms: number) {
    clearTimeout(this.poseTimer);
    this.acting = kind;
    this.poseTimer = window.setTimeout(() => this.stopActing(), ms);
    this.wake();
  }

  private stopActing() {
    clearTimeout(this.poseTimer);
    this.acting = null;
    if (this.mode === "home") {
      this.setFace("normal");
      this.wake();
    }
  }

  private armIdle() {
    clearTimeout(this.actTimer);
    if (this.options.still) return;
    this.actTimer = window.setTimeout(() => {
      if (this.mode === "home" && !document.hidden && !this.acting) this.act("act", 1700);
      else this.armIdle();
    }, IDLE_ACT_AFTER);
  }

  private startDrag() {
    this.stopActing();
    this.setMode("drag");
    this.travelling = false;
    this.lift = 0;
    this.fall = 0;
    this.path = [];
    this.tiltSpeed = 0;
    this.dropCables();
    record(this.path, { x: this.body.x, y: this.body.y, rot: 0 });
    this.setPose("grab");
    this.setFace("surprised");
    this.say(this.pick(this.options.lines.grab));
    play("grab");
    this.wake();
  }

  private release(thrown: boolean) {
    if (!thrown) {
      this.body.vx = 0;
      this.body.vy = 0;
    }
    this.body.spin = this.body.vx * 0.55;
    this.bounces = 0;
    this.settledMs = 0;
    this.lastHit = 0;
    this.el.root.style.setProperty("--buddy-hp", "1");
    this.setMode("fly");
    this.setPose("fly");
    if (Math.hypot(this.body.vx, this.body.vy) > 250) {
      this.say(this.pick(this.options.lines.thrown));
      play("throw");
    }
    this.wake();
  }

  private snapHome() {
    this.setMode("home");
    this.body.x = homeX(this.layout, this.progress);
    this.body.y = groundY(this.layout, this.body.x);
    this.body.vx = 0;
    this.body.rot = 0;
    this.lift = 0;
    this.write();
  }

  /** Hands control back to the walking code without a jump in height. */
  private arrive(face: Face = "happy") {
    this.setMode("home");
    this.body.vx = 0;
    this.body.vy = 0;
    this.body.spin = 0;
    this.body.rot = 0;
    this.lift = Math.max(0, groundY(this.layout, this.body.x) - this.body.y);
    this.fall = 0;
    this.setFace(face);
    delete this.el.root.dataset.decoy;
    if (face === "happy") {
      clearTimeout(this.poseTimer);
      this.poseTimer = window.setTimeout(() => {
        if (this.mode === "home") this.setFace("normal");
      }, 900);
    }
    this.armIdle();
  }

  private smoke() {
    this.flip = !this.flip;
    this.el.root.dataset.smoke = this.flip ? "a" : "b";
    clearTimeout(this.smokeTimer);
    this.smokeTimer = window.setTimeout(() => delete this.el.root.dataset.smoke, 600);
  }

  /* ---------- The loop ---------- */

  private wake() {
    if (this.frame || document.hidden || this.options.still) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number) => {
    const dt = clamp((now - this.last) / 1000, 0.001, 0.034);
    this.last = now;
    this.clock += dt;
    this.modeMs += dt * 1000;
    let busy = true;
    if (this.mode === "home") busy = this.stepHome(dt);
    else if (this.mode === "special") this.stepSpecial();
    else if (this.mode === "drag") this.stepDrag(dt);
    else if (this.mode === "fly") this.stepFly(dt);
    else this.stepReturn(dt);

    const squash = spring(this.squash.value, this.squash.speed, 1, dt, 520, 13);
    this.squash = Math.abs(squash.value - 1) < 0.004 && Math.abs(squash.speed) < 0.05 ? { value: 1, speed: 0 } : squash;
    if (this.squash.value !== 1) busy = true;
    if (this.stepLook(dt)) busy = true;
    if (this.stepCables(dt)) busy = true;
    this.write();
    this.frame = busy || this.mode !== "home" ? requestAnimationFrame(this.tick) : 0;
  };

  private stepHome(dt: number): boolean {
    const { body, layout } = this;
    const target = homeX(layout, this.progress);
    const gap = target - body.x;
    const distance = Math.abs(gap);
    if (performance.now() - this.lastScroll.t > 160) this.scrollSpeed = 0;
    if (!this.travelling && (distance > Math.max(200, layout.width * 0.2) || (this.scrollSpeed > 2.6 && distance > 70))) {
      this.travelling = true;
      this.aimCables(Math.sign(gap));
    } else if (this.travelling && distance < 26) {
      this.travelling = false;
    }

    const top = this.travelling ? TRAVEL_SPEED : RUN_SPEED;
    const wanted = clamp(gap * (this.travelling ? 5 : 7), -top, top);
    body.vx = follow(body.vx, wanted, 12, dt);
    body.x += body.vx * dt;
    if (distance < 0.6 && Math.abs(body.vx) < 8) {
      body.x = target;
      body.vx = 0;
    }
    const speed = Math.abs(body.vx);
    if (speed > 14) this.facing = Math.sign(body.vx);

    this.stepLift(dt);
    body.y = groundY(layout, body.x) - this.lift;
    const lean = this.travelling && this.options.theme === "titan" ? clamp(this.swing() * -10, -14, 14) : 0;
    body.rot = follow(body.rot, lean, 9, dt);
    if (Math.abs(body.rot) < 0.1 && lean === 0) body.rot = 0;

    const airborne = this.travelling || this.lift > 5;
    const pose: Pose = airborne ? "travel" : speed > 130 ? "run" : speed > 12 ? "walk" : this.acting ?? "idle";
    if (pose !== "idle" && pose !== "wave" && pose !== "act") {
      this.acting = null;
      this.armIdle();
    }
    if (pose === "idle" && this.el.root.dataset.pose !== "idle") this.armIdle();
    this.setPose(pose);
    if (pose === "wave") this.setFace("happy");
    else if (pose !== "idle" && pose !== "act") this.setFace("normal");
    return body.vx !== 0 || body.x !== target || this.lift > 0 || body.rot !== 0;
  }

  /** -1 to 1 through one swing between two anchors. */
  private swing() {
    const anchor = this.cables[0];
    return clamp(((anchor.x - this.body.x) * this.facing - 60) / 140, -1, 1);
  }

  private stepLift(dt: number) {
    let target = 0;
    if (this.travelling) {
      const { theme } = this.options;
      if (theme === "titan") target = 70 + 62 * this.swing() ** 2;
      else if (theme === "note") target = 72 + Math.sin(this.clock * 9) * 10;
      else if (theme === "saiyan") target = 34 + Math.sin(this.clock * 7) * 5;
      else if (GLIDES.has(theme)) target = 22 + Math.sin(this.clock * 5) * 7;
      else if (theme === "sword") target = 3;
    }
    if (target > 0) {
      this.lift = follow(this.lift, target, 9, dt);
      this.fall = 0;
    } else if (this.lift > 0) {
      const gentle = this.options.theme === "note" || this.options.theme === "saiyan" || GLIDES.has(this.options.theme);
      this.fall = Math.min(this.fall + (gentle ? 700 : 2200) * dt, gentle ? 260 : 1400);
      this.lift -= this.fall * dt;
      if (this.lift <= 0) {
        this.lift = 0;
        if (this.fall > 160) this.squash = { value: 1 - Math.min(0.24, this.fall / 2600), speed: 0 };
        this.fall = 0;
      }
    }
  }

  private stepSpecial() {
    if (this.modeMs < (this.options.second ? SKILL_MS : SPECIAL_MS)[this.options.theme]) return;
    this.setMode("home");
    this.setPose("idle");
    this.setFace("normal");
    this.armIdle();
    if (this.options.theme === "titan") this.squash = { value: 0.88, speed: 0 };
  }

  private stepDrag(dt: number) {
    const { body, layout } = this;
    const hand = this.pointer ?? this.press;
    const before = body.x;
    // Held by the scruff: the body hangs under the pointer and swings behind it.
    const hang = layout.size * 0.3;
    const angle = (body.rot * Math.PI) / 180;
    body.x = follow(body.x, hand.x - Math.sin(angle) * hang, 34, dt);
    body.y = follow(body.y, hand.y + Math.cos(angle) * hang, 34, dt);
    body.x = clamp(body.x, 0, layout.width);
    body.y = clamp(body.y, 0, layout.height);
    const speed = (body.x - before) / dt;
    const swung = spring(body.rot, this.tiltSpeed, clamp(speed * 0.045, -58, 58), dt, 150, 5);
    body.rot = swung.value;
    this.tiltSpeed = swung.speed;
    if (Math.abs(speed) > 160) this.facing = -Math.sign(speed);
    record(this.path, { x: body.x, y: body.y, rot: body.rot });
  }

  private stepFly(dt: number) {
    const { theme } = this.options;
    const hit = bounce(integrate(this.body, dt), flightBounds(this.layout));
    this.body = hit.body;
    record(this.path, { x: this.body.x, y: this.body.y, rot: this.body.rot });
    if (Math.abs(this.body.vx) > 60) this.facing = Math.sign(this.body.vx);

    if (hit.impact > 260) {
      this.bounces += 1;
      this.squash = { value: hit.side === "wall" ? 1 + Math.min(0.3, hit.impact / 5200) : 1 - Math.min(0.42, hit.impact / 3600), speed: 0 };
      this.setFace("dizzy");
      this.el.root.style.setProperty("--buddy-hp", String(Math.max(0.06, 1 - this.bounces * 0.32)));
      if (hit.impact > 520 && this.modeMs - this.lastHit > 90) {
        this.lastHit = this.modeMs;
        play("hit");
        const { x, y } = this.body;
        const half = this.layout.size / 2;
        burst({
          x: hit.side === "wall" ? (x < this.layout.width / 2 ? 0 : this.layout.width) : x,
          y: hit.side === "floor" ? y + half : hit.side === "ceiling" ? y - half : y,
          power: clamp(hit.impact / 1300, 0.6, 2),
        });
      }
      if (theme === "ninja" && this.el.root.dataset.decoy === undefined) {
        this.el.root.dataset.decoy = "";
        this.smoke();
      }
    }

    const resting = this.body.y >= flightBounds(this.layout).bottom - 1 && Math.hypot(this.body.vx, this.body.vy) < 150;
    if (resting) {
      this.settledMs += dt * 1000;
      // Stand up again instead of lying on one side.
      this.body.spin = 0;
      this.body.rot = follow(this.body.rot, Math.round(this.body.rot / 360) * 360, 12, dt);
      this.setPose("land");
    }
    const saved = this.modeMs > AIR_MS[theme] && (theme === "titan" || theme === "note" || GLIDES.has(theme));
    if (this.settledMs > 420 || this.modeMs > AIR_MS[theme] + 900 || saved) this.startReturn();
  }

  /* ---------- Ways home ---------- */

  private startReturn() {
    const { theme } = this.options;
    this.setMode("return");
    this.body.rot = ((((this.body.rot + 180) % 360) + 360) % 360) - 180;
    this.from = { x: this.body.x, y: this.body.y, rot: this.body.rot };
    this.body.vx = 0;
    this.body.vy = 0;
    this.body.spin = 0;
    if (theme === "titan" || theme === "note" || GLIDES.has(theme)) {
      const home = homeX(this.layout, this.progress);
      if (Math.abs(home - this.from.x) > 20) this.facing = Math.sign(home - this.from.x);
      this.setPose("travel");
      this.setFace("shout");
      if (theme === "note") this.setFace("normal");
      play("whoosh");
      if (theme === "titan") {
        const middle = (home + this.from.x) / 2;
        this.cables = [
          { x: middle - 26, grow: 0, on: true },
          { x: middle + 34, grow: 0, on: true },
        ];
      }
    } else if (theme === "gate") {
      // Straighten the recorded turns so the end of the path matches what is on screen.
      const end = this.path[this.path.length - 1];
      if (end) this.path = this.path.map((point) => ({ ...point, rot: point.rot - end.rot + this.from.rot }));
      this.setPose("rewind");
      this.setFace("surprised");
      play("whoosh");
    } else if (theme === "sword") {
      this.el.root.style.setProperty("--buddy-hp", "0");
      this.setPose("land");
      this.setFace("dizzy");
    } else if (theme === "ninja") {
      this.smoke();
    } else {
      this.setPose("aim");
      this.setFace("normal");
      this.body.rot = 0;
    }
  }

  private stepReturn(dt: number) {
    const { theme } = this.options;
    const homeAt = homeX(this.layout, this.progress);
    const floor = groundY(this.layout, homeAt);
    const { body, from, modeMs } = this;

    if (theme === "titan") {
      const t = clamp((modeMs - 130) / 950, 0, 1);
      const u = easeInOut(t);
      body.x = lerp(from.x, homeAt, u);
      body.y = lerp(from.y, floor, u) - Math.sin(Math.PI * t) * this.layout.height * 0.24;
      body.y = Math.max(body.y, this.layout.size * 0.6);
      body.rot = lerp(from.rot, 0, easeOut(Math.min(1, t * 2.4))) + Math.sin(Math.PI * 2 * t) * 16 * this.facing;
      if (t > 0.72) for (const cable of this.cables) cable.on = false;
      if (t === 1) {
        this.squash = { value: 0.78, speed: 0 };
        this.arrive();
      }
    } else if (theme === "note" || GLIDES.has(theme)) {
      const length = clamp(Math.hypot(homeAt - from.x, floor - from.y) * 1.7, 900, 1900);
      const t = clamp(modeMs / length, 0, 1);
      const u = easeInOut(t);
      body.x = lerp(from.x, homeAt, u);
      body.y = Math.max(this.layout.size * 0.6, lerp(from.y, floor, u) - Math.sin(Math.PI * t) * 120 + Math.sin(this.clock * 9) * 6 * (1 - t));
      body.rot = lerp(from.rot, 0, easeOut(Math.min(1, t * 2)));
      if (t === 1) this.arrive();
    } else if (theme === "gate") {
      const length = clamp(this.path.length * 7, 650, 1500);
      const t = clamp(modeMs / length, 0, 1);
      const back = easeInOut(t);
      const now = rewindAt(this.path, back);
      body.x = now.x;
      body.y = now.y;
      body.rot = now.rot;
      this.placeGhosts(back);
      if (t === 1) this.arrive();
    } else if (theme === "sword") {
      body.rot = follow(body.rot, 0, 12, dt);
      if (this.step === 0 && modeMs > 320) {
        this.step = 1;
        this.setPose("shatter");
        play("hit");
      } else if (this.step === 1 && modeMs > 1080) {
        this.step = 2;
        body.x = homeAt;
        body.y = floor;
        body.rot = 0;
        this.facing = 1;
        this.setFace("normal");
        this.setPose("respawn");
      } else if (this.step === 2 && modeMs > 1780) {
        this.arrive();
      }
    } else if (theme === "ninja") {
      if (this.step === 0 && modeMs > 160) {
        this.step = 1;
        this.setPose("gone");
      } else if (this.step === 1 && modeMs > 560) {
        this.step = 2;
        delete this.el.root.dataset.decoy;
        body.x = homeAt;
        body.y = Math.max(this.layout.size, floor - 150);
        body.rot = 0;
        this.smoke();
        this.arrive();
      }
    } else if (this.step === 0 && modeMs > 480) {
      this.step = 1;
      this.setPose("blinkout");
      play("whoosh");
    } else if (this.step === 1 && modeMs > 700) {
      this.step = 2;
      body.x = homeAt;
      body.y = floor;
      this.facing = 1;
      this.setPose("blinkin");
    } else if (this.step === 2 && modeMs > 940) {
      this.arrive();
    }
  }

  /** Copies trail behind along the recorded path, or sit on the character when idle. */
  private placeGhosts(back: number | null) {
    this.el.ghosts.forEach((ghost, i) => {
      if (back === null) {
        // The stylesheet places the ninja copies; the others start on the character.
        ghost.style.transform = this.options.theme === "ninja" ? "" : `scaleX(${this.facing})`;
        return;
      }
      const point = rewindAt(this.path, Math.max(0, back - (i + 1) * 0.055));
      ghost.style.transform = `translate3d(${(point.x - this.body.x).toFixed(1)}px,${(point.y - this.body.y).toFixed(1)}px,0) rotate(${point.rot.toFixed(1)}deg) scaleX(${this.facing})`;
    });
  }

  /* ---------- Cables ---------- */

  private aimCables(direction: number) {
    if (this.options.theme !== "titan" || !direction) return;
    this.cables = [
      { x: this.body.x + direction * 200, grow: 0, on: true },
      { x: this.body.x + direction * 245, grow: 0, on: true },
    ];
  }

  private dropCables() {
    for (const cable of this.cables) cable.on = false;
  }

  private stepCables(dt: number): boolean {
    if (this.options.theme !== "titan") return false;
    if (this.mode === "home") {
      if (!this.travelling) this.dropCables();
      else if ((this.cables[0].x - this.body.x) * this.facing < -70) this.aimCables(this.facing);
    }
    let moving = false;
    for (const cable of this.cables) {
      const target = cable.on ? 1 : 0;
      if (cable.grow === target) continue;
      cable.grow = clamp(cable.grow + (cable.on ? 9 : -7) * dt, 0, 1);
      moving = true;
    }
    return moving;
  }

  private writeCables() {
    if (this.options.theme !== "titan") return;
    this.el.cables.forEach((element, i) => {
      const cable = this.cables[i];
      const shown = cable.grow > 0.01;
      element.style.opacity = shown ? "1" : "0";
      if (!shown) return;
      const { size } = this.layout;
      const x = this.body.x + (i ? 1 : -1) * size * 0.16;
      const y = this.body.y + size * 0.24;
      const dx = (cable.x - x) * cable.grow;
      const dy = -y * cable.grow;
      const angle = Math.atan2(-dx, dy);
      element.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${angle.toFixed(4)}rad) scaleY(${(Math.hypot(dx, dy) / 100).toFixed(4)})`;
    });
  }

  /* ---------- Eyes, bubble and output ---------- */

  private stepLook(dt: number): boolean {
    let x = 0.9;
    let y = 0;
    const calm = this.mode === "home" && Math.abs(this.body.vx) < 12;
    if (calm && this.pointer) {
      const dx = this.pointer.x - this.body.x;
      const dy = this.pointer.y - (this.body.y - this.layout.size * 0.13);
      const far = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, far / 90);
      x = (dx / far) * reach * 1.5 * this.facing;
      y = (dy / far) * reach * 1.5;
    }
    if (Math.abs(this.look.x - x) + Math.abs(this.look.y - y) < 0.03) return false;
    this.look.x = follow(this.look.x, x, 14, dt);
    this.look.y = follow(this.look.y, y, 14, dt);
    const transform = `translate(${this.look.x.toFixed(2)}px,${this.look.y.toFixed(2)}px)`;
    for (const iris of this.irises) iris.style.transform = transform;
    return true;
  }

  private say(text: string) {
    const { bubble, bubbleText } = this.el;
    bubbleText.textContent = text;
    this.bubbleSize = { width: bubble.offsetWidth, height: bubble.offsetHeight };
    bubble.dataset.show = bubble.dataset.show === "a" ? "b" : "a";
    clearTimeout(this.bubbleTimer);
    this.bubbleTimer = window.setTimeout(() => delete bubble.dataset.show, 2300);
    this.writeBubble();
  }

  private writeBubble() {
    const { bubble, bubbleTail } = this.el;
    if (bubble.dataset.show === undefined) return;
    const { width, height } = this.bubbleSize;
    const { size } = this.layout;
    const x = clamp(this.body.x - width / 2, 12, this.layout.width - width - 12);
    // The swordsman's health bar sits between the head and the bubble.
    const bar = this.options.theme === "sword" && (this.mode === "fly" || this.mode === "return") ? size * 0.2 : 0;
    const y = Math.max(8, this.body.y - size * 0.72 - bar - height);
    bubble.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
    bubbleTail.style.transform = `translate3d(${clamp(this.body.x - x, 18, width - 18).toFixed(1)}px,0,0)`;
  }

  private write() {
    const { root, tilt, flip } = this.el;
    const { size } = this.layout;
    const { x, y, rot } = this.body;
    root.style.transform = `translate3d(${(x - size / 2).toFixed(2)}px,${(y - size / 2).toFixed(2)}px,0)`;
    const sy = this.squash.value;
    const sx = 1 + (1 - sy) * 0.8;
    // Squash toward the feet, so the character does not leave the floor.
    const drop = sy < 1 ? ((1 - sy) * size) / 2 : 0;
    tilt.style.transform = rot === 0 && sy === 1 ? "none" : `translateY(${drop.toFixed(2)}px) scale(${sx.toFixed(3)},${sy.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    flip.style.transform = this.facing < 0 ? "scaleX(-1)" : "none";
    this.writeCables();
    this.writeBubble();
  }
}
