/** The worlds anyone can visit. */
export const OPEN_THEMES = ["titan", "note", "gate", "sword", "ninja", "saiyan", "element"] as const;
/** How many forms, or games, bring the reward. Any six of the open worlds will do. */
export const GOAL = 6;
/** Opens once six of Kareem's forms have been found. */
export const SECRET_THEME = "pirate" as const;
export const THEME_IDS = [...OPEN_THEMES, SECRET_THEME] as const;
export type ThemeId = (typeof THEME_IDS)[number];
export const DEFAULT_THEME: ThemeId = "titan";

export type SectionKey = "about" | "experience" | "projects" | "skills" | "play" | "contact";

export interface Theme {
  id: ThemeId;
  series: string;
  /** Short name used on small screens. */
  short: string;
  kanji: string;
  /** Browser bar colour. */
  bar: string;
  /** Three colours shown on the picker card: background, main, detail. */
  swatch: [string, string, string];
  /** One line under each section heading. */
  lines: Record<SectionKey, string>;
  hero: string;
  /** The character at the bottom, the one that joins after the games, and what the first turns into with the photo. */
  cast: readonly [string, string, string];
  toy: { title: string; how: string };
  photoHint: string;
  /** Shown under the photo once it has changed. */
  photoDone: string;
}

export const THEMES: Record<ThemeId, Theme> = {
  titan: {
    id: "titan",
    series: "Attack on Titan",
    short: "Titan",
    kanji: "自由の翼",
    bar: "#cfd6c8",
    swatch: ["#cfd6c8", "#2f4b36", "#7c1f16"],
    hero: "I build web products from the ground to the top of the wall.",
    lines: {
      about: "Who is behind the cloak.",
      experience: "Postings so far, newest first.",
      projects: "What I brought back from beyond the wall.",
      skills: "Gear check before the next expedition.",
      play: "Every giant has a weak spot. Timing matters.",
      contact: "Send a messenger. I usually answer within a day.",
    },
    cast: ["Rook", "Ember", "Cairn"],
    toy: { title: "Bring down the giant", how: "Three vines hold it together. Press Strike when the marker is inside the red band to cut one." },
    photoHint: "Click to transform",
    photoDone: "15 meters tall. Click to turn back",
  },
  note: {
    id: "note",
    series: "Death Note",
    short: "Note",
    kanji: "死神の手帳",
    bar: "#141017",
    swatch: ["#141017", "#f2efe6", "#d92d43"],
    hero: "Write down what you need built. I will take care of the rest.",
    lines: {
      about: "The first page.",
      experience: "Every entry has a date.",
      projects: "Written down, then made real.",
      skills: "Rules I know by heart.",
      play: "The bug whose name is written in this note shall be fixed.",
      contact: "Write your name and a message. Nothing bad happens, I promise.",
    },
    cast: ["Blot", "Inspector Vale", "Vesper"],
    toy: { title: "Write a bug in the note", how: "Write the name of a bug that annoys you. It gets fixed in 40 seconds." },
    photoHint: "Click to write my name",
    photoDone: "Now I have the wings",
  },
  gate: {
    id: "gate",
    series: "Steins;Gate",
    short: "Gate",
    kanji: "世界線変動率",
    bar: "#1d140e",
    swatch: ["#1d140e", "#ff9238", "#8fd6b8"],
    hero: "On this world line, I'm the engineer you hired.",
    lines: {
      about: "Lab member profile.",
      experience: "The timeline, as it happened on this world line.",
      projects: "Future gadgets, already working.",
      skills: "Equipment on the lab bench.",
      play: "Send a message to the past and watch the number change.",
      contact: "Messages to the present are also welcome.",
    },
    cast: ["Mika", "Nixie", "Pendula"],
    toy: { title: "Send a message back", how: "Type a short message to your past self. Every message leads to a different world line." },
    photoHint: "Click to shift the world line",
    photoDone: "World line 1.048596. Click to go back",
  },
  sword: {
    id: "sword",
    series: "Sword Art Online",
    short: "Sword",
    kanji: "剣技",
    bar: "#dce8f2",
    swatch: ["#dce8f2", "#0a5f96", "#f08a00"],
    hero: "Full stack player. Clears front end and back end floors.",
    lines: {
      about: "Player info.",
      experience: "Quest log.",
      projects: "Cleared floors.",
      skills: "Skill slots.",
      play: "Chain your hits before the boss recovers.",
      contact: "Send a party invite.",
    },
    cast: ["Wren", "Lysa", "Prism"],
    toy: { title: "Boss fight", how: "Press Attack quickly to build a combo. The boss heals when you stop." },
    photoHint: "Click to start the link",
    photoDone: "Player KAREEM is online",
  },
  ninja: {
    id: "ninja",
    series: "Naruto",
    short: "Naruto",
    kanji: "木葉の忍者",
    bar: "#ff9a33",
    swatch: ["#ff9a33", "#fff4d8", "#17406f"],
    hero: "I never go back on a deadline.",
    lines: {
      about: "Village records.",
      experience: "Missions completed.",
      projects: "Techniques I made myself.",
      skills: "What's in the scroll.",
      play: "Repeat the hand signs in order to release the technique.",
      contact: "Send a hawk, or use the form.",
    },
    cast: ["Kite", "Aoi", "Gale"],
    toy: { title: "Hand signs", how: "Watch the signs, then repeat them. Each round adds one more." },
    photoHint: "Click to wake the fox",
    photoDone: "The fox is awake. Click to calm it down",
  },
  saiyan: {
    id: "saiyan",
    series: "Dragon Ball",
    short: "Dragon",
    kanji: "龍の玉",
    bar: "#5cc6f3",
    swatch: ["#5cc6f3", "#ff7a14", "#ffd62e"],
    hero: "Still training. Every project is a stronger form.",
    lines: {
      about: "Fighter profile.",
      experience: "The training arc.",
      projects: "Big fights, won.",
      skills: "Techniques learned so far.",
      play: "Hold to charge. Let go to fire.",
      contact: "Make a wish. No orbs needed.",
    },
    cast: ["Tumble", "Koru", "Comet"],
    toy: { title: "Charge the beam", how: "Hold the button, or hold Space, to raise your power level. Let go to fire." },
    photoHint: "Click to power up",
    photoDone: "Power level 9,001. I liked that suit",
  },
  element: {
    id: "element",
    series: "Avatar: The Last Airbender",
    short: "Avatar",
    kanji: "伝説の少年",
    bar: "#d7ebe0",
    swatch: ["#d7ebe0", "#1f6a5a", "#e2683a"],
    hero: "Wind, water, stone and fire, plus one engineer to keep them in balance.",
    lines: {
      about: "Where the four roads meet.",
      experience: "The path so far, newest stone first.",
      projects: "Built with a bit of everything.",
      skills: "What I carry in the pack.",
      play: "Every element has one that balances it.",
      contact: "Leave a letter. The courier passes daily.",
    },
    cast: ["Juniper", "Nana Clay", "Quarta"],
    toy: { title: "Keep the balance", how: "Wind wears down stone, stone holds back water, water puts out fire and fire uses up wind. Pick the element that balances the one you see." },
    photoHint: "Click to call the elements",
    photoDone: "All four at once. Click to let go",
  },
  pirate: {
    id: "pirate",
    series: "One Piece",
    short: "Pirate",
    kanji: "海賊王",
    bar: "#0d3442",
    swatch: ["#0d3442", "#e5b53a", "#d8352c"],
    hero: "You found the last island. I'm the engineer who drew the map.",
    lines: {
      about: "The captain's log, page one.",
      experience: "Every sea I've sailed so far.",
      projects: "Treasure I dug up myself.",
      skills: "What's in the hold.",
      play: "X marks the spot, but someone rubbed out the X.",
      contact: "Put a message in a bottle. I'm looking for a crew.",
    },
    cast: ["Captain", "Brine", "Coral"],
    toy: { title: "Dig up the chest", how: "Pick a square to dig. The number tells you how many steps away the chest is." },
    photoHint: "Click to claim the reward",
    photoDone: "Reward: 500,000,000. Click to hide again",
  },
};

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && (THEME_IDS as readonly string[]).includes(value);
}
