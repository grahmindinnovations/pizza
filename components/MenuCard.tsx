"use client";

import {
  CATEGORY_META,
  COFFEES,
  PIZZAS,
  eur,
  line,
  pizzaSizePrices,
  type Category,
} from "@/data/content";
import { useLang } from "./Language";

const CATS: Category[] = ["klassiker", "specials", "gourmet", "suess", "drinks"];

export default function MenuCard() {
  const { lang, t } = useLang();

  return (
    <section className="m-block" id="m-menu">
      <div className="m-block-h">
        <h2>{t("menuHead")}</h2>
      </div>
      <nav className="m-cats" aria-label={t("categories")}>
        {CATS.map((c) => (
          <a key={c} href={`#cat-${c}`}>
            {line(lang, CATEGORY_META[c].title)}
          </a>
        ))}
      </nav>
      {CATS.map((c) => (
        <div className="m-cat" id={`cat-${c}`} key={c}>
          <h3>{line(lang, CATEGORY_META[c].title)}</h3>
          <p>{line(lang, CATEGORY_META[c].intro)}</p>
          {c === "drinks"
            ? COFFEES.map((drink) => (
                <article className="m-item" id={`drink-${drink.id}`} key={drink.id}>
                  <img src={drink.image} alt="" />
                  <div>
                    <h4>{drink.name}</h4>
                  </div>
                  <b>{eur(drink.price, lang)}</b>
                </article>
              ))
            : PIZZAS.filter((p) => p.category === c).map((p) => (
                <article className="m-item" id={`pie-${p.id}`} key={p.id}>
                  <img src={p.image} alt="" />
                  <div>
                    <h4>
                      {p.name}
                      {p.veg ? <span className="m-veg">{t("veg")}</span> : null}
                    </h4>
                    <p>{lang === "de" ? p.ingredients : p.ingredientsEn}</p>
                    {c === "suess" ? null : (
                      <div className="m-sizes">
                        {pizzaSizePrices(p).map((price, i) => (
                          <span key={i}>
                            <b>{[20, 30, 40, 60][i]} cm</b>
                            {eur(price, lang)}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {c === "suess" ? <b>{eur(p.price, lang)}</b> : null}
                </article>
              ))}
        </div>
      ))}
    </section>
  );
}
