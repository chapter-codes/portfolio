import { technologies } from "../lib/data";
import { SectionHeading } from "./section-heading";

export function Technologies() { return <section id="technologies" className="section tech-section"><div className="shell"><SectionHeading eyebrow="My toolkit" title="Frontend and full-stack tools." intro="Technologies I use to build responsive interfaces, integrate APIs, and deliver dependable web applications." /><div className="tech-grid">{technologies.map((technology) => <div className="tech-card" key={technology.name}><span className={`tech-icon ${technology.color}`}>{technology.icon}</span><span>{technology.name}</span></div>)}</div></div></section>; }
