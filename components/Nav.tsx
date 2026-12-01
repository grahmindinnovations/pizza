"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#drinks", label: "Drinks" },
  { href: "#menu", label: "Menu" },
  { href: "#kitchen", label: "Kitchen" },
];

export default function Nav() {
  const [on, setOn] = useState("#top");

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash || "#top";
      setOn(hash);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <header className="nav">
      <a className="nav-brand" href="#top">
        <img id="nav-logo" src="/images/brand/logo.svg" alt="Proper Pizza" />
        <span className="nav-word">
          <b>Proper</b>
          <em>Pizza</em>
        </span>
      </a>
      <nav className="nav-links">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={on === l.href ? "on" : ""}
            onClick={() => setOn(l.href)}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav-cta">
        <a className="btn btn-ghost" href={mapsLink()} target="_blank" rel="noreferrer">
          Route
        </a>
        <a className="btn btn-yellow" href="#book">
          Tisch <span className="arrow">→</span>
        </a>
      </div>
    </header>
  );
}

function mapsLink() {
  return "https://www.google.com/maps/place/Proper+Pizza/@52.5160527,13.3049102,17z";
}
