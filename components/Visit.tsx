"use client";

import { SITE } from "@/data/content";
import { useLang } from "./Language";

export default function Visit() {
  const { t, list } = useLang();
  const facts = [
    { n: "01", title: t("fact1t"), copy: t("fact1") },
    { n: "02", title: t("fact2t"), copy: t("fact2") },
    { n: "03", title: t("fact3t"), copy: t("fact3") },
    { n: "04", title: t("fact4t"), copy: t("fact4") },
  ];
  const hours = list("hours");

  return (
    <section className="visit" id="visit">
      <div className="visit-head">
        <p className="eyebrow">{t("before")}</p>
        <h2>{t("comeHungry")}</h2>
        <p>{t("comeLede")}</p>
      </div>
      <div className="visit-grid">
        <div className="visit-facts">
          {facts.map((f) => (
            <article className="visit-fact" key={f.n}>
              <span>{f.n}</span>
              <h3>{f.title}</h3>
              <p>{f.copy}</p>
            </article>
          ))}
        </div>
        <aside className="visit-panel">
          <div>
            <p className="eyebrow">{t("findTable")}</p>
            <h3>
              {SITE.address}
              <br />
              {SITE.postal}
            </h3>
            <ul>
              {hours.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="visit-actions">
            <a className="btn btn-yellow" href={SITE.mapsUrl} target="_blank" rel="noreferrer">
              {t("route")} <span className="arrow">→</span>
            </a>
            <a className="btn btn-ghost" href="#book">
              {t("reserve")}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
