"use client";
import { useTheme } from "@/lib/theme-store";
import { THEMES, type SectionKey } from "@/themes/registry";

/** The line under a heading, written for the active world. */
export function SectionLine({ section }: { section: SectionKey }) {
  return <p className="line">{THEMES[useTheme()].lines[section]}</p>;
}

export function HeroLine() {
  return <p className="hero-line">{THEMES[useTheme()].hero}</p>;
}

export function Kanji() {
  return <span className="kanji" aria-hidden="true">{THEMES[useTheme()].kanji}</span>;
}

export function ToyIntro() {
  const { toy } = THEMES[useTheme()];
  return (
    <div className="toy-intro">
      <h3>{toy.title}</h3>
      <p>{toy.how}</p>
    </div>
  );
}

export function ActiveSeries() {
  return <>{THEMES[useTheme()].series}</>;
}
