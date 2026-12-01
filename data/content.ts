export type Category =
  | "klassiker"
  | "specials"
  | "patata"
  | "gourmet"
  | "suess";

export type Pizza = {
  id: string;
  name: string;
  nameDe?: string;
  category: Category;
  price: number;
  desc: string;
  descDe: string;
  ingredients: string;
  veg?: boolean;
  image: string;
  signature?: boolean;
};

export const SITE = {
  name: "Proper Pizza",
  tagline: "Berlin · Charlottenburg",
  line: "It's not just pizza, it's Proper Pizza.",
  address: "Wilmersdorfer Str. 159",
  postal: "10585 Berlin",
  plusCode: "G883+CX Berlin",
  mapsUrl:
    "https://www.google.com/maps/place/Proper+Pizza/@52.5160527,13.3049102,17z",
  lat: 52.5160527,
  lng: 13.3049102,
  hours: [
    { days: [1, 2, 3], open: "10:00", close: "23:00", label: "Mo–Mi 10–23" },
    { days: [4, 5, 6], open: "10:00", close: "01:00", label: "Do–Sa 10–01" },
    { days: [0], open: "10:00", close: "23:00", label: "So 10–23" },
  ] as { days: number[]; open: string; close: string; label: string }[],
  ticker: [
    "Wilmersdorfer Straße 159 · Charlottenburg",
    "48-Stunden-Teig · Sesamkruste",
    "Halal · Proper Sauce · Proper Käse",
    "Minis Combo ab 9,90 €",
    "Do–Sa geöffnet bis 1 Uhr",
    "Ofen an, Teig ruhend, Berlin hungrig",
  ],
};

