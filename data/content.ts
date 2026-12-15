export type UILang = "de" | "en";
export type Bi = { de: string; en: string };

export function line(lang: UILang, text: Bi | string) {
  return typeof text === "string" ? text : text[lang];
}

export type Category =
  | "klassiker"
  | "specials"
  | "gourmet"
  | "suess"
  | "drinks";

export type Pizza = {
  id: string;
  name: string;
  nameDe?: string;
  category: Category;
  price: number;
  sizes?: [number, number, number, number];
  desc: string;
  descDe: string;
  ingredients: string;
  veg?: boolean;
  ingredientsEn: string;
  image: string;
  signature?: boolean;
};

export const SITE = {
  name: "Proper Pizza",
  tagline: "Berlin · Charlottenburg",
  line: {
    de: "Es ist nicht nur Pizza, es ist Proper Pizza.",
    en: "It's not just pizza, it's Proper Pizza.",
  },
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
    { de: "Wilmersdorfer Straße 159 · Charlottenburg", en: "Wilmersdorfer Straße 159 · Charlottenburg" },
    { de: "48-Stunden-Teig · Sesamkruste", en: "48-hour dough · sesame crust" },
    { de: "Halal · Proper Sauce · Proper Käse", en: "Halal · Proper sauce · Proper cheese" },
    { de: "Minis Combo ab 9,90 €", en: "Minis combo from €9.90" },
    { de: "Do–Sa geöffnet bis 1 Uhr", en: "Thu–Sat open until 1" },
    { de: "Ofen an, Teig ruhend, Berlin hungrig", en: "Oven on, dough resting, Berlin hungry" },
  ] as Bi[],
};

