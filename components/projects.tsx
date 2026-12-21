"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { projects } from "../app/profile";

function Project({ project }: { project: (typeof projects)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const artwork = (
    <Image src={"/" + project.slug + ".svg"} alt="" width={640} height={398} unoptimized />
  );
  return (
    <article>
      <button
        className="project"
        aria-label={"Explore " + project.name}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <span className={"cover " + project.slug}>{artwork}</span>
        <span className="project-heading">
          {project.name}
          <ArrowUpRight size={22} />
        </span>
        <span className="description">{project.description}</span>
        <span className="tags">
          {project.stack.slice(0, 3).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={project.slug}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="story">
          <button
            onClick={() => dialog.current?.close()}
            className="icon close"
            aria-label="Close project"
          >
            <X size={22} />
          </button>
          <div className="eyebrow">{project.category}</div>
          <h3 id={project.slug}>{project.name}</h3>
          <div className="tags">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <h4>The problem</h4>
          <p>{project.problem}</p>
          <h4>How it works</h4>
          <p>{project.approach}</p>
          <h4>Under the hood</h4>
          <p>{project.detail}</p>
          <div className="buttons">
            {project.links.map(({ label, href }) => (
              <a key={label} className="btn" href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </article>
  );
}

export function Projects() {
  return (
    <div className="projects">
      {projects.map((project) => (
        <Project key={project.slug} project={project} />
      ))}
    </div>
  );
}
