"use client";

import { useMemo, useState } from "react";
import { SITE, ZONES } from "@/data/content";
import { useOrder } from "./OrderContext";

const TIMES = ["11:00", "12:30", "14:00", "17:00", "18:30", "20:00", "21:30", "23:00"];
const WEEKDAYS = ["So.", "Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa."];
const WEEKDAYS_LONG = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
const MONTHS = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."];
const MONTHS_LONG = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

function days() {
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

function shortDate(d: Date) {
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()}. ${MONTHS[d.getMonth()]}`;
}

function longDate(d: Date) {
  return `${WEEKDAYS_LONG[d.getDay()]}, ${d.getDate()}. ${MONTHS_LONG[d.getMonth()]}`;
}

export default function Booking() {
  const range = useMemo(days, []);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState("18:30");
  const [zone, setZone] = useState(ZONES[0].id);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [ok, setOk] = useState(false);
  const { preorderNote, total, count } = useOrder();
  const picked = range[day];
  const zoneName = ZONES.find((z) => z.id === zone)?.name ?? "";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setOk(true);
  };

  return (
    <section className="booking" id="book">
      <div className="book-card">
        <form className="book-form" onSubmit={submit}>
          <p className="eyebrow">Wilmersdorfer Str. 159</p>
          <h2>Book a table.</h2>
          {preorderNote ? (
            <p style={{ marginTop: 8, color: "var(--crimson)", fontWeight: 700 }}>{preorderNote}</p>
          ) : null}
          <p className="eyebrow" style={{ marginTop: 18 }}>Datum</p>
          <div className="chips-row">
            {range.map((x, i) => (
              <button
                type="button"
                key={i}
                className={`chip-btn ${day === i ? "on" : ""}`}
                onClick={() => setDay(i)}
              >
                {shortDate(x.d)}
              </button>
            ))}
          </div>
          <p className="eyebrow">Uhrzeit</p>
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
          <p className="eyebrow">Platz</p>
          <div className="zones">
            {ZONES.map((z) => (
              <button
                type="button"
                key={z.id}
                className={`zone ${zone === z.id ? "on" : ""}`}
                onClick={() => setZone(z.id)}
              >
                <div className="ph" style={{ backgroundImage: `url(${z.photo})` }} />
                <span>{z.name}</span>
              </button>
            ))}
          </div>
          <div className="fields">
            <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input placeholder="Telefon" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            <div className="stepper">
              <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))}>–</button>
              <b>{guests}</b>
              <button type="button" onClick={() => setGuests(Math.min(20, guests + 1))}>+</button>
            </div>
          </div>
          <button className="btn btn-yellow" type="submit">
            Tisch anfragen <span className="arrow">→</span>
          </button>
        </form>
        <aside
          className="book-side"
          style={{ backgroundImage: "url(/images/venue/maps-01.jpg)" }}
        >
          <div className="live-ticket">
            <span className={`stamp ${ok ? "show" : ""}`}>ANGEFRAGT</span>
            <h4>Your table</h4>
            <p>
              <span>{longDate(picked.d)}</span>
              <br />
              <span>
                {time} · {guests} {guests === 1 ? "Gast" : "Gäste"} · {zoneName}
              </span>
            </p>
            <p style={{ marginTop: 8, fontSize: 13, color: "var(--muted)" }}>
              <span>
                {SITE.address}, {SITE.postal}
              </span>
              {count > 0 ? (
                <span>
                  <br />
                  Vorbestellung {count} ·{" "}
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