export const PIZZAS: Pizza[] = [
  {
    id: "proper",
    name: "Proper Pizza",
    category: "klassiker",
    price: 8.9,
    desc: "The house pie. Proper sauce, Proper cheese, pepperoni, prosciutto, mushrooms, sesame crust.",
    descDe:
      "Die Hauspizza. Propersoße, Properkäse, Peperoni, Rinderschinken, Pilze, Sesamkruste.",
    ingredients: "Propersoße, Properkäse, Peperoni, Prosciutto, Pilze, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, pepperoni, beef ham, mushrooms, sesame",
    image: "/images/pizzas/proper.webp",
    signature: true,
  },
  {
    id: "margherita",
    name: "Margherita",
    category: "klassiker",
    price: 6.9,
    desc: "The quiet one. Proper sauce, Proper cheese, sesame. Nothing extra, nothing missing.",
    descDe: "Die Ruhige. Propersoße, Properkäse, Sesam. Nichts extra, nichts zu wenig.",
    ingredients: "Propersoße, Properkäse, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, sesame",
    veg: true,
    image: "/images/pizzas/margherita.webp",
    signature: true,
  },
  {
    id: "pepperoni",
    name: "Pepperoni",
    category: "klassiker",
    price: 8.9,
    desc: "Beef pepperoni, mushrooms, Proper cheese, sesame. The weeknight legend.",
    descDe: "Rinderwurst, Pilze, Properkäse, Sesam. Die Legende für jeden Abend.",
    ingredients: "Propersoße, Properkäse, Rinderwurst, Pilze, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, beef sausage, mushrooms, sesame",
    image: "/images/pizzas/pepperoni.webp",
    signature: true,
  },
  {
    id: "funghi",
    name: "Funghi Heaven",
    category: "klassiker",
    price: 7.9,
    desc: "Mushrooms over Proper sauce and cheese, sesame crust.",
    descDe: "Pilze auf Propersoße und Properkäse, Sesamkruste.",
    ingredients: "Propersoße, Properkäse, Pilze, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, mushrooms, sesame",
    veg: true,
    image: "/images/pizzas/funghi.webp",
  },
  {
    id: "vegetarian",
    name: "Vegetarian",
    category: "klassiker",
    price: 8.9,
    desc: "Zucchini, aubergine, mushrooms, peppers — a full garden on sesame.",
    descDe: "Zucchini, Aubergine, Pilze, Paprika — der ganze Garten auf Sesam.",
    ingredients: "Propersoße, Properkäse, Zucchini, Aubergine, Pilze, Paprika, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, zucchini, aubergine, mushrooms, peppers, sesame",
    veg: true,
    image: "/images/pizzas/vegetarian.webp",
  },
  {
    id: "prosciutto",
    name: "Prosciutto",
    category: "klassiker",
    price: 8.9,
    desc: "Beef ham, mushrooms, Proper cheese, sesame.",
    descDe: "Rinderschinken, Pilze, Properkäse, Sesam.",
    ingredients: "Propersoße, Properkäse, Rinderschinken, Pilze, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, beef ham, mushrooms, sesame",
    image: "/images/pizzas/prosciutto.webp",
  },
  {
    id: "macho",
    name: "Macho",
    category: "specials",
    price: 8.9,
    desc: "Chicken meatballs, Macho sauce swirl, spices, sesame. Loud on purpose.",
    descDe: "Hähnchenbällchen, Machosoße, Gewürze, Sesam. Laut, mit Absicht.",
    ingredients: "Propersoße, Properkäse, Machosoße, Hähnchenfleischbällchen, Gewürze, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, Macho sauce, chicken meatballs, spices, sesame",
    image: "/images/pizzas/macho.webp",
    signature: true,
  },
  {
    id: "chicken-filet",
    name: "Chicken Filet Pizza",
    category: "specials",
    price: 8.9,
    desc: "Chicken fillet, Proper sauce, cheese and spices on a sesame crust.",
    descDe: "Hähnchenfilet, Propersoße, Käse und Gewürze auf Sesamkruste.",
    ingredients: "Propersoße, Properkäse, Hähnchenfilet, Gewürze, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, chicken fillet, spices, sesame",
    image: "/images/pizzas/chickenfiletpizza2.png",
    signature: true,
  },
  {
    id: "scampi",
    name: "Scampi Pizza",
    category: "specials",
    price: 8.9,
    desc: "Shrimp, Proper sauce and cheese on a sesame crust.",
    descDe: "Shrimps, Propersoße und Käse auf Sesamkruste.",
    ingredients: "Propersoße, Properkäse, Shrimps, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, shrimp, sesame",
    image: "/images/pizzas/schrimppizza2.png",
    signature: true,
  },
  {
    id: "loca",
    name: "Loca",
    category: "specials",
    price: 8.9,
    desc: "Beef sausage and Loca sauce. A little wild, a lot of Proper.",
    descDe: "Rinderwurst und Locasoße. Ein bisschen wild, sehr Proper.",
    ingredients: "Propersoße, Properkäse, Rinderwurst, Locasoße, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, beef sausage, Loca sauce, sesame",
    image: "/images/pizzas/loca.webp",
  },
  {
    id: "bbq",
    name: "BBQ Chicken",
    category: "specials",
    price: 8.9,
    desc: "BBQ sauce, chicken meatballs, spices, sesame.",
    descDe: "BBQ-Soße, Hähnchenbällchen, Gewürze, Sesam.",
    ingredients: "Propersoße, Properkäse, BBQ-Soße, Hähnchenfleischbällchen, Gewürze, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, BBQ sauce, chicken meatballs, spices, sesame",
    image: "/images/pizzas/bbq.webp",
  },
  {
    id: "oriental",
    name: "Oriental",
    category: "specials",
    price: 8.9,
    desc: "Sucuk and egg on Proper sauce. Breakfast energy, dinner hours.",
    descDe: "Sucuk und Ei auf Propersoße. Frühstücksenergie, Abendstunden.",
    ingredients: "Propersoße, Properkäse, Sucuk, Ei, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, sucuk, egg, sesame",
    image: "/images/pizzas/oriental.webp",
  },
  {
    id: "burger",
    name: "Cheeseburger",
    category: "specials",
    price: 8.9,
    desc: "Cheeseburger sauce, salad, beef ham, chicken balls, pickles, onion, tomato.",
    descDe:
      "Cheeseburgersoße, Eisbergsalat, Rinderschinken, Hähnchenbällchen, Gurken, Zwiebel, Tomate.",
    ingredients:
      "Properkäse, Cheeseburgersoße, Ketchup, Eisbergsalat, Rinderschinken, Hähnchenbällchen, rote Zwiebeln, Tomaten, Essiggurken, Sesam",
    ingredientsEn:
      "Proper cheese, cheeseburger sauce, ketchup, iceberg lettuce, beef ham, chicken meatballs, red onion, tomato, pickles, sesame",
    image: "/images/pizzas/burger.webp",
  },
  {
    id: "tartufo",
    name: "Tartufo",
    category: "gourmet",
    price: 10.9,
    desc: "White truffle cream, mushrooms, truffle oil, sesame. The quiet flex.",
    descDe: "Weiße Trüffelsoße, Pilze, Trüffelöl, Sesam. Der leise Flex.",
    ingredients: "Weiße Trüffelsoße, Propersoße, frische Pilze, Trüffelöl, Sesam",
    ingredientsEn: "White truffle cream, Proper sauce, fresh mushrooms, truffle oil, sesame",
    veg: true,
    image: "/images/pizzas/tartufo.webp",
    signature: true,
  },
  {
    id: "lachs",
    name: "Lachs Pizza",
    category: "gourmet",
    price: 10.9,
    desc: "Smoked salmon, Proper sauce and cheese with fresh herbs on a sesame crust.",
    descDe: "Geräucherter Lachs, Propersoße und Käse mit frischen Kräutern auf Sesamkruste.",
    ingredients: "Propersoße, Properkäse, geräucherter Lachs, Kräuter, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, smoked salmon, herbs, sesame",
    image: "/images/pizzas/salmonpizza2.png",
    signature: true,
  },
  {
    id: "crudo",
    name: "Crudo Rucola",
    category: "gourmet",
    price: 8.9,
    desc: "Smoked beef fillet, rocket, tomato, parmesan. Dressed after the oven.",
    descDe: "Geräuchertes Rinderfilet, Rucola, Tomate, Parmesan. Nach dem Ofen angezogen.",
    ingredients:
      "Propersoße, Properkäse, geräuchertes Rinderfilet, Rucola, Tomaten, Parmesan, Sesam",
    ingredientsEn:
      "Proper sauce, Proper cheese, smoked beef fillet, rocket, tomato, parmesan, sesame",
    image: "/images/pizzas/crudo.webp",
    signature: true,
  },
  {
    id: "four-cheese",
    name: "4 Cheeses",
    category: "gourmet",
    price: 8.9,
    desc: "Four-cheese sauce, mozzarella, parmesan, gorgonzola. A dairy argument, settled.",
    descDe: "Vier-Käse-Soße, Mozzarella, Parmesan, Gorgonzola. Die Käsefrage, geklärt.",
    ingredients: "4-Käse-Soße, Properkäse, Parmesan, Mozzarella, Gorgonzola, Sesam",
    ingredientsEn: "Four-cheese sauce, Proper cheese, parmesan, mozzarella, gorgonzola, sesame",
    veg: true,
    image: "/images/pizzas/four-cheese.webp",
    signature: true,
  },
  {
    id: "tuna",
    name: "Tuna",
    category: "gourmet",
    price: 8.9,
    desc: "Tuna on Proper sauce and cheese. Clean, salty, done.",
    descDe: "Thunfisch auf Propersoße und Käse. Klar, salzig, fertig.",
    ingredients: "Propersoße, Properkäse, Thunfisch, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, tuna, sesame",
    image: "/images/pizzas/tuna.webp",
  },
  {
    id: "rucola",
    name: "Rucola",
    category: "gourmet",
    price: 8.9,
    desc: "Smoked beef, rocket, tomato, parmesan.",
    descDe: "Geräuchertes Rind, Rucola, Tomate, Parmesan.",
    ingredients:
      "Propersoße, Properkäse, geräuchertes Rinderfilet, Rucola, Tomaten, Parmesan, Sesam",
    ingredientsEn:
      "Proper sauce, Proper cheese, smoked beef fillet, rocket, tomato, parmesan, sesame",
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
    ingredientsEn: "Proper sauce, mozzarella, basil, sesame",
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
    ingredientsEn: "Nutella, sesame dough",
    veg: true,
    image: "/images/pizzas/nutella.webp",
  },
  {
    id: "trilece",
    name: "Trilece",
    category: "suess",
    price: 4.9,
    desc: "Three-milk cake with a soft, sweet finish.",
    descDe: "Karamellisierter Drei-Milch-Kuchen.",
    ingredients: "Drei-Milch-Kuchen",
    ingredientsEn: "Three-milk cake",
    veg: true,
    image: "/images/pizzas/trilece.png",
  },
  {
    id: "kokos-tiramisu",
    name: "Kokos-Tiramisu",
    category: "suess",
    price: 4.9,
    desc: "Creamy tiramisu with coconut.",
    descDe: "Cremiges Tiramisu mit Kokos.",
    ingredients: "Tiramisu, Kokos",
    ingredientsEn: "Tiramisu, coconut",
    veg: true,
    image: "/images/pizzas/kokos-tiramisu.png",
  },
];

