import localFont from "next/font/local";

// Every file is a small subset, served from this site. Only the default world is preloaded.
const titanDisplay = localFont({ src: "../fonts/titan-display.woff2", variable: "--f-titan-display", weight: "600", display: "swap" });
const titanBody = localFont({
  src: [
    { path: "../fonts/titan-body.woff2", weight: "400" },
    { path: "../fonts/titan-body-bold.woff2", weight: "700" },
  ],
  variable: "--f-titan-body",
  display: "swap",
});
const noteDisplay = localFont({ src: "../fonts/note-display.woff2", variable: "--f-note-display", preload: false, display: "swap" });
const noteBody = localFont({ src: "../fonts/note-body.woff2", variable: "--f-note-body", weight: "400 700", preload: false, display: "swap" });
const noteHand = localFont({ src: "../fonts/note-hand.woff2", variable: "--f-note-hand", preload: false, display: "swap" });
const gateDisplay = localFont({ src: "../fonts/gate-display.woff2", variable: "--f-gate-display", preload: false, display: "swap" });
const gateBody = localFont({ src: "../fonts/gate-body.woff2", variable: "--f-gate-body", weight: "400 700", preload: false, display: "swap" });
const swordDisplay = localFont({ src: "../fonts/sword-display.woff2", variable: "--f-sword-display", weight: "600", preload: false, display: "swap" });
const swordBody = localFont({ src: "../fonts/sword-body.woff2", variable: "--f-sword-body", weight: "400 700", preload: false, display: "swap" });
const ninjaDisplay = localFont({ src: "../fonts/ninja-display.woff2", variable: "--f-ninja-display", preload: false, display: "swap" });
const ninjaBody = localFont({
  src: [
    { path: "../fonts/ninja-body.woff2", weight: "400 500" },
    { path: "../fonts/ninja-body-bold.woff2", weight: "700 900" },
  ],
  variable: "--f-ninja-body",
  preload: false,
  display: "swap",
});
const saiyanDisplay = localFont({ src: "../fonts/saiyan-display.woff2", variable: "--f-saiyan-display", preload: false, display: "swap" });
const saiyanBody = localFont({
  src: [
    { path: "../fonts/saiyan-body.woff2", weight: "400 500" },
    { path: "../fonts/saiyan-body-bold.woff2", weight: "700 900" },
  ],
  variable: "--f-saiyan-body",
  preload: false,
  display: "swap",
});
const pirateDisplay = localFont({ src: "../fonts/pirate-display.woff2", variable: "--f-pirate-display", preload: false, display: "swap" });
const pirateBody = localFont({ src: "../fonts/pirate-body.woff2", variable: "--f-pirate-body", weight: "400 700", preload: false, display: "swap" });

export const fontVariables = [
  titanDisplay, titanBody, noteDisplay, noteBody, noteHand, gateDisplay, gateBody,
  swordDisplay, swordBody, ninjaDisplay, ninjaBody, saiyanDisplay, saiyanBody,
  pirateDisplay, pirateBody,
]
  .map((font) => font.variable)
  .join(" ");
