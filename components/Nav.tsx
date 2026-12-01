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
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash || "#top";
      setOn(hash);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    const close = () => setMenu(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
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
      <nav className={`nav-links ${menu ? "open" : ""}`}>
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={on === l.href ? "on" : ""}
            onClick={() => {
              setOn(l.href);
              setMenu(false);
            }}
          >
            {l.label}
          </a>
        ))}
        <a
          className="nav-route-mobile"
          href={mapsLink()}
          target="_blank"
          rel="noreferrer"
          onClick={() => setMenu(false)}
        >
          Route
        </a>
      </nav>
      <div className="nav-cta">
        <a className="btn btn-ghost nav-route-desk" href={mapsLink()} target="_blank" rel="noreferrer">
          Route
        </a>
        <a className="btn btn-yellow" href="#book">
          Tisch <span className="arrow">→</span>
        </a>
        <button
          className={`nav-burger ${menu ? "open" : ""}`}
          aria-label="Menü"
          aria-expanded={menu}
          onClick={() => setMenu((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function mapsLink() {
  return "https://www.google.com/maps/place/Proper+Pizza/@52.5160527,13.3049102,17z";
}
