import type { ThemeId } from "@/themes/registry";

/** Every scene but the default one is downloaded when its world is wanted. */
export const SCENE_LOADERS = {
  note: () => import("./NoteScene"),
  gate: () => import("./GateScene"),
  sword: () => import("./SwordScene"),
  ninja: () => import("./NinjaScene"),
  saiyan: () => import("./SaiyanScene"),
  element: () => import("./ElementScene"),
  pirate: () => import("./PirateScene"),
};

/** Fetches a scene early, so it is already there when the transition uncovers the page. */
export function prepareScene(theme: ThemeId) {
  if (theme !== "titan") void SCENE_LOADERS[theme]().catch(() => undefined);
}
