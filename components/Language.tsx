"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

export type Lang = "de" | "en";

const COPY = {
  de: {
    home: "Home",
    drinks: "Drinks",
    menu: "Menü",
    kitchen: "Küche",
    route: "Route",
    table: "Tisch",
    viewDish: "Gericht ansehen",
    openNow: "Geöffnet",
    closed: "Geschlossen",
    before: "Bevor du sitzt",
    comeHungry: "Komm hungrig.",
    comeLede: "Eine Pizza, etwa 30 cm, für den Tisch. Reinkommen oder Platz halten.",
    findTable: "Zum Tisch",
    reserve: "Tisch reservieren",
    fact1t: "48-Stunden-Teig",
    fact1: "Der Teig ruht zwei Tage. Das ist der Biss, kein Spruch.",
    fact2t: "Sesamkruste",
    fact2: "Sesam am Rand. Der Grund, wiederzukommen.",
    fact3t: "Halal",
    fact3: "Propersoße, Properkäse, und Fleisch, das zum Versprechen passt.",
    fact4t: "Später Ofen",
    fact4: "Donnerstag bis Samstag bleibt die Küche bis 1 Uhr offen.",
    kitchenEye: "Die Küche · Wilmersdorfer 159",
    kitchenTitle: "Klare Aromen, volles Feuer, ehrliche Zutaten",
    kitchenBody: "48-Stunden-Teig, Sesamkruste, Propersoße. Der Ofen in Charlottenburg läuft.",
    seeMenu: "Speisekarte ansehen →",
    flame: "01  Volle Flamme · live aus Charlottenburg",
    theBar: "Die Bar",
    delicious: "Lecker.",
    prevDrinks: "Vorherige Getränke",
    nextDrinks: "Nächste Getränke",
    bookTitle: "Tisch reservieren.",
    date: "Datum",
    time: "Uhrzeit",
    place: "Platz",
    phone: "Telefon",
    askTable: "Tisch anfragen",
    yourTable: "Dein Tisch",
    guest: "Gast",
    guests: "Gäste",
    requested: "ANGEFRAGT",
    visit: "Besuch",
    maps: "Google Maps →",
    menuLink: "Speisekarte",
    beforeLink: "Bevor du kommst",
    reserveLink: "Reservieren",
    priceNote: "Preise der deutschen Speisekarte (ca. 30 cm). Abbildungen Serviervorschläge.",
    pizzaLine: "Pizza, Karte, Tisch.",
    doughLine: "48-Stunden-Teig, Sesamkruste.",
    popular: "Beliebt",
    fullMenu: "Ganze Karte",
    menuHead: "Speisekarte",
    deals: "Angebote",
    drinksHead: "Getränke",
    mapsRoute: "Route in Google Maps",
    card: "Karte",
    hours: ["Mo–Mi 10–23", "Do–Sa 10–01", "So 10–23"],
    zones: ["Fensterfront", "Theke", "Saal", "Late table"],
    days: ["So.", "Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa."],
    daysLong: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
    months: ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."],
    monthsLong: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
    langLabel: "Sprache",
    heroHint: "Scrollen oder den Tisch ziehen · Gericht antippen, um hineinzusehen",
    close: "Schließen",
    back: "Zurück",
    next: "Weiter",
    theMenu: "Die Karte",
    openThe: "Öffne das",
    bookWord: "Buch",
    welcome: "Willkommen",
    welcomeBody: "48-Stunden-Teig, Sesamkruste, Propersoße. Wilmersdorfer Str. 159.",
    ovenMarquee: "Ofen & Teig · Sesam · Feuer · Dampf · Proper · ",
    twoStations: "Zwei Stationen.",
    oneKitchen: "Eine Küche.",
    ovenBody: "Teig 48 Stunden. Ofen auf voller Flamme.",
    reserveArrow: "Tisch reservieren →",
    oven: "Ofen",
    dough: "Teig",
    foodDrinks: "Essen & Trinken",
    diningTitle: "Essen bei Proper",
    diningLede: "Eine klare Karte: Sesamkruste, Propersoße, 48 Stunden Teig — gebaut für Charlottenburg.",
    nightsEye: "Diese Woche in Charlottenburg",
    nightsTitle: "Jeder Abend hat eine Stimmung.",
    whenWord: "Wann",
    save: "Spare",
    name: "Name",
    preorder: "Vorbestellung",
    veg: "Veg",
    categories: "Kategorien",
    quickNav: "Schnellzugriff",
  },
  en: {
    home: "Home",
    drinks: "Drinks",
    menu: "Menu",
    kitchen: "Kitchen",
    route: "Route",
    table: "Table",
    viewDish: "View the dish",
    openNow: "Open now",
    closed: "Closed",
    before: "Before you sit",
    comeHungry: "Come hungry.",
    comeLede: "One pie, about 30cm, baked for the table. Walk in, or hold a seat.",
    findTable: "Find the table",
    reserve: "Reserve a table",
    fact1t: "48-hour dough",
    fact1: "The dough rests for two days. That’s the bite, not a slogan.",
    fact2t: "Sesame crust",
    fact2: "Sesame on the rim. The part people come back for.",
    fact3t: "Halal",
    fact3: "Proper sauce, Proper cheese, and meat that matches the promise.",
    fact4t: "Late oven",
    fact4: "Thursday to Saturday the kitchen stays open until 1.",
    kitchenEye: "The kitchen · Wilmersdorfer 159",
    kitchenTitle: "Clean flavours, fierce fire, honest ingredients",
    kitchenBody: "48-hour dough, sesame crust, Proper sauce. The Charlottenburg oven is on.",
    seeMenu: "See the menu →",
    flame: "01  Full flame · live from Charlottenburg",
    theBar: "The bar",
    delicious: "Delicious.",
    prevDrinks: "Previous drinks",
    nextDrinks: "Next drinks",
    bookTitle: "Book a table.",
    date: "Date",
    time: "Time",
    place: "Seat",
    phone: "Phone",
    askTable: "Request a table",
    yourTable: "Your table",
    guest: "guest",
    guests: "guests",
    requested: "REQUESTED",
    visit: "Visit",
    maps: "Google Maps →",
    menuLink: "Menu",
    beforeLink: "Before you come",
    reserveLink: "Reserve",
    priceNote: "Prices from the German menu (about 30cm). Photos are serving suggestions.",
    pizzaLine: "Pizza, menu, table.",
    doughLine: "48-hour dough, sesame crust.",
    popular: "Popular",
    fullMenu: "Full menu",
    menuHead: "Menu",
    deals: "Offers",
    drinksHead: "Drinks",
    mapsRoute: "Route in Google Maps",
    card: "Menu",
    hours: ["Mon–Wed 10–23", "Thu–Sat 10–01", "Sun 10–23"],
    zones: ["Window", "Counter", "Dining room", "Late table"],
    days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    daysLong: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    monthsLong: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    langLabel: "Language",
    heroHint: "Scroll or drag the table · Tap the dish to see what’s inside",
    close: "Close",
    back: "Back",
    next: "Next",
    theMenu: "The menu",
    openThe: "Open the",
    bookWord: "book",
    welcome: "Welcome",
    welcomeBody: "48-hour dough, sesame crust, Proper sauce. Wilmersdorfer Str. 159.",
    ovenMarquee: "Oven & dough · Sesame · Fire · Steam · Proper · ",
    twoStations: "Two stations.",
    oneKitchen: "One kitchen.",
    ovenBody: "Dough for 48 hours. Oven at full flame.",
    reserveArrow: "Reserve a table →",
    oven: "Oven",
    dough: "Dough",
    foodDrinks: "Food & drinks",
    diningTitle: "Dining at Proper",
    diningLede: "A clear menu: sesame crust, Proper sauce, 48-hour dough — built for Charlottenburg.",
    nightsEye: "This week in Charlottenburg",
    nightsTitle: "Every night has a mood.",
    whenWord: "When",
    save: "Save",
    name: "Name",
    preorder: "Pre-order",
    veg: "Veg",
    categories: "Categories",
    quickNav: "Shortcuts",
  },
} as const;

