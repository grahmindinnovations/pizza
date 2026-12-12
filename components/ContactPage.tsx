"use client";

import { FormEvent, useState } from "react";
import { SITE } from "@/data/content";
import { LanguageProvider, LangSelect, useLang } from "./Language";
import Footer from "./Footer";
import Nav from "./Nav";

function ContactScreen() {
  const { t, list } = useLang();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(result?.error || "Could not send message");
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <Nav />
      <main className="contact-page">
        <section className="contact-hero">
          <div className="contact-hero-copy">
            <p className="contact-eyebrow">{t("contactEyebrow")}</p>
            <h1>{t("contactTitle")}</h1>
            <p className="contact-lede">{t("contactBody")}</p>
          </div>
          <div className="contact-hero-mark" aria-hidden="true">
            <img src="/images/brand/logo.svg" alt="" />
          </div>
        </section>

        <section className="contact-content">
          <div className="contact-form-card">
            <form onSubmit={submit}>
              <div className="contact-fields">
                <label>
                  <span>{t("name")}</span>
                  <input name="name" type="text" autoComplete="name" required />
                </label>
                <label>
                  <span>{t("email")}</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label className="contact-wide">
                  <span>{t("subject")}</span>
                  <input name="subject" type="text" required />
                </label>
                <label className="contact-wide">
                  <span>{t("message")}</span>
                  <textarea name="message" rows={7} required />
                </label>
              </div>
              <button className="btn btn-crimson contact-submit" type="submit" disabled={status === "sending"}>
                {status === "sending" ? t("sending") : t("sendMessage")} <span className="arrow">→</span>
              </button>
              {status === "sent" ? <p className="contact-success" role="status">{t("messageSent")}</p> : null}
              {status === "error" ? <p className="contact-success contact-error" role="alert">{t("messageError")}</p> : null}
            </form>
          </div>

          <aside className="contact-details">
            <div>
              <p className="contact-label">{t("findUs")}</p>
              <h2>{SITE.address}</h2>
              <p>{SITE.postal}</p>
              <a
                className="contact-directions"
                href={SITE.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                {t("getDirections")} <span>↗</span>
              </a>
            </div>
            <div className="contact-hours">
              <p className="contact-label">{t("openingHours")}</p>
              {list("hours").map((hours) => (
                <p key={hours}>{hours}</p>
              ))}
            </div>
            <p className="contact-reservation">{t("reservationNote")}</p>
          </aside>
        </section>

        <a
          className="contact-location"
          href={SITE.mapsUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={t("getDirections")}
        >
          <img src="/images/venue/dining.jpg" alt="" />
          <div>
            <span>{t("findUs")}</span>
            <strong>{SITE.address}</strong>
          </div>
          <b>↗</b>
        </a>
      </main>
      <Footer />
    </>
  );
}

export default function ContactPage() {
  return (
    <LanguageProvider>
      <ContactScreen />
    </LanguageProvider>
  );
}