const PIZZA_SIZE_PRICES: Record<string, [number, number, number, number]> = {
  proper: [8.9, 13.9, 21.9, 37.9],
  margherita: [6.9, 10.9, 17.9, 29.9],
  pepperoni: [8.9, 12.9, 20.9, 35.9],
  funghi: [7.9, 12.9, 18.9, 33.9],
  vegetarian: [8.9, 12.9, 19.9, 31.9],
  prosciutto: [8.9, 13.9, 22.9, 38.9],
  macho: [8.9, 13.9, 21.9, 37.9],
  loca: [8.9, 13.9, 21.9, 37.9],
  bbq: [8.9, 13.9, 21.9, 37.9],
  oriental: [8.9, 13.9, 21.9, 37.9],
  burger: [8.9, 13.9, 21.9, 37.9],
  tartufo: [10.9, 15.9, 23.9, 42.9],
  crudo: [8.9, 13.9, 21.9, 37.9],
  "four-cheese": [8.9, 13.9, 21.9, 37.9],
  tuna: [8.9, 12.9, 20.9, 35.9],
  rucola: [8.9, 13.9, 21.9, 37.9],
  scampi: [8.9, 13.9, 21.9, 37.9],
  "chicken-filet": [8.9, 13.9, 21.9, 37.9],
  lach: [10.9, 15.9, 23.9, 42.9],
  lachs: [10.9, 15.9, 23.9, 42.9],
};

