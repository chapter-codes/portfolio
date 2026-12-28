"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [["Projects", "#projects"], ["Experience", "#experience"], ["Technologies", "#technologies"], ["About Me", "#about"]];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return <div className="mobile-nav relative"><button type="button" aria-label="Toggle navigation" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((current) => !current)} className="p-1">{open ? <X size={20} /> : <Menu size={20} />}</button>{open && <nav id="mobile-navigation" className="mobile-menu">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>}</div>;
}
