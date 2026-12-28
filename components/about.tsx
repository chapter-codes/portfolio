import Image from "next/image";
import { SectionHeading } from "./section-heading";

const highlights = [["01", "Frontend", "Build responsive, maintainable interfaces with React, Next.js, and TypeScript."], ["02", "Full-stack", "Integrate REST APIs and build backend features with Node.js, Express, and PostgreSQL."], ["03", "Reliability", "Debug production issues and support deployment, technical SEO, and web infrastructure."], ["04", "Collaboration", "Work closely with product and backend teams, validating solutions through testing."]];

export function About() {
  return <section id="about" className="section about-section"><div className="shell about-grid"><div className="about-image"><Image src="/assets/images/about-workspace.jpg" alt="Developer workspace with code on screen" fill sizes="(max-width: 1024px) 90vw, 45vw" /><span>2+ years of experience</span></div><div><SectionHeading eyebrow="A little about me" title="Frontend focus. Full-stack perspective." /><div className="about-copy"><p>Hey, I’m <strong>Churchill</strong> — a software engineer with 2+ years of experience building and maintaining modern web applications.</p><p>I specialize in React, Next.js, and TypeScript, with practical backend experience in Node.js, Express, and PostgreSQL. I care about clear interfaces, maintainable systems, and dependable products.</p></div><div className="highlight-grid">{highlights.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></div></section>;
}
