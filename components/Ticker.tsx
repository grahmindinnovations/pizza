import { SITE } from "@/data/content";

export default function Ticker() {
  const items = [...SITE.ticker, ...SITE.ticker];
  return (
    <div className="ticker" aria-hidden>
      <div className="ticker-track">
        {items.map((t, i) => (
          <span key={i}>✦ {t}</span>
        ))}
      </div>
    </div>
  );
}