export const PIZZAS: Pizza[] = [
  {
    id: "proper",
    name: "Proper Pizza",
    category: "klassiker",
    price: 9.5,
    desc: "The house pie. Proper sauce, Proper cheese, pepperoni, prosciutto, mushrooms, sesame crust.",
    descDe:
      "Die Hauspizza. Propersoße, Properkäse, Peperoni, Rinderschinken, Pilze, Sesamkruste.",
    ingredients: "Propersoße, Properkäse, Peperoni, Prosciutto, Pilze, Sesam",
    image: "/images/pizzas/proper.webp",
    signature: true,
  },
  {
    id: "margherita",
    name: "Margherita",
    category: "klassiker",
    price: 7.5,
    desc: "The quiet one. Proper sauce, Proper cheese, sesame. Nothing extra, nothing missing.",
    descDe: "Die Ruhige. Propersoße, Properkäse, Sesam. Nichts extra, nichts zu wenig.",
    ingredients: "Propersoße, Properkäse, Sesam",
    veg: true,
    image: "/images/pizzas/margherita.webp",
    signature: true,
  },
  {
    id: "pepperoni",
    name: "Pepperoni",
    category: "klassiker",
    price: 9.5,
    desc: "Beef pepperoni, mushrooms, Proper cheese, sesame. The weeknight legend.",
    descDe: "Rinderwurst, Pilze, Properkäse, Sesam. Die Legende für jeden Abend.",
    ingredients: "Propersoße, Properkäse, Rinderwurst, Pilze, Sesam",
    image: "/images/pizzas/pepperoni.webp",
    signature: true,
  },
  {
    id: "funghi",
    name: "Funghi Heaven",
    category: "klassiker",
    price: 8.0,
    desc: "Mushrooms over Proper sauce and cheese, sesame crust.",
    descDe: "Pilze auf Propersoße und Properkäse, Sesamkruste.",
    ingredients: "Propersoße, Properkäse, Pilze, Sesam",
    veg: true,
    image: "/images/pizzas/funghi.webp",
  },
  {
    id: "vegetarian",
    name: "Vegetarian",
    category: "klassiker",
    price: 8.5,
    desc: "Zucchini, aubergine, mushrooms, peppers — a full garden on sesame.",
    descDe: "Zucchini, Aubergine, Pilze, Paprika — der ganze Garten auf Sesam.",
    ingredients: "Propersoße, Properkäse, Zucchini, Aubergine, Pilze, Paprika, Sesam",
    veg: true,
    image: "/images/pizzas/vegetarian.webp",
  },
  {
    id: "prosciutto",
    name: "Prosciutto",
    category: "klassiker",
    price: 9.5,
    desc: "Beef ham, mushrooms, Proper cheese, sesame.",
    descDe: "Rinderschinken, Pilze, Properkäse, Sesam.",
    ingredients: "Propersoße, Properkäse, Rinderschinken, Pilze, Sesam",
    image: "/images/pizzas/prosciutto.webp",
  },
  {
    id: "macho",
    name: "Macho",
    category: "specials",
    price: 9.5,
    desc: "Chicken meatballs, Macho sauce swirl, spices, sesame. Loud on purpose.",
    descDe: "Hähnchenbällchen, Machosoße, Gewürze, Sesam. Laut, mit Absicht.",
    ingredients: "Propersoße, Properkäse, Machosoße, Hähnchenfleischbällchen, Gewürze, Sesam",
    image: "/images/pizzas/macho.webp",
    signature: true,
  },
  {
    id: "loca",
    name: "Loca",
    category: "specials",
    price: 9.5,
    desc: "Beef sausage and Loca sauce. A little wild, a lot of Proper.",
    descDe: "Rinderwurst und Locasoße. Ein bisschen wild, sehr Proper.",
    ingredients: "Propersoße, Properkäse, Rinderwurst, Locasoße, Sesam",
    image: "/images/pizzas/loca.webp",
  },
  {
    id: "bbq",
    name: "BBQ Chicken",
    category: "specials",
    price: 9.5,
    desc: "BBQ sauce, chicken meatballs, spices, sesame.",
    descDe: "BBQ-Soße, Hähnchenbällchen, Gewürze, Sesam.",
    ingredients: "Propersoße, Properkäse, BBQ-Soße, Hähnchenfleischbällchen, Gewürze, Sesam",
    image: "/images/pizzas/bbq.webp",
  },
  {
    id: "oriental",
    name: "Oriental",
    category: "specials",
    price: 9.5,
    desc: "Sucuk and egg on Proper sauce. Breakfast energy, dinner hours.",
    descDe: "Sucuk und Ei auf Propersoße. Frühstücksenergie, Abendstunden.",
    ingredients: "Propersoße, Properkäse, Sucuk, Ei, Sesam",
    image: "/images/pizzas/oriental.webp",
  },
  {
    id: "burger",
    name: "Cheeseburger",
    category: "specials",
    price: 9.5,
    desc: "Cheeseburger sauce, salad, beef ham, chicken balls, pickles, onion, tomato.",
    descDe:
      "Cheeseburgersoße, Eisbergsalat, Rinderschinken, Hähnchenbällchen, Gurken, Zwiebel, Tomate.",
    ingredients:
      "Properkäse, Cheeseburgersoße, Ketchup, Eisbergsalat, Rinderschinken, Hähnchenbällchen, rote Zwiebeln, Tomaten, Essiggurken, Sesam",
    image: "/images/pizzas/burger.webp",
  },
  {
    id: "patata",
    name: "Patata",
    category: "patata",
    price: 9.5,
    desc: "Chicken meatballs and potato wedges. Comfort, sliced.",
    descDe: "Hähnchenbällchen und Kartoffelecken. Comfort, in Stücken.",
    ingredients: "Propersoße, Properkäse, Hähnchenfleischbällchen, Kartoffelecken, Sesam",
    image: "/images/pizzas/patata.webp",
    signature: true,
  },
  {
    id: "patata-macho",
    name: "Patata Macho",
    category: "patata",
    price: 9.5,
    desc: "Patata, then Macho sauce. Twice as loud.",
    descDe: "Patata, dazu Machosoße. Doppelt so laut.",
    ingredients:
      "Propersoße, Properkäse, Machosoße, Hähnchenfleischbällchen, Kartoffelecken, Sesam",
    image: "/images/pizzas/patata-macho.webp",
  },
  {
    id: "patata-loca",
    name: "Patata Loca",
    category: "patata",
    price: 9.5,
    desc: "Potato wedges, chicken balls, Loca sauce.",
    descDe: "Kartoffelecken, Hähnchenbällchen, Locasoße.",
    ingredients:
      "Propersoße, Properkäse, Locasoße, Hähnchenfleischbällchen, Kartoffelecken, Sesam",
    image: "/images/pizzas/patata-loca.webp",
  },
  {
    id: "patata-bbq",
    name: "Patata BBQ",
    category: "patata",
    price: 9.5,
    desc: "Wedges, chicken, BBQ. Game-night pizza.",
    descDe: "Ecken, Hähnchen, BBQ. Die Pizza für den Spieltag.",
    ingredients:
      "Propersoße, Properkäse, BBQ-Soße, Hähnchenfleischbällchen, Kartoffelecken, Sesam",
    image: "/images/pizzas/patata-bbq.webp",
  },
  {
    id: "tartufo",
    name: "Tartufo",
    category: "gourmet",
    price: 12.5,
    desc: "White truffle cream, mushrooms, truffle oil, sesame. The quiet flex.",
    descDe: "Weiße Trüffelsoße, Pilze, Trüffelöl, Sesam. Der leise Flex.",
    ingredients: "Weiße Trüffelsoße, Propersoße, frische Pilze, Trüffelöl, Sesam",
    veg: true,
    image: "/images/pizzas/tartufo.webp",
    signature: true,
  },
  {
    id: "crudo",
    name: "Crudo Rucola",
    category: "gourmet",
    price: 9.5,
    desc: "Smoked beef fillet, rocket, tomato, parmesan. Dressed after the oven.",
    descDe: "Geräuchertes Rinderfilet, Rucola, Tomate, Parmesan. Nach dem Ofen angezogen.",
    ingredients:
      "Propersoße, Properkäse, geräuchertes Rinderfilet, Rucola, Tomaten, Parmesan, Sesam",
    image: "/images/pizzas/crudo.webp",
    signature: true,
  },
  {
    id: "four-cheese",
    name: "4 Cheeses",
    category: "gourmet",
    price: 9.5,
    desc: "Four-cheese sauce, mozzarella, parmesan, gorgonzola. A dairy argument, settled.",
    descDe: "Vier-Käse-Soße, Mozzarella, Parmesan, Gorgonzola. Die Käsefrage, geklärt.",
    ingredients: "4-Käse-Soße, Properkäse, Parmesan, Mozzarella, Gorgonzola, Sesam",
    veg: true,
    image: "/images/pizzas/four-cheese.webp",
    signature: true,
  },
  {
    id: "tuna",
    name: "Tuna",
    category: "gourmet",
    price: 9.5,
    desc: "Tuna on Proper sauce and cheese. Clean, salty, done.",
    descDe: "Thunfisch auf Propersoße und Käse. Klar, salzig, fertig.",
    ingredients: "Propersoße, Properkäse, Thunfisch, Sesam",
    image: "/images/pizzas/tuna.webp",
  },
  {
    id: "rucola",
    name: "Rucola",
    category: "gourmet",
    price: 9.5,
    desc: "Smoked beef, rocket, tomato, parmesan.",
    descDe: "Geräuchertes Rind, Rucola, Tomate, Parmesan.",
    ingredients:
      "Propersoße, Properkäse, geräuchertes Rinderfilet, Rucola, Tomaten, Parmesan, Sesam",
    image: "/images/pizzas/rucola.webp",
  },
  {
    id: "caprese",
    name: "Caprese",
    category: "suess",
    price: 6.9,
    desc: "Tomato, mozzarella, basil — the small Proper.",
    descDe: "Tomate, Mozzarella, Basilikum — die kleine Proper.",
    ingredients: "Propersoße, Mozzarella, Basilikum, Sesam",
    veg: true,
    image: "/images/pizzas/caprese.webp",
  },
  {
    id: "nutella",
    name: "Nutella Crunch",
    category: "suess",
    price: 8.5,
    desc: "Warm Nutella on sesame dough. Dessert that doesn't pretend to be anything else.",
    descDe: "Warme Nutella auf Sesamteig. Nachtisch, der nichts anderes sein will.",
    ingredients: "Nutella, Sesamteig",
    veg: true,
    image: "/images/pizzas/nutella.webp",
  },
];

