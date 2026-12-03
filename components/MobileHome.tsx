"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CATEGORY_META,
  COMBOS,
  DRINKS,
  OFFERS,
  PIZZAS,
  SIGNATURE,
  SITE,
  eur,
  line,
  type Category,
} from "@/data/content";
import { openingStatus } from "@/lib/hours";
import Booking from "./Booking";
import { LangSelect, useLang } from "./Language";

const CATS: Category[] = ["klassiker", "specials", "patata", "gourmet", "suess"];

export default function MobileHome() {
  const { lang, t, list } = useLang();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState({ open: true, label: "Geöffnet", until: "bis 23:00" });

  useEffect(() => {
    const read = () => {
      const s = openingStatus();
      setOpen({
        open: s.open,
        label: s.open ? (lang === "de" ? "Geöffnet" : "Open") : lang === "de" ? "Geschlossen" : "Closed",
        until: s.open
          ? `${lang === "de" ? "bis" : "until"} ${s.close}`
          : lang === "de"
            ? s.until
            : s.until.replace("öffnet", "opens"),
      });
    };
    read();
    const timer = setInterval(read, 30_000);
    return () => clearInterval(timer);
  }, [lang]);

  const fade = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-24px" },
        transition: { duration: 0.35, ease: "easeOut" as const },
      };

  return (
    <div className="m-page">
      <header className="m-top" id="m-top">
        <div className="m-brand">
          <img src="/images/brand/logo.svg" alt="" width={44} height={44} />
          <div>
            <strong>Proper Pizza</strong>
            <span>Charlottenburg</span>
          </div>
          <LangSelect />
          <p className={`m-open ${open.open ? "" : "closed"}`}>
            <i />
            {open.label} · {open.until}
          </p>
        </div>
        <h1>{t("pizzaLine")}</h1>
        <p className="m-lead">
          {SITE.address}, {SITE.postal}. {t("doughLine")}
        </p>
        <ul className="m-hours">
          {list("hours").map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </header>

      <motion.section className="m-block" id="m-picks" {...fade}>
        <div className="m-block-h">
          <h2>{t("popular")}</h2>
          <a href="#m-menu">{t("fullMenu")}</a>
        </div>
        <div className="m-row">
          {SIGNATURE.map((p) => (
            <a className="m-pie" href={`#pie-${p.id}`} key={p.id}>
              <img src={p.image} alt="" />
              <div>
                <h3>{p.name}</h3>
                <p>{lang === "de" ? p.ingredients : p.ingredientsEn}</p>
                <b>{eur(p.price, lang)}</b>
              </div>
            </a>
          ))}
        </div>
      </motion.section>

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

      <motion.section className="m-block" id="m-deals" {...fade}>
        <div className="m-block-h">
          <h2>{t("deals")}</h2>
        </div>
        <div className="m-deals">
          {COMBOS.map((c) => (
            <article className="m-deal" key={c.id}>
              <img src={c.photo} alt="" />
              <div>
                <span>{line(lang, c.tag)}</span>
                <h3>{line(lang, c.title)}</h3>
                <p>{line(lang, c.sub)}</p>
                <b>
                  {eur(c.price, lang)} <s>{eur(c.old, lang)}</s>
                </b>
              </div>
            </article>
          ))}
        </div>
        <ul className="m-offers">
          {OFFERS.map((o) => (
            <li key={o.title.en}>
              <strong>{line(lang, o.title)}</strong>
              <span>
                {line(lang, o.sub)} · {line(lang, o.when)}
              </span>
              <em>{line(lang, o.save)}</em>
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section className="m-block" id="m-drinks" {...fade}>
        <div className="m-block-h">
          <h2>{t("drinksHead")}</h2>
        </div>
        <div className="m-row m-drinks">
          {DRINKS.map((d) => (
            <article className="m-drink" key={d.id}>
              <img src={d.image} alt="" />
              <h3>{d.name}</h3>
            </article>
          ))}
        </div>
      </motion.section>

      <Booking id="m-book" />

      <footer className="m-foot">
        <strong>{SITE.name}</strong>
        <p>
          {SITE.address}
          <br />
          {SITE.postal}
        </p>
        <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">
          {t("mapsRoute")}
        </a>
      </footer>

      <nav className="m-dock" aria-label={t("quickNav")}>
        <a href="#m-menu">{t("card")}</a>
        <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">
          {t("route")}
        </a>
        <a className="m-dock-go" href="#m-book">
          {t("table")}
        </a>
      </nav>
    </div>
  );
}
