"use client";

import { useRef } from "react";
import { DRINKS, line } from "@/data/content";
import { useLang } from "./Language";

export default function DrinkReel() {
  const { lang, t } = useLang();
  const scroller = useRef<HTMLDivElement>(null);

  const move = (dir: number) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 680), behavior: "smooth" });
  };

  return (
    <section className="drinks-sec" id="drinks">
      <div className="drinks-head">
        <div>
          <p className="eyebrow">{t("theBar")}</p>
          <h2>{t("delicious")}</h2>
        </div>
        <div className="drinks-nav">
          <button type="button" onClick={() => move(-1)} aria-label={t("prevDrinks")}>
            ‹
          </button>
          <button type="button" onClick={() => move(1)} aria-label={t("nextDrinks")}>
            ›
          </button>
        </div>
      </div>
      <div className="drinks-row" ref={scroller}>
        {DRINKS.map((d) => (
          <article key={d.id} className="drink-card" style={{ backgroundImage: `url(${d.image})` }}>
            <span className="num">{d.n}</span>
            <h3>{d.name}</h3>
            <p>{line(lang, d.blurb)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
