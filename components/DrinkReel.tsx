"use client";

import { useEffect, useRef, useState } from "react";
import { DRINKS } from "@/data/content";
import JellyRibbon from "./JellyRibbon";

const WORDS = ["Wildly", "Seriously", "Deliciously"];

export default function DrinkReel() {
  const pin = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLElement>(null);
  const idxEl = useRef<HTMLSpanElement>(null);
  const x = useRef(0);
  const [word, setWord] = useState(0);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const w = WORDS[word];
    const t = setTimeout(() => {
      if (!deleting) {
        if (typed.length < w.length) setTyped(w.slice(0, typed.length + 1));
        else setTimeout(() => setDeleting(true), 900);
      } else if (typed.length > 0) {
        setTyped(typed.slice(0, -1));
      } else {
        setDeleting(false);
        setWord((word + 1) % WORDS.length);
      }
    }, deleting ? 40 : 70);
    return () => clearTimeout(t);
  }, [typed, deleting, word]);

  useEffect(() => {
    let raf = 0;
    let top = 0;
    let span = 1;
    let lastIdx = -1;
    const HOLD = 0.08;
    const measure = () => {
      if (!pin.current || !track.current) return;
      const r = pin.current.getBoundingClientRect();
      top = window.scrollY + r.top;
      span = Math.max(1, pin.current.offsetHeight - window.innerHeight);
    };
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize);

    const loop = () => {
      if (!pin.current || !track.current) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const box = pin.current.getBoundingClientRect();
      if (box.bottom < -240 || box.top > window.innerHeight + 240) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const maxX = Math.max(0, track.current.scrollWidth - window.innerWidth + 80);
      const raw = Math.min(1, Math.max(0, (window.scrollY - top) / span));
      const p = Math.min(1, Math.max(0, (raw - HOLD) / (1 - 2 * HOLD)));
      const target = -p * maxX;
      x.current += (target - x.current) * 0.1;
      const wobble = (target - x.current) * 0.04;
      track.current.style.transform = `translate3d(${x.current}px,0,0)`;
      track.current.querySelectorAll<HTMLElement>(".drink-card").forEach((c) => {
        c.style.transform = `rotate(${wobble}deg)`;
      });
      if (meter.current) meter.current.style.width = `${p * 100}%`;
      const idx = Math.min(DRINKS.length, Math.max(1, Math.round(p * (DRINKS.length - 1)) + 1));
      if (idx !== lastIdx && idxEl.current) {
        lastIdx = idx;
        idxEl.current.textContent = String(idx).padStart(2, "0");
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="reel-pin" id="drinks" ref={pin}>
      <div className="reel-sticky">
        <JellyRibbon />
        <div className="reel-head">
          <h2>
            <span>{typed}</span>
            <em> / Delicious.</em>
          </h2>
        </div>
        <div className="reel-track" ref={track}>
          {DRINKS.map((d) => (
            <article
              key={d.id}
              className="drink-card"
              style={{ backgroundImage: `url(${d.image})` }}
            >
              <span className="num">{d.n}</span>
              <h3>{d.name}</h3>
            </article>
          ))}
        </div>
        <div className="reel-bar">
          SCROLL
          <div className="meter">
            <i ref={meter} />
          </div>
          <span ref={idxEl}>01</span>
          <span> / {String(DRINKS.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