export function pizzaSizePrices(pizza: Pizza): [number, number, number, number] {
  return pizza.sizes ?? PIZZA_SIZE_PRICES[pizza.id] ?? [pizza.price, pizza.price, pizza.price, pizza.price];
}

export const SIGNATURE = PIZZAS.filter((p) => p.signature);

export const COMBOS = [
  {
    id: "minis",
    tag: { de: "Empfehlung", en: "Chef's pick" },
    title: { de: "Proper Minis Combo", en: "Proper Minis Combo" },
    sub: { de: "3 Mini-Pizzen + 3 Soßen · für 1–2", en: "3 mini pizzas + 3 sauces · for 1–2" },
    photo: "/images/pizzas/margherita.webp",
    old: 14.5,
    price: 9.9,
    rating: 4.9,
    votes: "2.1k",
    kind: { de: "MINIS", en: "MINIS" },
  },
  {
    id: "house",
    tag: { de: "Hauspizza", en: "Signature" },
    title: { de: "Haus-Proper-Fest", en: "House Proper Feast" },
    sub: { de: "Proper + Pepperoni", en: "Proper + Pepperoni" },
    photo: "/images/pizzas/proper.webp",
    old: 28,
    price: 22.5,
    rating: 4.8,
    votes: "1.4k",
    kind: { de: "HAUS", en: "HOUSE" },
  },
  {
    id: "date",
    tag: { de: "Date Night", en: "Date night" },
    title: { de: "Tartufo für zwei", en: "Tartufo for two" },
    sub: { de: "Tartufo + Crudo", en: "Tartufo + Crudo" },
    photo: "/images/pizzas/tartufo.webp",
    old: 36,
    price: 29,
    rating: 4.9,
    votes: "980",
    kind: { de: "DATE", en: "DATE" },
  },
  {
    id: "group",
    tag: { de: "Gruppe", en: "Group" },
    title: { de: "Tisch Charlottenburg", en: "Charlottenburg table" },
    sub: { de: "2× 40 cm + 1,5 l", en: "2× 40cm + 1.5l" },
    photo: "/images/venue/friends.jpg",
    old: 52,
    price: 42,
    rating: 5.0,
    votes: "640",
    kind: { de: "TEILEN", en: "SHARING" },
  },
];

