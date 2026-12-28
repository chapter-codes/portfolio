import { majorProjects, otherProjects } from "../lib/data";
import { ProjectCard } from "./project-card";
import { SectionHeading } from "./section-heading";

export function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="shell ">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects built for people and businesses."
          intro="A selection of product work, client projects, and thoughtful experiments."
          className="!mb-32"
        />
        <div className="project-group">
          <SectionHeading
            eyebrow="Professional work"
            title="Major projects"
            intro="Products and client work, led by Kondo."
          />
          <div className="project-grid project-grid-major">
            {majorProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
        <div className="project-group project-group-secondary">
          <SectionHeading
            eyebrow="More work"
            title="Personal projects & experiments"
            intro="Independent builds and concepts that let me explore new ideas and polish my craft."
          />
          <div className="project-grid project-grid-secondary">
            {otherProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
