import type { ThemeId } from "@/themes/registry";
import { element } from "./element";
import { gate } from "./gate";
import { ninja } from "./ninja";
import { note } from "./note";
import { pirate } from "./pirate";
import { saiyan } from "./saiyan";
import { sword } from "./sword";
import { titan } from "./titan";
import type { Scene, Stage } from "./types";

export const TRANSITIONS: Record<ThemeId, (stage: Stage) => Scene> = { titan, note, gate, sword, ninja, saiyan, element, pirate };
