"use client";

import { useEffect, useRef, useState } from "react";

export default function OvenDough() {
  const [held, setHeld] = useState(false);
  const heldRef = useRef(false);
  const cutRef = useRef(52);
  const box = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);

  const applyCut = (n: number) => {
    cutRef.current = n;
    if (box.current) box.current.style.setProperty("--cut", `${n}%`);
    if (handle.current) handle.current.style.left = `${n}%`;
  };

  useEffect(() => {
    if (held) return;
    let dir = 1;
    let c = cutRef.current;
    const t = setInterval(() => {
      c += dir * 0.25;
      if (c > 72 || c < 32) dir *= -1;
      applyCut(c);
    }, 30);
    return () => clearInterval(t);
  }, [held]);

  const setFromEvent = (clientX: number) => {
    if (!box.current) return;
    const r = box.current.getBoundingClientRect();
    applyCut(((clientX - r.left) / r.width) * 100);
  };

  return (
    <section className="wipe-sec" id="oven">
      <div className="marquee">Ofen & Teig · Sesam · Fire · Steam · Proper · </div>
      <div
        className="wipe"
        ref={box}
        style={{ ["--cut" as string]: "52%" }}
        onPointerDown={(e) => {
          heldRef.current = true;
          setHeld(true);
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          setFromEvent(e.clientX);
        }}
        onPointerMove={(e) => heldRef.current && setFromEvent(e.clientX)}
        onPointerUp={() => {
          heldRef.current = false;
          setHeld(false);
        }}
      >
        <div
          className="wipe-layer wipe-right"
          style={{ backgroundImage: "url(/images/venue/hands-dough.jpg)" }}
        />
        <div
          className="wipe-layer wipe-left"
          style={{ backgroundImage: "url(/images/venue/oven-fire.jpg)" }}
        />
        <div className="wipe-cta">
          <h3>
            Two stations.<br />One kitchen.
          </h3>
          <p style={{ margin: "6px 0 14px" }}>Teig 48 Stunden. Ofen auf voller Flamme.</p>
          <a className="btn btn-yellow" href="#book">Tisch reservieren →</a>
        </div>
        <span className="wipe-label l">Ofen</span>
        <span className="wipe-label r">Teig</span>
        <div className="wipe-handle" ref={handle} style={{ left: "52%" }}>
          <i>↔</i>
        </div>
      </div>
    </section>
  );
}
