"use client";

import { useState } from "react";

const links = [
  { label: "About", href: "/about" },
  { label: "Programmes", href: "/programmes" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Stories", href: "/stories" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-row">
        <a href="/" className="nav-logo" aria-label="Yogeek Shiksha, home">
          <span className="nav-mark" aria-hidden />
          YOGEEK SHIKSHA
        </a>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="/donate" className="nav-donate">
          DONATE
        </a>
        <button
          className="nav-menu"
          aria-expanded={open}
          aria-controls="nav-sheet"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
      <div id="nav-sheet" className="nav-sheet" data-open={open}>
        {links.map((l) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
