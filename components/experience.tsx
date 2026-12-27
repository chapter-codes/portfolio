import { experiences } from "../lib/data";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return <section id="experience" className="section experience-section"><div className="shell"><SectionHeading eyebrow="Professional experience" title="Building, leading, and shipping." intro="Recent roles spanning frontend product development, infrastructure, and application support." /><div className="experience-list">{experiences.map((experience) => <article className="experience-item" key={experience.company}><div className="experience-meta"><h3>{experience.company}</h3><p>{experience.role}</p><span>{experience.period}</span></div><div className="experience-description"><p>{experience.summary}</p><p>{experience.details}</p></div></article>)}</div></div></section>;
}
