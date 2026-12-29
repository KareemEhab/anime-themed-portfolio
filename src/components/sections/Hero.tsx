import { profile } from "@/content/profile";
import { HeroLine, Kanji } from "@/components/ui/ThemeText";
import { Portrait } from "@/components/ui/Portrait";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <Kanji />
        <h1>
          <span>Kareem</span> <span>Hamouda</span>
        </h1>
        <p className="hero-role">{profile.role}, {profile.stack}</p>
        <HeroLine />
        <div className="actions">
          <a className="btn" href="#projects">See my projects</a>
          <a className="btn btn-quiet" href="#contact">Send a message</a>
        </div>
        <p className="hero-place">{profile.location}</p>
      </div>
      <Portrait />
    </section>
  );
}
