/** How far a layer at depth 1 travels over the whole page, and with the pointer. */
const TRAVEL = -220;
const LEAN = -40;
/** The pointer moves far more often than the art needs to follow it. */
const POINTER_GAP = 70;

type TimelineCtor = new (options: { source: Element; axis: "block" }) => AnimationTimeline;

/**
 * Moves layers with data-depth against the scroll and the pointer. Returns a cleanup function.
 *
 * Where the browser has scroll timelines the drift runs outside the main thread, so it stays in step
 * with the page even when a script is busy. The pointer uses `translate`, which adds to `transform`,
 * and scenes.css eases it with a transition.
 */
export function startParallax(stage: HTMLElement) {
  const off = new AbortController();
  const drifts: Animation[] = [];
  let layers: { element: HTMLElement; depth: number }[] = [];
  let raf = 0, pointerAt = 0, pointerX = 0, timer = 0;

  function lean() {
    timer = 0;
    pointerAt = performance.now();
    for (const { element, depth } of layers) element.style.translate = `${(LEAN * pointerX * depth).toFixed(1)}px 0`;
  }

  function onMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    pointerX = event.clientX / innerWidth - 0.5;
    timer ||= window.setTimeout(lean, Math.max(0, POINTER_GAP - (performance.now() - pointerAt)));
  }

  /** For browsers without scroll timelines: one write per layer and frame, only while scrolling. */
  function followScroll() {
    raf = 0;
    const root = document.documentElement;
    const progress = scrollY / Math.max(1, root.scrollHeight - innerHeight);
    for (const { element, depth } of layers) element.style.transform = `translate3d(0, ${(TRAVEL * depth * progress).toFixed(1)}px, 0)`;
  }

  function attach() {
    layers = [...stage.querySelectorAll<HTMLElement>("[data-depth]")].map((element) => ({
      element,
      depth: Number(element.dataset.depth ?? 0),
    }));
    if (layers.length === 0) return false;
    const Timeline = (window as { ScrollTimeline?: TimelineCtor }).ScrollTimeline;
    if (Timeline && document.scrollingElement) {
      const timeline = new Timeline({ source: document.scrollingElement, axis: "block" });
      for (const { element, depth } of layers) {
        const to = `translate3d(0, ${TRAVEL * depth}px, 0)`;
        drifts.push(element.animate({ transform: ["translate3d(0, 0, 0)", to] }, { timeline, fill: "both" }));
      }
    } else {
      addEventListener("scroll", () => { raf ||= requestAnimationFrame(followScroll); }, { passive: true, signal: off.signal });
      followScroll();
    }
    addEventListener("pointermove", onMove, { passive: true, signal: off.signal });
    return true;
  }

  // Scenes other than the default arrive a moment later, so wait for their layers.
  const watcher = new MutationObserver(() => {
    if (attach()) watcher.disconnect();
  });
  if (!attach()) watcher.observe(stage, { childList: true, subtree: true });
  return () => {
    watcher.disconnect();
    off.abort();
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    for (const drift of drifts) drift.cancel();
    for (const { element } of layers) element.style.translate = element.style.transform = "";
  };
}
