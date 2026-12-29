export const THEME_IDS = ["titan", "note", "gate", "sword", "ninja", "saiyan"] as const;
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
  buddy: { name: string; hello: string[]; grab: string; thrown: string; special: string; cheer: string };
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
    buddy: {
      name: "Scout",
      hello: ["Gas tanks are full.", "Best view is from the top of the wall.", "Which way is the sea?"],
      grab: "Hey! My cables!",
      thrown: "Hooks out!",
      special: "For the scouts!",
      cheer: "Wait, Kareem is a titan too?!",
    },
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
    buddy: {
      name: "Shinigami",
      hello: ["Got any apples?", "Humans write such interesting things.", "I was bored, so I came here."],
      grab: "Careful with the wings.",
      thrown: "I can fly, you know.",
      special: "An apple! Finally.",
      cheer: "Nice wings. Is that apple for me?",
    },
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
    buddy: {
      name: "Lab member",
      hello: ["Don't touch the microwave.", "The number moved again.", "I need a cold soda."],
      grab: "The organization has found me!",
      thrown: "Rewinding!",
      special: "Time leap ready.",
      cheer: "The experiment worked!",
    },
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
    buddy: {
      name: "Swordsman",
      hello: ["Two swords are better than one.", "Safe zone. We can rest here.", "Next floor?"],
      grab: "Is this a grab attack?",
      thrown: "HP dropping!",
      special: "Switch!",
      cheer: "Two swords? Good choice.",
    },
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
    buddy: {
      name: "Young ninja",
      hello: ["Ramen after this?", "I can do this all day!", "Watch me!"],
      grab: "Let go of the jacket!",
      thrown: "Substitution!",
      special: "Clones!",
      cheer: "Whoa, a giant fox!",
    },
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
    buddy: {
      name: "Fighter",
      hello: ["I'm hungry.", "You look strong. Want to spar?", "Race you to the footer!"],
      grab: "Whoa, you're strong!",
      thrown: "Wheee!",
      special: "Haaaaa!",
      cheer: "That hair turned gold!",
    },
    toy: { title: "Charge the beam", how: "Hold the button, or hold Space, to raise your power level. Let go to fire." },
    photoHint: "Click to power up",
    photoDone: "Power level 9,001. I liked that suit",
  },
};

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && (THEME_IDS as readonly string[]).includes(value);
}