export const SIGNATURE = PIZZAS.filter((p) => p.signature);

export const COMBOS = [
  {
    id: "minis",
    tag: "Chef's pick",
    title: "Proper Minis Combo",
    sub: "3 Mini-Pizzen + 3 Soßen · für 1–2",
    photo: "/images/pizzas/margherita.webp",
    old: 14.5,
    price: 9.9,
    rating: 4.9,
    votes: "2.1k",
    kind: "MINIS",
  },
  {
    id: "house",
    tag: "Signature",
    title: "House Proper Feast",
    sub: "Proper + Pepperoni + 2 Getränke",
    photo: "/images/pizzas/proper.webp",
    old: 28,
    price: 22.5,
    rating: 4.8,
    votes: "1.4k",
    kind: "HOUSE",
  },
  {
    id: "date",
    tag: "Date night",
    title: "Tartufo for two",
    sub: "Tartufo + Crudo + 2 Spritz",
    photo: "/images/pizzas/tartufo.webp",
    old: 36,
    price: 29,
    rating: 4.9,
    votes: "980",
    kind: "DATE",
  },
  {
    id: "group",
    tag: "Group",
    title: "Charlottenburg table",
    sub: "2× 40cm + Patata + 1,5l",
    photo: "/images/venue/friends.jpg",
    old: 52,
    price: 42,
    rating: 5.0,
    votes: "640",
    kind: "SHARING",
  },
];

