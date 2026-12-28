import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../lib/data";

export function ProjectCard({ project }: { project: Project }) {
  const projectSlug = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <article
      className={`project-card project-card-${projectSlug}${project.featured ? " project-card-featured" : ""}`}
    >
      <div className="project-image">
        <Image
          src={project.image}
          alt={`${project.title} website screenshot`}
          fill
          sizes={
            project.featured
              ? "(max-width: 800px) 92vw, 55vw"
              : "(max-width: 768px) 92vw, 30vw"
          }
        />
      </div>
      <div className="project-content">
        <span className={`status status-${project.categoryTone}`}>
          {project.category}
        </span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.href && (
          <a href={project.href} target="_blank" rel="noreferrer">
            View project <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </article>
  );
}
