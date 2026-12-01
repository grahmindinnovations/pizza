"use client";

import { useState } from "react";
import { OFFERS } from "@/data/content";

export default function Offers() {
  const [i, setI] = useState(0);
  const o = OFFERS[i];
  return (
    <section className="offers" id="offers">
      <div className="offer-card">
        <div className="offer-copy">
          <p className="kicker">{o.kicker}</p>
          <h3>
            {o.title.split(" ").slice(0, -1).join(" ")} <span>{o.title.split(" ").slice(-1)}</span>
          </h3>
          <p className="when">{o.when}</p>
          <p style={{ margin: "10px 0 18px", opacity: 0.9 }}>{o.sub}</p>
          <a className="btn btn-yellow" href="#book">{o.cta}</a>
        </div>
        <div className="offer-photo">
          <img src={o.image} alt="" />
        </div>
        <div className="save-badge">{o.save}</div>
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
