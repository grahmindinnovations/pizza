"use client";

import { SITE } from "@/data/content";
import { LanguageProvider, LangSelect, useLang } from "./Language";
import MenuCard from "./MenuCard";

function MenuScreen() {
  const { t } = useLang();

  return (
    <div className="qr-page">
      <header className="qr-bar">
        <img src="/images/brand/logo.svg" alt="" width={40} height={40} />
        <div>
          <strong>{SITE.name}</strong>
          <span>{t("menuHead")}</span>
        </div>
        <LangSelect />
      </header>
      <MenuCard />
      <p className="qr-note">{t("priceNote")}</p>
    </div>
  );
}

export default function MenuPage() {
  return (
    <LanguageProvider>
      <MenuScreen />
    </LanguageProvider>
  );
}
