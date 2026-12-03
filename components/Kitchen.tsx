"use client";

import { COMBOS, eur, line } from "@/data/content";
import { useLang } from "./Language";

export default function Kitchen() {
  const { lang, t } = useLang();
  return (
    <section className="kitchen" id="kitchen">
      <div
        className="kitchen-hero"
        style={{ backgroundImage: "url(/images/venue/maps-01.jpg)" }}
      >
        <p className="eyebrow">{t("kitchenEye")}</p>
        <h2>{t("kitchenTitle")}</h2>
        <p style={{ margin: "12px 0 20px", maxWidth: "46ch", opacity: 0.9 }}>{t("kitchenBody")}</p>
        <a className="btn btn-yellow" href="#menu">
          {t("seeMenu")}
        </a>
        <p className="eyebrow" style={{ marginTop: 18 }}>
          {t("flame")}
        </p>
      </div>
      <div className="combos">
        {COMBOS.map((c) => (
          <article className="combo" key={c.id}>
            <div className="combo-photo" style={{ backgroundImage: `url(${c.photo})` }}>
              <span className="tag">{line(lang, c.tag)}</span>
              <span className="kind">{line(lang, c.kind)}</span>
              <span className="rate">★ {c.rating} · {c.votes}</span>
            </div>
            <div className="combo-body">
              <h3>{line(lang, c.title)}</h3>
              <p>{line(lang, c.sub)}</p>
              <div className="combo-price">
                <div>
                  <s>{eur(c.old, lang)}</s>
                  <div><b>{eur(c.price, lang)}</b></div>
                </div>
                <span className="save">{t("save")} {eur(c.old - c.price, lang)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