export const STRIPS = [
  { id: "storefront", label: "Wilmersdorfer", image: "/images/venue/maps-01.jpg", copy: "Proper Pizza · Charlottenburg" },
  { id: "oven", label: "Der Ofen", image: "/images/venue/hands-dough.jpg", copy: "Steinofen, volle Hitze" },
  { id: "sesame", label: "Sesamkruste", image: "/images/pizzas/pepperoni.webp", copy: "Die Kruste, die uns ausmacht" },
  { id: "house", label: "House pie", image: "/images/pizzas/proper.webp", copy: "Proper Pizza" },
  { id: "slice", label: "Proper slice", image: "/images/venue/brand-circle.jpg", copy: "When the pizza is too good" },
  { id: "board", label: "Am Tisch", image: "/images/venue/pizza-board.jpg", copy: "Geteilt schmeckt's lauter" },
  { id: "marble", label: "Margherita", image: "/images/venue/oven-fire.jpg", copy: "Sauce, Käse, fertig" },
  { id: "night", label: "Late night", image: "/images/venue/restaurant-night.jpg", copy: "Do–Sa bis 1 Uhr" },
  { id: "berlin", label: "Berlin", image: "/images/venue/berlin.jpg", copy: "Charlottenburg isst Proper" },
];

export const DRINKS = [
  { id: "spritz", n: "01", name: "Aperol Spritz", image: "/images/drinks/spritz.jpg", blurb: "Prosecco, Aperol, soda. Terrace energy on Wilmersdorfer." },
  { id: "oldf", n: "02", name: "Proper Old Fashioned", image: "/images/drinks/cocktail.jpg", blurb: "Bourbon, sugar, orange oil. Slow drink, fast pizza." },
  { id: "limonata", n: "03", name: "Limonata", image: "/images/drinks/limonata.jpg", blurb: "Cold, bitter-sweet, sesame still on your fingers." },
  { id: "wine", n: "04", name: "Hauswein Rosso", image: "/images/drinks/wine.jpg", blurb: "A house red that knows what to do with pepperoni." },
  { id: "coffee", n: "05", name: "Espresso", image: "/images/drinks/coffee.jpg", blurb: "After the Tartufo. Short, dark, done." },
  { id: "cola", n: "06", name: "Proper Cola", image: "/images/drinks/cola.jpg", blurb: "Ice, glass, the classic next to Macho." },
  { id: "negroni", n: "07", name: "Negroni", image: "/images/drinks/cocktails.jpg", blurb: "Gin, vermouth, Campari. Charlottenburg after 10." },
  { id: "spritz2", n: "08", name: "Limoncello Sour", image: "/images/venue/plated.jpg", blurb: "Amalfi in a shaker, Berlin in the glass." },
];

