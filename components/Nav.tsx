"use client";

import { useEffect, useState } from "react";
import { LangSelect, useLang } from "./Language";

const LINKS = [
  { href: "/", key: "home" as const },
  { href: "#drinks", key: "drinks" as const },
  { href: "#menu", key: "menu" as const },
  { href: "#kitchen", key: "kitchen" as const },
  { href: "/contact", key: "contact" as const },
];

export default function Nav() {
  const { t } = useLang();
  const [on, setOn] = useState("#top");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const sync = () => {
      if (window.location.pathname === "/contact") {
        setOn("/contact");
      } else if (window.location.pathname === "/") {
        setOn(window.location.hash || "#top");
      } else {
        setOn(window.location.pathname);
      }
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
      <a className="nav-brand" href="/">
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
      </nav>
      <div className="nav-cta">
        <LangSelect />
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
