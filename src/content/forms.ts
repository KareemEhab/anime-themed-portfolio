import type { StaticImageData } from "next/image";
import titan from "@/assets/forms/titan.webp";
import note from "@/assets/forms/note.webp";
import gate from "@/assets/forms/gate.webp";
import sword from "@/assets/forms/sword.webp";
import ninja from "@/assets/forms/ninja.webp";
import saiyan from "@/assets/forms/saiyan.webp";
import element from "@/assets/forms/element.webp";
import pirate from "@/assets/forms/pirate.webp";
import type { ThemeId } from "@/themes/registry";

/** What Kareem's photo turns into in each world. They all line up with src/assets/kareem.webp. */
export const forms: Record<ThemeId, StaticImageData> = { titan, note, gate, sword, ninja, saiyan, element, pirate };
