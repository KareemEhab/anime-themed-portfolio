import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Moves layers with data-depth against the scroll and the pointer. Returns a cleanup function. */
export function startParallax(stage: HTMLElement) {
  let clean: (() => void) | undefined;

  const attach = () => {
    const layers = [...stage.querySelectorAll<HTMLElement>("[data-depth]")];
    if (layers.length === 0) return false;
    const depth = (layer: HTMLElement) => Number(layer.dataset.depth ?? 0);
    const scroll = gsap.to(layers, {
      y: (_, layer: HTMLElement) => -220 * depth(layer),
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.6 },
    });
    const movers = layers.map((layer) => ({
      depth: depth(layer),
      to: gsap.quickTo(layer, "x", { duration: 0.9, ease: "power3" }),
    }));
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const offset = event.clientX / innerWidth - 0.5;
      movers.forEach((mover) => mover.to(-40 * offset * mover.depth));
    };
    addEventListener("pointermove", onMove, { passive: true });
    clean = () => {
      removeEventListener("pointermove", onMove);
      scroll.scrollTrigger?.kill();
      scroll.kill();
      gsap.killTweensOf(layers);
      gsap.set(layers, { clearProps: "transform" });
    };
    return true;
  };

  // Scenes other than the default arrive a moment later, so wait for their layers.
  const watcher = new MutationObserver(() => {
    if (attach()) watcher.disconnect();
  });
  if (!attach()) watcher.observe(stage, { childList: true, subtree: true });
  return () => {
    watcher.disconnect();
    clean?.();
  };
}
