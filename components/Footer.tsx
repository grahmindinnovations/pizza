"use client";

import { SITE, line } from "@/data/content";
import { useLang } from "./Language";

export default function Footer() {
  const { lang, t, list } = useLang();
  return (
    <footer className="site">
      <div>
        <img src="/images/brand/logo.svg" alt="" width={64} height={64} />
        <h3 style={{ marginTop: 12 }}>{SITE.name}</h3>
        <p>{line(lang, SITE.line)}</p>
        <p className="tiny">Proper Pizza Germany GmbH · Berlin</p>
      </div>
      <div>
        <h3>{t("visit")}</h3>
        <p>
          {SITE.address}
          <br />
          {SITE.postal}
        </p>
        <p style={{ marginTop: 8 }}>
          {list("hours").map((h) => (
            <span key={h}>
              {h}
              <br />
            </span>
          ))}
        </p>
        <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">
          {t("maps")}
        </a>
      </div>
      <div>
        <h3>{t("card")}</h3>
        <p>
          <a href="#menu">{t("menuLink")}</a>
          <br />
          <a href="#visit">{t("beforeLink")}</a>
          <br />
          <a href="#book">{t("reserveLink")}</a>
          <br />
          <a href="/contact">{t("contact")}</a>
          <br />
          <a href="/impressum">{t("impressum")}</a>
        </p>
        <p className="tiny">{t("priceNote")}</p>
      </div>
    </footer>
  );
}