export const OFFERS = [
  {
    kicker: "Proper Pizza · Berlin",
    title: "Proper Minis Combo",
    sub: "3 Mini-Pizzen + 3 Soßen",
    when: "Jeden Tag · ab 10 Uhr",
    save: "Save 30%",
    cta: "Jetzt bestellen",
    image: "/images/pizzas/margherita.webp",
  },
  {
    kicker: "Happy Hour",
    title: "Spritz & Slice",
    sub: "Aperol + beliebige 20cm",
    when: "Mo–Fr 15–18 Uhr",
    save: "11,90 €",
    cta: "Zur Bar",
    image: "/images/pizzas/pepperoni.webp",
  },
  {
    kicker: "Family",
    title: "60cm Proper",
    sub: "Die große für den Tisch",
    when: "Do–So ab 17 Uhr",
    save: "bis 21,50 €",
    cta: "Tisch decken",
    image: "/images/pizzas/proper.webp",
  },
];

export const NIGHTS = [
  {
    id: "opening",
    day: "NEU",
    title: "Grand Opening",
    tag: "Charlottenburg",
    when: "Wilmersdorfer Str. 159",
    copy: "Balloons still up. Ofen already loud. Berlin's Proper table is open.",
    image: "/images/venue/maps-01.jpg",
  },
  {
    id: "match",
    day: "SA",
    title: "Match Day",
    tag: "The lounge",
    when: "Samstag ab 15 Uhr",
    copy: "Patata on the table, cola in the glass, score on the wall.",
    image: "/images/venue/friends.jpg",
  },
  {
    id: "date",
    day: "FR",
    title: "Date Slice",
    tag: "Signature",
    when: "Freitag ab 19 Uhr",
    copy: "Tartufo, two spritz, the window on Wilmersdorfer.",
    image: "/images/venue/trattoria.jpg",
  },
  {
    id: "late",
    day: "DO–SA",
    title: "Late Oven",
    tag: "Weekends",
    when: "Bis 1 Uhr",
    copy: "The dough doesn't sleep. Neither does Charlottenburg.",
    image: "/images/venue/restaurant-night.jpg",
  },
  {
    id: "live",
    day: "FR",
    title: "Live Sets",
    tag: "Friday",
    when: "Freitag 21 Uhr",
    copy: "Low lights, sesame in the air, a playlist that doesn't rush you.",
    image: "/images/nights/concert.jpg",
  },
  {
    id: "family",
    day: "SO",
    title: "Family Sunday",
    tag: "Sunday",
    when: "Sonntag 12–18 Uhr",
    copy: "60cm in the middle. Kids, cousins, extra Loca sauce.",
    image: "/images/venue/table-spread.jpg",
  },
];

export const ZONES = [
  { id: "window", name: "Fensterfront", photo: "/images/venue/maps-01.jpg" },
  { id: "counter", name: "Theke", photo: "/images/venue/bar.jpg" },
  { id: "table", name: "Saal", photo: "/images/venue/dining.jpg" },
  { id: "night", name: "Late table", photo: "/images/venue/restaurant-night.jpg" },
];

export const BOOK_CHAPTERS = [
  { id: "cover", label: "Cover" },
  { id: "klassiker", label: "Klassiker" },
  { id: "specials", label: "Specials" },
  { id: "patata", label: "Patata" },
  { id: "gourmet", label: "Gourmet" },
  { id: "suess", label: "Süßes" },
];

export const CATEGORY_META: Record<
  Category,
  { title: string; kicker: string; photo: string; intro: string }
> = {
  klassiker: {
    title: "Klassiker",
    kicker: "Kapitel I",
    photo: "/images/venue/oven-fire.jpg",
    intro: "Sauce, Käse, Sesam. Der Proper-Grundton.",
  },
  specials: {
    title: "Specials",
    kicker: "Kapitel II",
    photo: "/images/pizzas/macho.webp",
    intro: "Macho, Loca, BBQ, Oriental — die lauten Seiten.",
  },
  patata: {
    title: "Patata",
    kicker: "Kapitel III",
    photo: "/images/pizzas/patata.webp",
    intro: "Kartoffelecken auf Pizza. Berlin hat verstanden.",
  },
  gourmet: {
    title: "Gourmet",
    kicker: "Kapitel IV",
    photo: "/images/pizzas/tartufo.webp",
    intro: "Trüffel, Crudo, vier Käse. Wenn es Proper sein soll.",
  },
  suess: {
    title: "Süßes",
    kicker: "Kapitel V",
    photo: "/images/pizzas/nutella.webp",
    intro: "Caprese zum Teilen. Nutella zum Schluss.",
  },
};

export function eur(n: number) {
  return n.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
}
