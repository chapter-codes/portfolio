import { Github, Linkedin } from "lucide-react";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

const links = [
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Technologies", "#technologies"],
  ["About Me", "#about"],
];

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a href="#hero" className="brand">
          <span className="brand-mark" />
          Churchill
        </a>
        <div className="header-actions">
          <div className="socials">
            <a href="https://github.com/chapter-codes" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com/in/churchillnnanna"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
          </div>
          <nav className="desktop-nav">
            {links.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <MobileNav />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
