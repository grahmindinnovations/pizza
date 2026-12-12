"use client";

import { useMemo, useState } from "react";
import { SITE, ZONES } from "@/data/content";
import { useLang } from "./Language";
import { useOrder } from "./OrderContext";

const TIMES = ["11:00", "12:30", "14:00", "17:00", "18:30", "20:00", "21:30", "23:00"];

function comingDays() {
  const out: { d: Date; closed: boolean }[] = [];
  const now = new Date();
  for (let i = 0; i < 10; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    d.setHours(0, 0, 0, 0);
    out.push({ d, closed: false });
  }
  return out;
}

function shortDate(d: Date, days: readonly string[], months: readonly string[]) {
  return `${days[d.getDay()]} ${d.getDate()}. ${months[d.getMonth()]}`;
}

function longDate(d: Date, days: readonly string[], months: readonly string[]) {
  return `${days[d.getDay()]}, ${d.getDate()}. ${months[d.getMonth()]}`;
}

export default function Booking({ id = "book" }: { id?: string }) {
  const range = useMemo(comingDays, []);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState("18:30");
  const [zone, setZone] = useState(ZONES[0].id);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ok, setOk] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const { t, list } = useLang();
  const { preorderNote, total, count } = useOrder();
  const dayNames = list("days");
  const daysLong = list("daysLong");
  const months = list("months");
  const monthsLong = list("monthsLong");
  const zones = list("zones");
  const picked = range[day];
  const zoneName = ZONES.find((z) => z.id === zone)?.name ?? "";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    if (status === "sending") return;
    setStatus("sending");

    const preorder =
      count > 0
        ? `${count} items · ${total.toLocaleString("de-DE", { style: "currency", currency: "EUR"})}`
        : "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "reservation",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          date: longDate(picked.d, daysLong, monthsLong),
          time,
          zone: zones[ZONES.findIndex((z) => z.id === zone)] ?? zoneName,
          guests,
          preorder,
        }),
      });

      if (!response.ok) throw new Error("Reservation mail failed");
      setOk(true);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="booking" id={id}>
      <div className="book-card">
        <form className="book-form" onSubmit={submit}>
          <p className="eyebrow">Wilmersdorfer Str. 159</p>
          <h2>{t("bookTitle")}</h2>
          {preorderNote ? (
            <p style={{ marginTop: 8, color: "var(--crimson)", fontWeight: 700 }}>{preorderNote}</p>
          ) : null}
          <p className="eyebrow" style={{ marginTop: 18 }}>{t("date")}</p>
          <div className="chips-row">
            {range.map((x, i) => (
              <button
                type="button"
                key={i}
                className={`chip-btn ${day === i ? "on" : ""}`}
                onClick={() => setDay(i)}
              >
                {shortDate(x.d, dayNames, months)}
              </button>
            ))}
          </div>
          <p className="eyebrow">{t("time")}</p>
          <div className="chips-row">
            {TIMES.map((t) => (
              <button
                type="button"
                key={t}
                className={`chip-btn ${time === t ? "on" : ""}`}
                onClick={() => setTime(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <p className="eyebrow">{t("place")}</p>
          <div className="zones">
            {ZONES.map((z, i) => (
              <button
                type="button"
                key={z.id}
                className={`zone ${zone === z.id ? "on" : ""}`}
                onClick={() => setZone(z.id)}
              >
                <div className="ph" style={{ backgroundImage: `url(${z.photo})` }} />
                <span>{zones[i] ?? z.name}</span>
              </button>
            ))}
          </div>
          <div className="fields">
            <input placeholder={t("name")} value={name} onChange={(e) => setName(e.target.value)} required />
            <input placeholder={t("email")} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input placeholder={t("phone")} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            <div className="stepper">
              <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))}>–</button>
              <b>{guests}</b>
              <button type="button" onClick={() => setGuests(Math.min(20, guests + 1))}>+</button>
            </div>
          </div>
          <button className="btn btn-yellow" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "..." : t("askTable")} <span className="arrow">→</span>
          </button>
          {status === "error" ? (
            <p className="reservation-error" role="alert">
              {t("messageError")}
            </p>
          ) : null}
        </form>
        <aside
          className="book-side"
          style={{ backgroundImage: "url(/images/venue/maps-01.jpg)" }}
        >
          <div className="live-ticket">
            <span className={`stamp ${ok ? "show" : ""}`}>{t("requested")}</span>
            <h4>{t("yourTable")}</h4>
            <p>
              <span>{longDate(picked.d, daysLong, monthsLong)}</span>
              <br />
              <span>
                {time} · {guests} {guests === 1 ? t("guest") : t("guests")} · {zones[ZONES.findIndex((z) => z.id === zone)] ?? zoneName}
              </span>
            </p>
            <p style={{ marginTop: 8, fontSize: 13, color: "var(--muted)" }}>
              <span>
                {SITE.address}, {SITE.postal}
              </span>
              {count > 0 ? (
                <span>
                  <br />
                  {t("preorder")} {count} ·{" "}
                  {total.toLocaleString("de-DE", { style: "currency", currency: "EUR" })}
                </span>
              ) : null}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
