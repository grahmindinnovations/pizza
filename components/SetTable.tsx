"use client";

import { useMemo, useState } from "react";
import { PIZZAS, eur, type Category } from "@/data/content";
import { useOrder } from "./OrderContext";

const TABS: { id: Category | "all"; label: string }[] = [
  { id: "klassiker", label: "Klassiker" },
  { id: "specials", label: "Specials" },
  { id: "patata", label: "Patata" },
  { id: "gourmet", label: "Gourmet" },
  { id: "suess", label: "Süßes" },
];

const SLOTS = [
  { top: "12%", left: "36%" },
  { top: "32%", left: "62%" },
  { top: "58%", left: "58%" },
  { top: "62%", left: "22%" },
  { top: "34%", left: "10%" },
  { top: "18%", left: "18%" },
];

export default function SetTable() {
  const [tab, setTab] = useState<Category | "all">("klassiker");
  const { add, remove, clear, lines, total, count, order } = useOrder();
  const list = useMemo(
    () => PIZZAS.filter((p) => (tab === "all" ? true : p.category === tab)),
    [tab]
  );

  return (
    <section className="set" id="table">
      <div className="set-table" aria-hidden>
        {lines.slice(0, SLOTS.length).map((l, i) => (
          <div key={l.pizza.id} className="set-spot" style={SLOTS[i]}>
            <img src={l.pizza.image} alt="" />
            {l.qty > 1 && <span className="badge">×{l.qty}</span>}
          </div>
        ))}
      </div>

      <h2>Set your own table</h2>
      <div>
        <div className="tabs">
          {TABS.map((t) => (
            <button key={t.id} className={`tab ${tab === t.id ? "on" : ""}`} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="dish-list">
          {list.map((p) => (
            <div className="dish-row" key={p.id}>
              <img src={p.image} alt="" />
              <div>
                <h4>
                  {p.name} {p.veg && <span title="vegetarisch">●</span>}
                </h4>
                <p>{p.descDe}</p>
              </div>
              <strong>{eur(p.price)}</strong>
              <button className="plus" onClick={() => add(p.id)} aria-label={`${p.name} hinzufügen`}>
                +
              </button>
            </div>
          ))}
        </div>
      </div>

      <aside className="ticket">
        <div className="ticket-head">
          <small>{count} ITEMS</small>
          <button className="clear" onClick={clear}>CLEAR TABLE</button>
        </div>
        <h3>Your table</h3>
        <div className="ticket-lines">
          {lines.length === 0 && <div>Noch nichts auf dem Tisch.</div>}
          {lines.map((l) => (
            <div key={l.pizza.id}>
              <span>
                {l.qty}× {l.pizza.name}
              </span>
              <span>
                {eur(l.total)}{" "}
                <button onClick={() => remove(l.pizza.id)} style={{ color: "#fff" }}>–</button>
              </span>
            </div>
          ))}
        </div>
        <div className="ticket-total">
          <span>Total</span>
          <b>{eur(total)}</b>
        </div>
        <a className="btn btn-yellow" href="#book" style={{ width: "100%", justifyContent: "center", marginTop: 14 }}>
          Mit Reservierung bestellen <span className="arrow">→</span>
        </a>
      </aside>
    </section>
  );
}
