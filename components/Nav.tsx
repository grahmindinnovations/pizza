"use client";

import { useEffect, useState } from "react";
import { LangSelect, useLang } from "./Language";

const LINKS = [
  { href: "#top", key: "home" as const },
  { href: "#drinks", key: "drinks" as const },
  { href: "#menu", key: "menu" as const },
  { href: "#kitchen", key: "kitchen" as const },
];

export default function Nav() {
  const { t } = useLang();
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
            {t(l.key)}
          </a>
        ))}
        <a
          className="nav-route-mobile"
          href={mapsLink()}
          target="_blank"
          rel="noreferrer"
          onClick={() => setMenu(false)}
        >
          {t("route")}
        </a>
      </nav>
      <div className="nav-cta">
        <LangSelect />
        <a className="btn btn-ghost nav-route-desk" href={mapsLink()} target="_blank" rel="noreferrer">
          {t("route")}
        </a>
        <a className="btn btn-yellow" href="#book">
          {t("table")} <span className="arrow">→</span>
        </a>
        <button
          className={`nav-burger ${menu ? "open" : ""}`}
          aria-label={t("menu")}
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
