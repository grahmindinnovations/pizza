"use client";

import { useState } from "react";
import { OFFERS, line } from "@/data/content";
import { useLang } from "./Language";

export default function Offers() {
  const { lang } = useLang();
  const [i, setI] = useState(0);
  const o = OFFERS[i];
  const title = line(lang, o.title);
  return (
    <section className="offers" id="offers">
      <div className="offer-card">
        <div className="offer-copy">
          <p className="kicker">{line(lang, o.kicker)}</p>
          <h3>
            {title.split(" ").slice(0, -1).join(" ")} <span>{title.split(" ").slice(-1)}</span>
          </h3>
          <p className="when">{line(lang, o.when)}</p>
          <p style={{ margin: "10px 0 18px", opacity: 0.9 }}>{line(lang, o.sub)}</p>
          <a className="btn btn-yellow" href="#book">{line(lang, o.cta)}</a>
        </div>
        <div className="offer-photo">
          <img src={o.image} alt="" />
        </div>
        <div className="save-badge">{line(lang, o.save)}</div>
        <button
          className="icon-btn"
          style={{ position: "absolute", left: 12, top: "50%" }}
          onClick={() => setI((i + OFFERS.length - 1) % OFFERS.length)}
        >
          ‹
        </button>
        <button
          className="icon-btn"
          style={{ position: "absolute", right: 12, top: "50%" }}
          onClick={() => setI((i + 1) % OFFERS.length)}
        >
          ›
        </button>
      </div>
      <div className="offer-nav">
        {OFFERS.map((_, k) => (
          <button key={k} className={k === i ? "on" : ""} onClick={() => setI(k)} />
        ))}
      </div>
    </section>
  );
}