export const STRIPS = [
  { id: "storefront", image: "/images/venue/maps-01.jpg", label: { de: "Wilmersdorfer", en: "Wilmersdorfer" }, copy: { de: "Proper Pizza · Charlottenburg", en: "Proper Pizza · Charlottenburg" } },
  { id: "oven", image: "/images/venue/hands-dough.jpg", label: { de: "Der Ofen", en: "The oven" }, copy: { de: "Steinofen, volle Hitze", en: "Stone oven, full heat" } },
  { id: "sesame", image: "/images/pizzas/pepperoni.webp", label: { de: "Sesamkruste", en: "Sesame crust" }, copy: { de: "Die Kruste, die uns ausmacht", en: "The crust people come back for" } },
  { id: "house", image: "/images/pizzas/proper.webp", label: { de: "Hauspizza", en: "House pie" }, copy: { de: "Proper Pizza", en: "Proper Pizza" } },
  { id: "slice", image: "/images/venue/brand-circle.jpg", label: { de: "Proper Stück", en: "Proper slice" }, copy: { de: "Wenn die Pizza zu gut ist", en: "When the pizza is too good" } },
  { id: "board", image: "/images/venue/pizza-board.jpg", label: { de: "Am Tisch", en: "At the table" }, copy: { de: "Geteilt schmeckt's lauter", en: "Shared, it tastes louder" } },
  { id: "marble", image: "/images/venue/oven-fire.jpg", label: { de: "Margherita", en: "Margherita" }, copy: { de: "Soße, Käse, fertig", en: "Sauce, cheese, done" } },
  { id: "berlin", image: "/images/venue/berlin.jpg", label: { de: "Berlin", en: "Berlin" }, copy: { de: "Charlottenburg isst Proper", en: "Charlottenburg eats Proper" } },
];

export const COFFEES = [
  { id: "espresso", name: "Espresso", price: 2.5, image: "/images/melan/espresso.jpeg", imagePosition: "center 55%" },
  { id: "espresso-doppio", name: "Espresso Doppio", price: 3.8, image: "/images/melan/espresso-doppio.jpeg" },
  { id: "espresso-macchiato", name: "Espresso Macchiato", price: 3.2, image: "/images/melan/espresso-macchiato.jpeg", imagePosition: "center 70%" },
  { id: "americano", name: "Café Americano", price: 2.8, image: "/images/melan/cafe-americano.jpeg", imagePosition: "center 70%" },
  { id: "flat-white", name: "Flat White", price: 3.8, image: "/images/melan/flat-white.jpeg" },
  { id: "cappuccino", name: "Cappuccino", price: 3.8, image: "/images/melan/cappuccino.jpeg", imagePosition: "center 58%" },
  { id: "latte-macchiato", name: "Latte Macchiato", price: 3.8, image: "/images/melan/latte-macchiato.jpeg", imagePosition: "35% center" },
  { id: "tee", name: "Tee", price: 4.0, image: "/images/melan/cafe-americano.jpeg" },
];

