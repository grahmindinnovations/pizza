"use client";

import { SITE, line } from "@/data/content";
import { useLang } from "./Language";

export default function Ticker() {
  const { lang } = useLang();
  const items = [...SITE.ticker, ...SITE.ticker];
  return (
    <div className="ticker" aria-hidden>
      <div className="ticker-track">
        {items.map((item, i) => (
          <span key={i}>✦ {line(lang, item)}</span>
        ))}
      </div>
    </div>
  );
}
