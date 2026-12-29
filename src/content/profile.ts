export const profile = {
  name: "Kareem Hamouda",
  role: "Full Stack Engineer",
  stack: "React, Next.js and Node.js",
  location: "Cairo, Egypt (UTC+2), open to remote",
  email: "kareem.e.hamouda@gmail.com",
  cv: "/Kareem-Hamouda-CV.pdf",
  summary:
    "Kareem Hamouda is a full stack engineer in Cairo who builds web products with React, Next.js, TypeScript and Node.js.",
  about: [
    "I have over 4 years as a developer. At Link Development I build enterprise client sites in React, Next.js and TypeScript, from the Figma file to production, with a dedicated QC team checking every delivery.",
    "On my own I'm building Big Foot, an online store in Arabic and English with a storefront, an admin panel, an API and a mobile app.",
    "I've loved anime for as long as I can remember, and I'm the one friends ask when they need something new to watch. Attack on Titan is my favorite. This site is my thank you to six of the shows I grew up with or stayed up too late for.",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/KareemEhab" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kareem-hamouda/" },
    { label: "Instagram", href: "https://www.instagram.com/kareem.ehabz/" },
  ],
} as const;

export interface Role {
  title: string;
  company: string;
  start: string;
  end: string;
  points: string[];
}

export const roles: Role[] = [
  {
    title: "Full Stack Engineer",
    company: "Link Development",
    start: "Aug 2025",
    end: "Present",
    points: [
      "Build features for enterprise client platforms in React, Next.js and TypeScript.",
      "Built a client website on Sitecore Headless and Next.js that editors run on their own after launch.",
      "Work with backend teams on REST APIs and GraphQL queries.",
      "Ran the team's trials of Claude Code and shared what worked in internal workshops.",
    ],
  },
  {
    title: "Freelance Developer",
    company: "Akedly.io",
    start: "Apr 2025",
    end: "May 2025",
    points: [
      "Published an npm SDK for one-time passcode checks through Akedly's API.",
      "Built a WordPress plugin for the same service and improved the platform's React interface.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Egyptian Armed Forces (military service)",
    start: "Apr 2022",
    end: "Apr 2024",
    points: [
      "Built an internal file-sharing system in ASP.NET MVC with access by rank, role and department.",
      "Looked after web applications, servers and networks, and trained officers in ASP.NET.",
    ],
  },
  {
    title: "Full Stack Developer and Unity XR Instructor",
    company: "412Labs",
    start: "Nov 2021",
    end: "Apr 2022",
    points: [
      "Built a shirt designer in React and Three.js where people apply textures and see the result in 3D.",
      "Taught Unity VR and AR development and ran a VR workshop for artists and graphic designers.",
    ],
  },
];

export const education = [
  { title: "Web and UI Development diploma, 9 months", place: "Information Technology Institute (ITI)", when: "2024 to 2025" },
  { title: "B.Sc. in Computer Science", place: "Ain Shams University", when: "2017 to 2021" },
];

export const extras = [
  "Two guided C++ projects on Coursera, taken by more than 6,000 learners",
  "Coach at the Egyptian Olympiad in Informatics, where my students won two silver medals",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "React Native (Expo)", "TypeScript", "Tailwind CSS", "Redux Toolkit", "TanStack Query", "Angular", "Three.js"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "JWT and OAuth", "Convex", "n8n", "ASP.NET MVC"] },
  { group: "Data", items: ["MongoDB", "Redis", "PostgreSQL", "MySQL"] },
  { group: "Testing and delivery", items: ["Vitest", "Supertest", "Playwright", "Docker", "GitHub Actions", "Azure DevOps", "Vercel"] },
  { group: "Ways of working", items: ["Claude Code", "Spec Kit", "Sitecore Headless", "Figma", "Git", "Scrum and Kanban"] },
];
