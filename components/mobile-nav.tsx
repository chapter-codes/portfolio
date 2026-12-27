"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [["Projects", "#projects"], ["Experience", "#experience"], ["Technologies", "#technologies"], ["About Me", "#about"]];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return <div className="md:hidden relative"><button aria-label="Toggle navigation" onClick={() => setOpen(!open)} className="p-1">{open ? <X size={20} /> : <Menu size={20} />}</button>{open && <nav className="mobile-menu">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>}</div>;
}