export type CopyKey = keyof typeof COPY.de;

type ListKey = "hours" | "zones" | "days" | "daysLong" | "months" | "monthsLong";

type Ctx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: Exclude<CopyKey, ListKey>) => string;
  list: (key: ListKey) => readonly string[];
};

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("de");

  useEffect(() => {
    const saved = window.localStorage.getItem("pp-lang");
    if (saved === "en" || saved === "de") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem("pp-lang", next);
  };

  const t = (key: Exclude<CopyKey, ListKey>) => COPY[lang][key] as string;
  const list = (key: ListKey) => COPY[lang][key];

  return <LanguageContext.Provider value={{ lang, setLang, t, list }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang");
  return ctx;
}

export function LangSelect() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [open]);

  const pick = (next: Lang) => {
    setLang(next);
    setOpen(false);
  };

  return (
    <div className="lang" ref={root}>
      <button
        type="button"
        className="lang-btn"
        aria-label={t("langLabel")}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
      >
        {lang === "de" ? "DE" : "EN"}
        <span aria-hidden>▾</span>
      </button>
      {open ? (
        <ul className="lang-menu" role="listbox">
          <li>
            <button type="button" role="option" aria-selected={lang === "de"} onClick={() => pick("de")}>
              Deutsch
            </button>
          </li>
          <li>
            <button type="button" role="option" aria-selected={lang === "en"} onClick={() => pick("en")}>
              English
            </button>
          </li>
        </ul>
      ) : null}
    </div>
  );
}
