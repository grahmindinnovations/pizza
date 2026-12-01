"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { PIZZAS, type Pizza } from "@/data/content";

type Order = Record<string, number>;

type Ctx = {
  order: Order;
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  lines: { pizza: Pizza; qty: number; total: number }[];
  total: number;
  count: number;
  preorderNote: string;
};

const OrderContext = createContext<Ctx | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [order, setOrder] = useState<Order>({});

  const value = useMemo(() => {
    const add = (id: string) =>
      setOrder((o) => ({ ...o, [id]: (o[id] ?? 0) + 1 }));
    const remove = (id: string) =>
      setOrder((o) => {
        const next = { ...o, [id]: (o[id] ?? 0) - 1 };
        if (next[id] <= 0) delete next[id];
        return next;
      });
    const clear = () => setOrder({});
    const lines = Object.entries(order)
      .map(([id, qty]) => {
        const pizza = PIZZAS.find((p) => p.id === id);
        if (!pizza) return null;
        return { pizza, qty, total: qty * pizza.price };
      })
      .filter(Boolean) as Ctx["lines"];
    const total = lines.reduce((s, l) => s + l.total, 0);
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const preorderNote =
      count === 0
        ? ""
        : `Vorbestellung · ${total.toLocaleString("de-DE", { style: "currency", currency: "EUR" })} · ${count} ${count === 1 ? "Pizza" : "Pizzen"}`;
    return { order, add, remove, clear, lines, total, count, preorderNote };
  }, [order]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder");
  return ctx;
}
