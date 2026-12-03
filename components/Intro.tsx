"use client";

import { useEffect, useRef, useState } from "react";
import { isPhone } from "@/lib/phone";

export default function Intro() {
  const mark = useRef<HTMLImageElement>(null);
  const [gone, setGone] = useState(false);
  const [phase, setPhase] = useState<"spin" | "fly">("spin");

  useEffect(() => {
    const root = document.documentElement;
    if (isPhone()) {
      root.classList.add("intro-done");
      return;
    }
    root.classList.remove("intro-done", "intro-landing");
    root.classList.add("introing");
    document.body.style.overflow = "hidden";

    const finish = () => {
      root.classList.remove("introing", "intro-landing");
      root.classList.add("intro-done");
      document.body.style.overflow = "";
      setGone(true);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    const spinMs = 2000;
    const flyMs = 1200;

    const tSpin = window.setTimeout(() => {
      const logo = mark.current;
      const slot = document.getElementById("nav-logo");
      if (!logo || !slot) {
        finish();
        return;
      }
      root.classList.add("intro-landing");
      const from = logo.getBoundingClientRect();
      const to = slot.getBoundingClientRect();
      logo.style.setProperty("--fx", `${to.left + to.width / 2 - (from.left + from.width / 2)}px`);
      logo.style.setProperty("--fy", `${to.top + to.height / 2 - (from.top + from.height / 2)}px`);
      logo.style.setProperty("--fs", String(Math.max(0.12, to.width / from.width)));
      setPhase("fly");
    }, spinMs);

    const tDone = window.setTimeout(finish, spinMs + flyMs);

    return () => {
      clearTimeout(tSpin);
      clearTimeout(tDone);
    };
  }, []);

  if (gone) return null;

  return (
    <>
      <div className={`intro-veil ${phase === "fly" ? "is-out" : ""}`} aria-hidden />
      <img
        ref={mark}
        className={`intro-logo ${phase === "fly" ? "is-fly" : "is-spin"}`}
        src="/images/brand/logo.svg"
        alt=""
        width={280}
        height={280}
      />
    </>
  );
}
