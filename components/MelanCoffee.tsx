"use client";

import { COFFEES, eur } from "@/data/content";
import { useLang } from "./Language";

export default function MelanCoffee({ id }: { id: string }) {
  const { lang, t } = useLang();

  return (
    <section className="melan-sec" id={id}>
      <div className="melan-copy">
        <p className="eyebrow">{t("melanEyebrow")}</p>
        <h2>{t("melanTitle")}</h2>
        <p className="melan-body">{t("melanBody")}</p>
      </div>
      <ul className="melan-gallery">
        {COFFEES.map((coffee) => (
          <li className="melan-coffee-card" key={coffee.id}>
            <div className="melan-coffee-image">
              <img
                src={coffee.image}
                alt=""
                loading="lazy"
                decoding="async"
                style={coffee.imagePosition ? { objectPosition: coffee.imagePosition } : undefined}
              />
            </div>
            <h3>{coffee.name}</h3>
            <p className="melan-coffee-price">{eur(coffee.price, lang)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
