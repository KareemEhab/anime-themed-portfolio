"use client";
import Image from "next/image";
import { useState } from "react";
import { projects, type Project } from "@/content/projects";
import { Dialog } from "./Dialog";

const LINKED = "vscode-portfolio";

function Links({ project }: { project: Project }) {
  return (
    <div className="actions">
      {project.demo && <a className="btn" href={project.demo} target="_blank" rel="noopener">Open the live site</a>}
      {project.source && <a className="btn btn-quiet" href={project.source} target="_blank" rel="noopener">Read the code</a>}
    </div>
  );
}

export function ProjectGrid({ stars }: { stars: number | null }) {
  const [picked, setPicked] = useState<Project>(projects[0]!);
  const [open, setOpen] = useState(false);

  return (
    <>
      <ul className="projects">
        {projects.map((project, index) => (
          <li key={project.slug} className={index === 0 ? "project project-lead" : "project"}>
            <div className="project-shot">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                placeholder="blur"
                sizes={index === 0 ? "(max-width: 800px) 90vw, 560px" : "(max-width: 700px) 90vw, 360px"}
              />
            </div>
            <div className="project-text">
              <h3>{project.title}</h3>
              {project.status && <p className="project-note">{project.status}</p>}
              {project.slug === LINKED && stars !== null && <p className="project-note">{stars} stars on GitHub</p>}
              <p>{project.summary}</p>
              <button
                type="button"
                className="project-open"
                aria-haspopup="dialog"
                aria-label={`Details of ${project.title}`}
                onClick={() => {
                  setPicked(project);
                  setOpen(true);
                }}
              >
                Details
              </button>
            </div>
          </li>
        ))}
      </ul>
      <Dialog open={open} onClose={() => setOpen(false)} label={picked.title} className="dialog-project">
        <h2>{picked.title}</h2>
        <Image src={picked.image} alt="" sizes="(max-width: 760px) 90vw, 680px" className="dialog-shot" />
        <p>{picked.summary}</p>
        <ul className="dialog-points">{picked.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <ul className="tags" aria-label="Technologies">{picked.tech.map((item) => <li key={item}>{item}</li>)}</ul>
        <Links project={picked} />
      </Dialog>
    </>
  );
}
