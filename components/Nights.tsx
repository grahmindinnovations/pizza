"use client";

import { useState } from "react";
import { NIGHTS } from "@/data/content";

export default function Nights() {
  const [on, setOn] = useState<string | null>(null);
  const loop = [...NIGHTS, ...NIGHTS];
  return (
    <section className="nights" id="nights">
      <div className="nights-head">
        <p className="eyebrow">This week in Charlottenburg</p>
        <h2>Every night has a mood.</h2>
      </div>
      <div className="nights-track-wrap">
        <div className={`nights-track ${on ? "paused" : ""}`}>
          {loop.map((n, i) => (
            <article
              key={`${n.id}-${i}`}
              className={`night-card ${on === `${n.id}-${i}` ? "on" : ""}`}
              style={{ ["--tilt" as string]: `${i % 2 === 0 ? -5 : 4}deg` }}
              onMouseEnter={() => setOn(`${n.id}-${i}`)}
              onMouseLeave={() => setOn(null)}
              onClick={() => setOn(on === `${n.id}-${i}` ? null : `${n.id}-${i}`)}
            >
              <div className="night-photo" style={{ backgroundImage: `url(${n.image})` }}>
                <span className="pill">{n.day}</span>
              </div>
              <div className="night-bar">
                <h3>{n.title}</h3>
                <span className="go">→</span>
              </div>
              <div className="night-detail">
                <b>{n.tag}</b>
                <p>When: {n.when}</p>
                <p>{n.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