export const OFFERS = [
  {
    kicker: { de: "Proper Pizza · Berlin", en: "Proper Pizza · Berlin" },
    title: { de: "Proper Minis Combo", en: "Proper Minis Combo" },
    sub: { de: "3 Mini-Pizzen + 3 Soßen", en: "3 mini pizzas + 3 sauces" },
    when: { de: "Jeden Tag · ab 10 Uhr", en: "Every day · from 10" },
    save: { de: "30 % sparen", en: "Save 30%" },
    cta: { de: "Jetzt reservieren", en: "Reserve now" },
    image: "/images/pizzas/margherita.webp",
  },
  {
    kicker: { de: "Familie", en: "Family" },
    title: { de: "60 cm Proper", en: "60cm Proper" },
    sub: { de: "Die große für den Tisch", en: "The big one for the table" },
    when: { de: "Do–So ab 17 Uhr", en: "Thu–Sun from 17" },
    save: { de: "bis 21,50 €", en: "up to €21.50" },
    cta: { de: "Tisch decken", en: "Set the table" },
    image: "/images/pizzas/proper.webp",
  },
];

export const ZONES = [
  { id: "window", name: "Fensterfront", photo: "/images/venue/maps-01.jpg" },
  { id: "table", name: "Saal", photo: "/images/venue/dining.jpg" },
];

export const BOOK_CHAPTERS = [
  { id: "cover", label: { de: "Cover", en: "Cover" } },
  { id: "klassiker", label: { de: "Klassiker", en: "Classics" } },
  { id: "specials", label: { de: "Specials", en: "Specials" } },
  { id: "gourmet", label: { de: "Gourmet", en: "Gourmet" } },
  { id: "suess", label: { de: "Süßes", en: "Sweet" } },
  { id: "drinks", label: { de: "Kaffee & Tee", en: "Coffee & Tea" } },
];

export const CATEGORY_META: Record<
  Category,
  { title: Bi; kicker: Bi; photo: string; intro: Bi }
> = {
  klassiker: {
    title: { de: "Klassiker", en: "Classics" },
    kicker: { de: "Kapitel I", en: "Chapter I" },
    photo: "/images/venue/oven-fire.jpg",
    intro: { de: "Soße, Käse, Sesam. Der Proper-Grundton.", en: "Sauce, cheese, sesame. The Proper baseline." },
  },
  specials: {
    title: { de: "Specials", en: "Specials" },
    kicker: { de: "Kapitel II", en: "Chapter II" },
    photo: "/images/pizzas/macho.webp",
    intro: { de: "Macho, Loca, BBQ, Oriental — die lauten Seiten.", en: "Macho, Loca, BBQ, Oriental — the loud pages." },
  },
  gourmet: {
    title: { de: "Gourmet", en: "Gourmet" },
    kicker: { de: "Kapitel III", en: "Chapter III" },
    photo: "/images/pizzas/tartufo.webp",
    intro: { de: "Trüffel, Crudo, vier Käse. Wenn es Proper sein soll.", en: "Truffle, crudo, four cheeses. When it has to be Proper." },
  },
  suess: {
    title: { de: "Süßes", en: "Sweet" },
    kicker: { de: "Kapitel IV", en: "Chapter IV" },
    photo: "/images/pizzas/nutella.webp",
    intro: { de: "Trilece, Kokos-Tiramisu und mehr.", en: "Trilece, coconut tiramisu and more." },
  },
  drinks: {
    title: { de: "Kaffee & Tee", en: "Coffee & Tea" },
    kicker: { de: "Kapitel V", en: "Chapter V" },
    photo: "/images/melan/cappuccino.jpeg",
    intro: { de: "Heiße Getränke für jede Tageszeit.", en: "Hot drinks for every time of day." },
  },
};

export function eur(n: number, lang: UILang = "de") {
  return n.toLocaleString(lang === "de" ? "de-DE" : "en-GB", { style: "currency", currency: "EUR" });
}
