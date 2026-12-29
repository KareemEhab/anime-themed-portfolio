import { Hero } from "@/components/sections/Hero";
import { About, Contact, Experience, Footer, Header, Play, Projects, Skills } from "@/components/sections/Sections";
import { Effects } from "@/components/ui/Effects";
import { Dock } from "@/components/ui/Dock";
import { SceneStage } from "@/components/scenes/SceneStage";
import { education, profile, skills } from "@/content/profile";
import { getStars } from "@/lib/github";
import { siteUrl } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.summary,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image.png`,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    worksFor: { "@type": "Organization", name: "Link Development" },
    alumniOf: education.map((item) => ({ "@type": "EducationalOrganization", name: item.place })),
    knowsAbout: skills.flatMap((group) => group.items),
    sameAs: profile.links.map((link) => link.href),
  },
};

export default async function Page() {
  const stars = await getStars("KareemEhab/vscode-themed-portfolio");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#about">Skip to content</a>
      <SceneStage />
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects stars={stars} />
        <Skills />
        <Play />
        <Contact />
      </main>
      <Footer />
      <Dock />
      <Effects />
    </>
  );
}
