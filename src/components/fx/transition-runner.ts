import { prepareScene } from "@/components/scenes/load";
import { reducedMotion } from "@/lib/motion";
import { play } from "@/lib/sound";
import { commitTheme, type ThemeRequest } from "@/lib/theme-store";
import { THEMES } from "@/themes/registry";
import { hump, type Ctx } from "./kit";
import { createSequencer } from "./sequencer";
import type { Scene } from "./transitions/types";

type Library = typeof import("./transitions");

const LOAD_LIMIT = 1500;
/** If frames stop coming (hidden tab, stuck driver), finish anyway after this long. */
const WATCHDOG = 5000;
const FADE = 200;

function handFont() {
  const name = getComputedStyle(document.body).getPropertyValue("--f-note-hand").trim();
  return name ? `${name}, cursive` : "cursive";
}

function fadeScene(colour: string): Scene {
  return {
    duration: FADE,
    cover: colour,
    draw(ctx, t) {
      ctx.globalAlpha = hump(t);
      ctx.fillStyle = colour;
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    },
  };
}

/** Plays theme transitions on one full-screen canvas. The canvas is hidden when idle. */
export function createTransitionRunner(canvas: HTMLCanvasElement) {
  let library: Library | null = null;
  let loading: Promise<Library | null> | null = null;
  let waiting: ThemeRequest | null = null;
  let scene: { request: ThemeRequest; view: Scene } | null = null;
  let ctx: Ctx | null = null;
  let width = 0, height = 0, scale = 1;
  let raf = 0, last = 0, watchdog = 0, runs = 0;
  let disposed = false;

  const sequencer = createSequencer<ThemeRequest>({
    duration: (request) => viewOf(request).duration,
    commit(request) {
      commitTheme(request.to);
      // Now in the new world's voice.
      play("whoosh");
    },
    end: hide,
    same: (a, b) => a.to === b.to,
  });

  function load() {
    loading ??= import("./transitions").then(
      (module) => (library = module),
      () => {
        loading = null;
        return null;
      },
    );
    return loading;
  }

  /** Fetches the drawings and the handwriting font ahead of the first click. */
  function prepare() {
    if (reducedMotion()) return;
    void load();
    document.fonts?.load(`80px ${handFont()}`, THEMES.note.series).catch(() => undefined);
  }

  function viewOf(request: ThemeRequest): Scene {
    if (scene?.request === request) return scene.view;
    const theme = THEMES[request.to];
    const view =
      library && !reducedMotion()
        ? library.TRANSITIONS[request.to]({
            w: width,
            h: height,
            x: Math.min(width, Math.max(0, request.origin.x)),
            y: Math.min(height, Math.max(0, request.origin.y)),
            seed: 1009 * runs + 7,
            scale,
            title: theme.series,
            hand: handFont(),
          })
        : fadeScene(theme.bar);
    scene = { request, view };
    return view;
  }

  function resize() {
    width = canvas.clientWidth || innerWidth;
    height = canvas.clientHeight || innerHeight;
    // At most the pixels of a 1440p screen, so big displays stay smooth.
    scale = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(3_700_000 / (width * height)));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    scene = null;
  }

  function show() {
    canvas.style.display = "block";
    canvas.style.pointerEvents = "auto";
    ctx = canvas.getContext("2d");
    resize();
    addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onHidden);
    clearTimeout(watchdog);
    watchdog = window.setTimeout(sequencer.flush, WATCHDOG);
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function hide() {
    cancelAnimationFrame(raf);
    clearTimeout(watchdog);
    removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onHidden);
    canvas.style.display = "none";
    canvas.style.pointerEvents = "none";
    // Gives the memory back between runs.
    canvas.width = canvas.height = 1;
    scene = null;
  }

  function onHidden() {
    if (document.hidden) sequencer.flush();
  }

  function tick(now: number) {
    raf = requestAnimationFrame(tick);
    const elapsed = now - last;
    last = now;
    sequencer.frame(elapsed, (request, progress, covering) => {
      if (!ctx) throw new Error("No canvas");
      const view = viewOf(request);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(scale, scale);
      try {
        view.draw(ctx, progress);
      } finally {
        ctx.restore();
      }
      if (covering) {
        // Paints behind the picture, so not a single pixel of the old theme shows through.
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "destination-over";
        ctx.fillStyle = view.cover;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }
    });
  }

  function begin(request: ThemeRequest) {
    if (document.hidden) {
      commitTheme(request.to);
      return;
    }
    runs++;
    const idle = !sequencer.running;
    sequencer.request(request);
    if (idle) {
      try {
        show();
      } catch {
        sequencer.flush();
      }
    }
  }

  async function request(next: ThemeRequest) {
    prepareScene(next.to);
    if (!sequencer.running && !waiting && next.from === next.to) return;
    if (!sequencer.running && !waiting) play("whoosh");
    if (library || reducedMotion()) {
      begin(next);
      return;
    }
    const alreadyWaiting = waiting !== null;
    waiting = next;
    if (alreadyWaiting) return;
    await Promise.race([load(), new Promise((resolve) => setTimeout(resolve, LOAD_LIMIT))]);
    const target: ThemeRequest | null = waiting;
    waiting = null;
    if (!target || disposed) return;
    if (library) begin(target);
    else commitTheme(target.to);
  }

  return {
    prepare,
    request: (next: ThemeRequest) => void request(next),
    dispose() {
      if (waiting) commitTheme(waiting.to);
      disposed = true;
      waiting = null;
      sequencer.flush();
      hide();
    },
  };
}
