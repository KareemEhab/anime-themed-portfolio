import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "./fonts";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import { DEFAULT_THEME, GOAL, OPEN_THEMES, SECRET_THEME, THEMES } from "@/themes/registry";
import "./globals.css";

const title = `${profile.name}, ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: `${profile.summary} An anime portfolio with seven worlds to switch between.`,
  applicationName: `${profile.name} portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: ["Kareem Hamouda", "full stack engineer", "React developer", "Next.js developer", "Node.js", "TypeScript", "Cairo", "Egypt", "remote", "anime portfolio"],
  alternates: { canonical: "/" },
  openGraph: { type: "profile", url: "/", siteName: profile.name, title, description: profile.summary, firstName: "Kareem", lastName: "Hamouda", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description: profile.summary },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: THEMES[DEFAULT_THEME].bar,
};

// Runs before the first paint so a saved or linked world never flashes the default one.
// The hidden world only counts once every other form has been found.
const pickTheme = `(function(){var d=document.documentElement,ids=${JSON.stringify(OPEN_THEMES)},t;d.classList.add("js");try{var f=(localStorage.getItem("kh-forms")||"").split(",");if(ids.filter(function(i){return f.indexOf(i)>=0}).length>=${GOAL})ids.push("${SECRET_THEME}")}catch(e){}try{t=new URLSearchParams(location.search).get("theme");if(ids.indexOf(t)<0)t=localStorage.getItem("kh-theme")}catch(e){}if(ids.indexOf(t)>=0)d.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme={DEFAULT_THEME} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pickTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
