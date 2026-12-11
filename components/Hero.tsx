"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORY_META, SIGNATURE, eur, line } from "@/data/content";
import { openingStatus } from "@/lib/hours";
import { isPhone } from "@/lib/phone";
import { useLang } from "./Language";

const N = SIGNATURE.length;
const STEP = 360 / N;
const FRONT = 270;
const HOLD = 0.08;
const RIM = {
  de: "SESAM  ·  FEUER  ·  CHARLOTTENBURG  ·  PROPER PIZZA  ·  48H TEIG  ·  ",
  en: "SESAME  ·  FIRE  ·  CHARLOTTENBURG  ·  PROPER PIZZA  ·  48H DOUGH  ·  ",
};

function splitName(name: string) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return { top: "", bottom: parts[0] };
  return { top: parts.slice(0, -1).join(" "), bottom: parts[parts.length - 1] };
}

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

export default function Hero() {
  const pin = useRef<HTMLElement>(null);
  const table = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [view, setView] = useState(false);
  const { lang, t } = useLang();
  const [open, setOpen] = useState({ open: true, label: "Geöffnet", until: "bis 23:00" });

  const iRef = useRef(0);
  const dragRef = useRef(0);
  const draggingRef = useRef(false);
  const pendingRef = useRef(false);
  const viewRef = useRef(false);
  const rotRef = useRef(0);
  const startX = useRef(0);
  const startY = useRef(0);
  const startDrag = useRef(0);

  const dish = SIGNATURE[i];
  const title = splitName(dish.name);
  const cat = line(lang, CATEGORY_META[dish.category].title);

  const scrollToIndex = (n: number, smooth = true) => {
    const idx = ((n % N) + N) % N;
    const el = pin.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const span = Math.max(1, el.offsetHeight - window.innerHeight);
    const p = idx / N;
    const raw = HOLD + p * (1 - 2 * HOLD);
    window.scrollTo({ top: top + raw * span, behavior: smooth ? "smooth" : "auto" });
  };

  useEffect(() => {
    const read = () => {
      const s = openingStatus();
      setOpen({
        open: s.open,
        label: s.open ? (lang === "de" ? "Geöffnet" : "Open now") : lang === "de" ? "Geschlossen" : "Closed",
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

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  useEffect(() => {
    if (isPhone()) return;
    let raf = 0;
    let top = 0;
    let span = 1;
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
      const tbl = table.current;
      if (!el || !tbl) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const r = el.getBoundingClientRect();
      if (r.bottom < -240 || r.top > window.innerHeight + 240) {
        raf = requestAnimationFrame(loop);
        return;
      }
      if (viewRef.current) {
        raf = requestAnimationFrame(loop);
        return;
      }

      const raw = clamp((window.scrollY - top) / span, 0, 1);
      const p = clamp((raw - HOLD) / (1 - 2 * HOLD), 0, 1);
      const exact = p * N;
      const targetRot = -exact * STEP + dragRef.current;
      const k = draggingRef.current ? 1 : 0.14;
      rotRef.current += (targetRot - rotRef.current) * k;
      tbl.style.setProperty("--rot", `${rotRef.current}deg`);

      const next = ((Math.round(exact) % N) + N) % N;
      if (next !== iRef.current) {
        iRef.current = next;
        setI(next);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const go = (n: number) => scrollToIndex(n, true);

  const onDown = (e: React.PointerEvent) => {
    pendingRef.current = true;
    startX.current = e.clientX;
    startY.current = e.clientY;
    startDrag.current = dragRef.current;
  };
  const onMove = (e: React.PointerEvent) => {
    if (!pendingRef.current && !draggingRef.current) return;
    const dx = e.clientX - startX.current;
    const dy = e.clientY - startY.current;
    if (pendingRef.current) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        pendingRef.current = false;
        return;
      }
      pendingRef.current = false;
      draggingRef.current = true;
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (draggingRef.current) {
      dragRef.current = startDrag.current + dx * 0.32;
    }
  };
  const onUp = () => {
    pendingRef.current = false;
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    const snapped = Math.round(-rotRef.current / STEP);
    dragRef.current = 0;
    scrollToIndex(snapped, true);
  };

  const sparks = useMemo(
    () => ["🌿", "🧀", "🌶️", "🫒", "🍄", "🍅", "✨", "🧄"],
    []
  );

  return (
    <section className="hero-pin" id="top" ref={pin}>
      <div className="hero">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="idx">
              {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
            </span>
            <span className="rule" />
            <span className="cat">{cat}</span>
          </div>
          <h1 className="hero-title">
            {title.top ? <span>{title.top}</span> : null}
            <em>{title.bottom}</em>
          </h1>
          <p className="hero-desc">{lang === "de" ? dish.descDe : dish.desc}</p>
          <div className="hero-price">
            <span className="price-pill">
              <small>€</small> {eur(dish.price, lang).replace("€", "").trim()}
            </span>
            <button className="btn btn-white" onClick={() => setView(true)}>
              {t("viewDish")} <span className="arrow">→</span>
            </button>
          </div>
          <div className="hero-ctrl">
            <button className="icon-btn" onClick={() => go(i - 1)} aria-label={t("back")}>
              ‹
            </button>
            <div className="progress">
              <i style={{ width: `${((i + 1) / N) * 100}%` }} />
            </div>
            <button className="icon-btn" onClick={() => go(i + 1)} aria-label={t("next")}>
              ›
            </button>
          </div>
          <p className="hero-hint">{t("heroHint")}</p>
        </div>

        <div className="table-stage">
          <div
            ref={table}
            className={`table ${dragging ? "dragging" : ""}`}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <svg className="table-rim" viewBox="0 0 100 100" aria-hidden>
              <defs>
                <path
                  id="heroRimPath"
                  d="M50,50 m-47.4,0 a47.4,47.4 0 1,1 94.8,0 a47.4,47.4 0 1,1 -94.8,0"
                />
              </defs>
              <text>
                <textPath href="#heroRimPath">{RIM[lang]}{RIM[lang]}</textPath>
              </text>
            </svg>
            {SIGNATURE.map((p, idx) => {
              const angle = idx * STEP + FRONT;
              return (
                <button
                  key={p.id}
                  className={`plate ${idx === i ? "on" : ""}`}
                  style={{ ["--ang" as string]: `${angle}deg` }}
                  onClick={() => {
                    if (Math.abs(dragRef.current) < 4) {
                      if (idx === i) setView(true);
                      else go(idx);
                    }
                  }}
                  aria-label={p.name}
                >
                  <img src={p.image} alt={p.name} />
                </button>
              );
            })}
          </div>
        </div>
        <div className={`open-pill ${open.open ? "" : "closed"}`}>
          <i />
          <span>
            {open.label} · {open.until}
          </span>
        </div>

        {view ? (
          <div className="view-overlay" onClick={() => setView(false)}>
            <div className="view-card" onClick={(e) => e.stopPropagation()}>
              {sparks.map((s, k) => (
                <span
                  key={k}
                  className="spark"
                  style={{
                    left: "50%",
                    top: "38%",
                    ["--x" as string]: `${Math.cos((k / 8) * Math.PI * 2) * 160}px`,
                    ["--y" as string]: `${Math.sin((k / 8) * Math.PI * 2) * 110}px`,
                  }}
                >
                  {s}
                </span>
              ))}
              <img src={dish.image} alt={dish.name} />
              <h3>{dish.name}</h3>
              <p className="view-description">{lang === "de" ? dish.ingredients : dish.ingredientsEn}</p>
              <p className="view-price" style={{ marginTop: 8, fontWeight: 800 }}>{eur(dish.price, lang)}</p>
              <button className="btn btn-crimson" style={{ marginTop: 16 }} onClick={() => setView(false)}>
                {t("close")}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
