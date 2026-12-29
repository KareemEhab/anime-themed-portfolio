import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { DEFAULT_THEME, THEMES } from "@/themes/registry";

export default function manifest(): MetadataRoute.Manifest {
  const colour = THEMES[DEFAULT_THEME].bar;
  return {
    name: `${profile.name}, ${profile.role}`,
    short_name: "Kareem",
    description: profile.summary,
    start_url: "/",
    display: "standalone",
    background_color: colour,
    theme_color: colour,
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
