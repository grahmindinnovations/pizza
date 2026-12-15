"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BOOK_CHAPTERS,
  CATEGORY_META,
  COFFEES,
  PIZZAS,
  eur,
  line,
  pizzaSizePrices,
  type Category,
} from "@/data/content";
import { isPhone } from "@/lib/phone";
import { useLang } from "./Language";

type Leaf = {
  id: string;
  front: React.ReactNode;
  back: React.ReactNode;
};

function MenuList({ cat }: { cat: Category }) {
  const { lang } = useLang();
  const meta = CATEGORY_META[cat];
  const items = PIZZAS.filter((p) => p.category === cat);
  return (
    <div>
      <p className="page-kicker">{line(lang, meta.kicker)}</p>
      <h3 className="page-title">{line(lang, meta.title)}</h3>
      <p className="page-intro">{line(lang, meta.intro)}</p>
      {cat === "drinks"
        ? COFFEES.map((drink) => (
            <div className="menu-line" key={drink.id}>
              <div><b>{drink.name}</b></div>
              <span>{eur(drink.price, lang)}</span>
            </div>
          ))
        : items.map((p) => (
            <div className="menu-line" key={p.id}>
              <div>
                <b>
                  {p.name} {p.veg ? "●" : ""}
                </b>
                <small>{lang === "de" ? p.ingredients : p.ingredientsEn}</small>
                {cat !== "suess" ? (
                  <div className="book-sizes">
                    {pizzaSizePrices(p).map((price, i) => (
                      <span key={i}>
                        {[20, 30, 40, 60][i]} cm · {eur(price, lang)}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
              {cat === "suess" ? <span>{eur(p.price, lang)}</span> : null}
            </div>
          ))}
    </div>
  );
}

function PhotoPage({ cat }: { cat: Category }) {
  const { lang } = useLang();
  const meta = CATEGORY_META[cat];
  return (
    <div>
      <div className="page-photo" style={{ backgroundImage: `url(${meta.photo})` }} />
      <p className="page-kicker">{line(lang, meta.kicker)}</p>
      <h3 className="page-title">{line(lang, meta.title)}</h3>
      <p className="page-intro">{line(lang, meta.intro)}</p>
    </div>
  );
}

function CoverFront() {
  const { t } = useLang();
  return (
    <div className="cover-face" style={{ height: "100%" }}>
      <div>
        <img src="/images/brand/logo.svg" alt="" />
        <p className="eyebrow">{t("theMenu")}</p>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 42 }}>Proper Pizza</h3>
        <p>Berlin · Charlottenburg</p>
      </div>
    </div>
  );
}

function CoverBack() {
  const { lang, t } = useLang();
  return (
    <div>
      <div className="page-photo" style={{ backgroundImage: "url(/images/venue/maps-01.jpg)" }} />
      <h3 className="page-title">{t("welcome")}</h3>
      <p className="page-intro">{t("welcomeBody")}</p>
      {BOOK_CHAPTERS.slice(1).map((c, i) => (
        <div className="toc-row" key={c.id}>
          <span>{line(lang, c.label)}</span>
          <span>{String(i + 3).padStart(2, "0")}</span>
        </div>
      ))}
    </div>
  );
}

export default function MenuBook() {
  const { lang, t } = useLang();
  const pin = useRef<HTMLElement>(null);
  const bookEl = useRef<HTMLDivElement>(null);
  const [chip, setChip] = useState(0);
  const chipRef = useRef(0);
  const pRef = useRef(0);

  const leaves: Leaf[] = useMemo(
    () => [
      {
        id: "cover",
        front: <CoverFront />,
        back: <CoverBack />,
      },
      {
        id: "klassiker",
        front: <MenuList cat="klassiker" />,
        back: <PhotoPage cat="klassiker" />,
      },
      {
        id: "specials",
        front: <MenuList cat="specials" />,
        back: <PhotoPage cat="specials" />,
      },
      {
        id: "gourmet",
        front: <MenuList cat="gourmet" />,
        back: <PhotoPage cat="gourmet" />,
      },
      {
        id: "suess",
        front: <MenuList cat="suess" />,
        back: <PhotoPage cat="suess" />,
      },
      {
        id: "drinks",
        front: <MenuList cat="drinks" />,
        back: <PhotoPage cat="drinks" />,
      },
    ],
    []
  );

  const pages = leaves.length;

  useEffect(() => {
    if (isPhone()) return;
    let raf = 0;
    let top = 0;
    let span = 1;
    const HOLD = 0.08;
    const measure = () => {
      if (!pin.current) return;
      const r = pin.current.getBoundingClientRect();
      top = window.scrollY + r.top;
      span = Math.max(1, pin.current.offsetHeight - window.innerHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    const loop = () => {
      const el = pin.current;
      if (!el) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const box = el.getBoundingClientRect();
      if (box.bottom < -240 || box.top > window.innerHeight + 240) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const raw = clamp((window.scrollY - top) / span, 0, 1);
      const mapped = clamp((raw - HOLD) / (1 - 2 * HOLD), 0, 1);
      const target = mapped * pages;
      pRef.current += (target - pRef.current) * 0.09;
      const p = pRef.current;
      const book = bookEl.current;
      if (book) {
        book.style.transform = `translateX(${p < 0.45 ? "-18%" : "0"})`;
        const leaves = book.querySelectorAll<HTMLElement>(":scope > .leaf");
        leaves.forEach((node, i) => {
          const t = ease(clamp((p - i - 0.08) / 0.82, 0, 1));
          const flat = t === 0 || t === 1;
          const lift = Math.sin(Math.PI * t);
          node.style.zIndex = String(pages - i);
          node.style.transform = flat
            ? `rotateY(${-180 * t}deg) translateZ(0)`
            : `translateZ(${lift * 18}px) rotateY(${-180 * t}deg)`;
          node.style.filter = flat ? "none" : `brightness(${1 - t * 0.15})`;
        });
      }
      const next = Math.min(pages - 1, Math.floor(p + 0.35));
      if (next !== chipRef.current) {
        chipRef.current = next;
        setChip(next);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [pages]);

  const jump = (idx: number) => {
    if (!pin.current) return;
    const top = pin.current.getBoundingClientRect().top + window.scrollY;
    const span = pin.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (idx / pages) * span, behavior: "smooth" });
  };

  return (
    <section className="book-pin" id="menu" ref={pin}>
      <div className="book-sticky">
        <div className="book-head">
          <p className="eyebrow">{t("theMenu")}</p>
          <h2>
            {t("openThe")} <span>{t("bookWord")}</span>
          </h2>
        </div>
        <div className="book-scene">
          <div className="book" ref={bookEl} style={{ transform: "translateX(-18%)", transition: "transform .4s ease" }}>
            {leaves.map((leaf, i) => (
              <div
                key={leaf.id}
                className="leaf"
                style={{
                  zIndex: pages - i,
                  transform: "rotateY(0deg) translateZ(0)",
                  pointerEvents: "none",
                }}
              >
                <div className="face">{leaf.front}</div>
                <div className="face back">{leaf.back}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="chips">
          <button className="book-arrows" onClick={() => jump(Math.max(0, chip - 1))} aria-label={t("back")}>
            <span className="btn btn-crimson" style={{ width: 42, height: 42, padding: 0, justifyContent: "center" }}>‹</span>
          </button>
          {BOOK_CHAPTERS.map((c, i) => (
            <button key={c.id} className={`chip ${chip === i ? "on" : ""}`} onClick={() => jump(i)}>
              {line(lang, c.label)}
            </button>
          ))}
          <button onClick={() => jump(Math.min(pages - 1, chip + 1))} aria-label={t("next")}>
            <span className="btn btn-crimson" style={{ width: 42, height: 42, padding: 0, justifyContent: "center" }}>›</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}
function ease(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}
