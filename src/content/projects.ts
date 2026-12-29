import type { StaticImageData } from "next/image";
import bigfoot from "@/assets/project-bigfoot.webp";
import lendloop from "@/assets/project-lendloop.webp";
import vscode from "@/assets/project-vscode.webp";
import kanban from "@/assets/project-kanban-task-management-app.webp";
import audiophile from "@/assets/project-audiophile.webp";
import eshterely from "@/assets/project-eshterely.webp";
import gamehub from "@/assets/project-gamehub.webp";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  tech: string[];
  image: StaticImageData;
  demo?: string;
  source?: string;
  status?: string;
}

export const projects: Project[] = [
  {
    slug: "big-foot",
    title: "Big Foot",
    status: "In development",
    summary: "An online store in Arabic and English for people in Egypt who wear large shoe sizes.",
    details: [
      "I built the Next.js storefront and admin panel, the Node.js API and the React Native app on my own.",
      "Placing an order reserves the stock in one step, so two shoppers can't both buy the last pair. If the same checkout request arrives twice, the second one returns the first order.",
      "Redis caches the catalog, best sellers and offers. If the cache goes down, the store keeps running from the database.",
      "Search corrects typos and treats different Arabic spellings of a word as the same.",
    ],
    tech: ["Next.js", "React Native", "TypeScript", "Express", "MongoDB", "Redis", "Vitest", "Docker"],
    image: bigfoot,
    demo: "https://fo2-elma2as-phi.vercel.app/en",
  },
  {
    slug: "lendloop",
    title: "LendLoop",
    summary: "A tool-lending app for neighbors, with borrow requests, approvals and an admin area.",
    details: [
      "Convex and n8n talk to each other over signed requests, and a repeated request does no harm. That sends the emails and the overdue reminders.",
      "Written spec first, with unit tests and Playwright running in GitHub Actions.",
    ],
    tech: ["Next.js", "TypeScript", "Convex", "Clerk", "n8n", "Playwright"],
    image: lendloop,
    source: "https://github.com/KareemEhab/lendloop",
  },
  {
    slug: "vscode-portfolio",
    title: "VS Code Themed Portfolio",
    summary: "My other portfolio. It looks and works like the VS Code editor, and other developers use it as a template.",
    details: [
      "Open source, with a guide for replacing my content with your own.",
      "The contact form runs on a small email API I wrote and published too.",
    ],
    tech: ["React", "TypeScript", "Vite", "Chakra UI"],
    image: vscode,
    demo: "https://vs-code-themed-portfolio-theta.vercel.app/",
    source: "https://github.com/KareemEhab/vscode-themed-portfolio",
  },
  {
    slug: "kanban",
    title: "Kanban Task Manager",
    summary: "Boards, columns and subtasks for keeping work in order.",
    details: ["A full stack app with its own Node.js API and a layout that works on phones."],
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    image: kanban,
    demo: "https://kanban-task-management-app-jet.vercel.app/",
    source: "https://github.com/KareemEhab/kanban-task-management-app",
  },
  {
    slug: "audiophile",
    title: "Audiophile",
    summary: "A shop for headphones and speakers, with a cart and checkout.",
    details: ["A full stack store with a React front end and an Express and MongoDB back end."],
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    image: audiophile,
    demo: "https://audiophile-ecommerce-webapp.vercel.app/",
    source: "https://github.com/KareemEhab/audiophile-ecommerce-webapp",
  },
  {
    slug: "eshterely",
    title: "Eshterely",
    summary: "An online store for high-end audio and visual equipment.",
    details: ["Built with React and Redux Toolkit on top of a Node.js API."],
    tech: ["React", "Redux Toolkit", "Tailwind CSS", "Node.js", "MongoDB"],
    image: eshterely,
    source: "https://github.com/KareemEhab/Eshterely-Frontend",
  },
  {
    slug: "game-hub",
    title: "Game Hub",
    summary: "A place to browse and buy games.",
    details: ["Built with Angular and NGXS, with a Node.js API behind it."],
    tech: ["Angular", "TypeScript", "NGXS", "Node.js", "MongoDB"],
    image: gamehub,
    source: "https://github.com/KareemEhab/game-hub-frontend",
  },
];
