"use client";

import {
  CATEGORY_META,
  PIZZAS,
  eur,
  line,
  type Category,
} from "@/data/content";
import { useLang } from "./Language";

const CATS: Category[] = ["klassiker", "specials", "patata", "gourmet", "suess"];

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
          {PIZZAS.filter((p) => p.category === c).map((p) => (
            <article className="m-item" id={`pie-${p.id}`} key={p.id}>
              <img src={p.image} alt="" />
              <div>
                <h4>
                  {p.name}
                  {p.veg ? <span className="m-veg">{t("veg")}</span> : null}
                </h4>
                <p>{lang === "de" ? p.ingredients : p.ingredientsEn}</p>
              </div>
              <b>{eur(p.price, lang)}</b>
            </article>
          ))}
        </div>
      ))}
    </section>
  );
}
