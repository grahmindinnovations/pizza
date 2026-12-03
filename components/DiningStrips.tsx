"use client";

import { useEffect, useRef, useState } from "react";
import { STRIPS, line } from "@/data/content";
import { isPhone } from "@/lib/phone";
import { useLang } from "./Language";

export default function DiningStrips() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(0);
  const tapLock = useRef(0);
  const openRef = useRef(0);
  const root = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isPhone()) return;
    let raf = 0;
    let top = 0;
    let span = 1;
    const HOLD = 0.1;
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
      const wide = window.innerWidth > 980;
      if (wide) {
        const box = el.getBoundingClientRect();
        if (box.bottom < -240 || box.top > window.innerHeight + 240) {
          raf = requestAnimationFrame(loop);
          return;
        }
        const raw = Math.min(1, Math.max(0, (window.scrollY - top) / span));
        const p = Math.min(1, Math.max(0, (raw - HOLD) / (1 - 2 * HOLD)));
        const next = Math.min(STRIPS.length - 1, Math.floor(p * STRIPS.length));
        if (next !== openRef.current) {
          openRef.current = next;
          setOpen(next);
        }
      } else if (root.current) {
        if (Math.abs(window.scrollY - tapLock.current) < window.innerHeight * 0.33) {
          raf = requestAnimationFrame(loop);
          return;
        }
        const mid = window.innerHeight * 0.55;
        const nodes = [...root.current.querySelectorAll<HTMLElement>("[data-strip]")];
        let best = 0;
        let bestDist = Infinity;
        nodes.forEach((n, i) => {
          const r = n.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - mid);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        if (best !== openRef.current) {
          openRef.current = best;
          setOpen(best);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section className="strips-pin strips-sec" id="dining" ref={pin}>
      <div className="strips-sticky">
        <p className="eyebrow">{t("foodDrinks")}</p>
        <h2>{t("diningTitle")}</h2>
        <p className="lede">{t("diningLede")}</p>
        <div className="strips" ref={root}>
          {STRIPS.map((s, i) => (
            <button
              key={s.id}
              data-strip
              className={`strip ${open === i ? "on" : ""}`}
              style={{ backgroundImage: `url(${s.image})` }}
              onMouseEnter={() => {
                if (window.innerWidth > 980) {
                  openRef.current = i;
                  setOpen(i);
                }
              }}
              onClick={() => {
                openRef.current = i;
                setOpen(i);
                tapLock.current = window.scrollY;
              }}
            >
              <span className="strip-copy">{line(lang, s.copy)}</span>
              <span className="strip-label">{line(lang, s.label)}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
