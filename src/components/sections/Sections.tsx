import type { ReactNode } from "react";
import { education, extras, profile, roles, skills } from "@/content/profile";
import { ActiveSeries, SectionLine, ToyIntro } from "@/components/ui/ThemeText";
import { ProjectGrid } from "@/components/ui/ProjectGrid";
import { ContactForm } from "@/components/ui/ContactForm";
import { PlaygroundMount } from "@/components/ui/PlaygroundMount";
import { GameQuest } from "@/components/ui/Quests";
import type { SectionKey } from "@/themes/registry";

const nav: { id: SectionKey; label: string }[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "play", label: "Play" },
  { id: "contact", label: "Contact" },
];

function Section({ id, title, children }: { id: SectionKey; title: string; children: ReactNode }) {
  return (
    <section className={`section section-${id}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="panel">
        <header className="section-head">
          <h2 id={`${id}-title`}>{title}</h2>
          <SectionLine section={id} />
        </header>
        {children}
      </div>
    </section>
  );
}

export function Header() {
  return (
    <header className="topbar">
      <a className="topbar-name" href="#top">Kareem</a>
      <nav aria-label="Sections">
        <ul>
          {nav.map((item) => (
            <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
          ))}
        </ul>
      </nav>
      <a className="topbar-cv" href={profile.cv} download>Download CV</a>
    </header>
  );
}

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="about">
        <div className="prose">
          {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="facts">
          <h3>Education</h3>
          <ul>
            {education.map((item) => (
              <li key={item.title}><strong>{item.title}</strong><br />{item.place}, {item.when}</li>
            ))}
          </ul>
          <h3>Teaching</h3>
          <ul>{extras.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="rail">
        <span className="rail-line" aria-hidden="true"><span className="rail-fill" /></span>
        <ol>
          {roles.map((role) => (
            <li key={role.company}>
              <span className="rail-mark" aria-hidden="true" />
              <h3>{role.title}</h3>
              <p className="role-meta">{role.company}, {role.start} to {role.end}</p>
              <ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function Projects({ stars }: { stars: number | null }) {
  return (
    <Section id="projects" title="Projects">
      <ProjectGrid stars={stars} />
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="skills">
        {skills.map((group) => (
          <div key={group.group}>
            <dt>{group.group}</dt>
            <dd><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Play() {
  return (
    <Section id="play" title="Play">
      <ToyIntro />
      <PlaygroundMount />
      <GameQuest />
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="contact">
        <ContactForm />
        <div className="contact-side">
          <h3>Or reach me here</h3>
          <ul>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            {profile.links.map((link) => (
              <li key={link.href}><a href={link.href} target="_blank" rel="me noopener">{link.label}</a></li>
            ))}
            <li><a href={profile.cv} download>Download my CV</a></li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>Built by Kareem Hamouda. You are in the <ActiveSeries /> world.</p>
      <p>
        This is a personal fan project. Every drawing and sound was made for this site, and the
        other versions of my photo were made with AI. Attack on Titan, Death Note,
        Steins;Gate, Sword Art Online, Naruto, Dragon Ball, Avatar: The Last Airbender and One Piece belong to their creators and publishers.
      </p>
    </footer>
  );
}
