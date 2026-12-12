"use client";

import { SITE } from "@/data/content";
import { LanguageProvider, useLang } from "./Language";
import Nav from "./Nav";
import Footer from "./Footer";

function ImpressumScreen() {
  const { t } = useLang();

  return (
    <>
      <Nav />
      <main className="legal-page">
        <section className="legal-hero">
          <p className="legal-eyebrow">{t("legalNotice")}</p>
          <h1>{t("impressum")}</h1>
        </section>

        <article className="legal-card">
          <section>
            <h2>{t("provider")}</h2>
            <address>
              <strong>Proper Pizza Germany GmbH</strong>
              <br />
              {SITE.address}
              <br />
              {SITE.postal}
              <br />
              Deutschland
            </address>
          </section>

          <section>
            <h2>{t("representedBy")}</h2>
            <p>Liridona Islami und Burim Burimi</p>
          </section>

          <section>
            <h2>{t("commercialRegister")}</h2>
            <p>
              Registergericht: Amtsgericht Charlottenburg
              <br />
              Registernummer: HRB 293411 B
            </p>
          </section>

          <section>
            <h2>{t("contactInfo")}</h2>
            <p>
              E-Mail: <a href="mailto:info@properpizzaberlin.de">info@properpizzaberlin.de</a>
              <br />
              Telefon: <a href="tel:+4915788116155">+49 1578 8116155</a>
              <br />
              <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">
                {SITE.address}, {SITE.postal}
              </a>
            </p>
          </section>

          <section>
            <h2>{t("responsibility")}</h2>
            <p>
              Proper Pizza Germany GmbH
              <br />
              Liridona Islami und Burim Burimi
              <br />
              {SITE.address}
              <br />
              {SITE.postal}
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}

export default function ImpressumPage() {
  return (
    <LanguageProvider>
      <ImpressumScreen />
    </LanguageProvider>
  );
}
