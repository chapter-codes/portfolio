export type Project = {
  title: string;
  category: string;
  categoryTone: "green" | "indigo" | "amber";
  description: string;
  image: string;
  href?: string;
  featured?: boolean;
};

export const majorProjects: Project[] = [
  { title: "Kondo", category: "Product development", categoryTone: "indigo", description: "Built Kondo’s Next.js and TypeScript frontend, including protected application routes, dashboards, and more than 10 admin workflows.", image: "/assets/images/screenshots/kondo.png", href: "https://kondohq.com", featured: true },
  { title: "Scaach Paints", category: "E-commerce & visualization", categoryTone: "amber", description: "Developing a responsive paint e-commerce experience and a visualizer that lets customers preview paint colors on wall images.", image: "/assets/images/screenshots/scaach-paints.png", href: "https://scaachpaints.com/" },
  { title: "Abeni’s Kitchen", category: "Live project", categoryTone: "green", description: "Built frontend features for a catering and equipment-rental service, including enquiry workflows, product discovery, and interactive maps.", image: "/assets/images/screenshots/abeniskitchen.webp", href: "https://www.abeniskitchen.com" },
];

export const otherProjects: Project[] = [
  { title: "Kashlabs", category: "UI/UX & branding", categoryTone: "indigo", description: "A creative studio portfolio for UI/UX design, graphics, and brand identity work, presented through a polished dark experience.", image: "/assets/images/screenshots/kash-labs.png", href: "https://kash-labs.vercel.app/" },
  { title: "Beejaytech", category: "In Progress", categoryTone: "amber", description: "A CAC registration platform helping businesses and entrepreneurs establish and manage their legal brand identity in Nigeria.", image: "/assets/images/screenshots/beejaytech.webp", href: "https://beejaytech.vercel.app" },
  { title: "Kash Juice", category: "Template", categoryTone: "indigo", description: "A stylish UI template for organic juice brands, showcasing fresh flavors like orange, strawberry, and blueberry.", image: "/assets/images/screenshots/kash-juice.webp", href: "https://kash-juice.vercel.app" },
  { title: "Spa Treatment", category: "Template", categoryTone: "indigo", description: "A clean and modern spa website template highlighting wellness services such as massage therapy, facials, and nail care.", image: "/assets/images/screenshots/spa.webp", href: "https://spa-treatment.vercel.app" },
];

export const technologies = [
  { name: "JavaScript", icon: "JS", color: "text-yellow-300" },
  { name: "TypeScript", icon: "TS", color: "text-blue-300" },
  { name: "React", icon: "⚛", color: "text-cyan-300" },
  { name: "Next.js", icon: "N", color: "text-white" },
  { name: "Tailwind CSS", icon: "◆", color: "text-sky-300" },
  { name: "TanStack Query", icon: "TQ", color: "text-amber-300" },
  { name: "Redux Toolkit", icon: "R", color: "text-purple-300" },
  { name: "Zustand", icon: "Z", color: "text-orange-300" },
  { name: "Node.js", icon: "JS", color: "text-green-300" },
  { name: "Express.js", icon: "Ex", color: "text-slate-300" },
  { name: "PostgreSQL", icon: "PG", color: "text-indigo-300" },
  { name: "MongoDB", icon: "DB", color: "text-emerald-300" },
];

export const experiences = [
  {
    company: "HireExpress",
    role: "Frontend Lead",
    period: "June 2026 — Present",
    summary: "Lead frontend development for a recruitment platform built with Next.js and TypeScript.",
    details: "Guide feature implementation and frontend decisions, resolve production issues, and collaborate with backend engineers on reliable API integrations.",
  },
  {
    company: "TrackPromovers",
    role: "Web Infrastructure & Application Support",
    period: "June 2026",
    summary: "Improved the existing website and supported its production setup.",
    details: "Handled domain, DNS, hosting, deployment, business email and SMTP setup, Resend integration, technical SEO, and Google Search Console.",
  },
  {
    company: "Scaach Paints",
    role: "Frontend Developer",
    period: "January 2026 — Present",
    summary: "Work across Kondo and the Scaach Paints e-commerce platform.",
    details: "Built 60+ reusable components, authentication and protected routes, and 10+ dashboard modules; developing customer shopping flows and paint visualization.",
  },
  {
    company: "Geecore",
    role: "Frontend Developer",
    period: "February 2025 — December 2025",
    summary: "Developed and maintained React and TypeScript applications, including e-commerce experiences.",
    details: "Integrated REST APIs, implemented authentication and shopping workflows, and supported responsive UI, deployment, and production debugging.",
  },
  {
    company: "Abeni’s Kitchen",
    role: "Frontend Engineer",
    period: "January 2025 — June 2025",
    summary: "Built frontend features for a catering and equipment-rental web application.",
    details: "Implemented service and product experiences, enquiry forms with EmailJS, interactive maps, and search-friendly page metadata.",
  },
];
