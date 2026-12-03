export type UILang = "de" | "en";
export type Bi = { de: string; en: string };

export function line(lang: UILang, text: Bi | string) {
  return typeof text === "string" ? text : text[lang];
}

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
    price: 9.5,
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
    price: 7.5,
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
    price: 9.5,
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
    price: 8.0,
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
    price: 8.5,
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
    price: 9.5,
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
    price: 9.5,
    desc: "Chicken meatballs, Macho sauce swirl, spices, sesame. Loud on purpose.",
    descDe: "Hähnchenbällchen, Machosoße, Gewürze, Sesam. Laut, mit Absicht.",
    ingredients: "Propersoße, Properkäse, Machosoße, Hähnchenfleischbällchen, Gewürze, Sesam",
    ingredientsEn: "Proper sauce, Proper cheese, Macho sauce, chicken meatballs, spices, sesame",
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
    ingredientsEn: "Proper sauce, Proper cheese, beef sausage, Loca sauce, sesame",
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
    ingredientsEn: "Proper sauce, Proper cheese, BBQ sauce, chicken meatballs, spices, sesame",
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
    ingredientsEn: "Proper sauce, Proper cheese, sucuk, egg, sesame",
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
    ingredientsEn:
      "Proper cheese, cheeseburger sauce, ketchup, iceberg lettuce, beef ham, chicken meatballs, red onion, tomato, pickles, sesame",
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
    ingredientsEn: "Proper sauce, Proper cheese, chicken meatballs, potato wedges, sesame",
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
    ingredientsEn:
      "Proper sauce, Proper cheese, Macho sauce, chicken meatballs, potato wedges, sesame",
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
    ingredientsEn:
      "Proper sauce, Proper cheese, Loca sauce, chicken meatballs, potato wedges, sesame",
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
    ingredientsEn:
      "Proper sauce, Proper cheese, BBQ sauce, chicken meatballs, potato wedges, sesame",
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
    ingredientsEn: "White truffle cream, Proper sauce, fresh mushrooms, truffle oil, sesame",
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
    ingredientsEn:
      "Proper sauce, Proper cheese, smoked beef fillet, rocket, tomato, parmesan, sesame",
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
    ingredientsEn: "Four-cheese sauce, Proper cheese, parmesan, mozzarella, gorgonzola, sesame",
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
    ingredientsEn: "Proper sauce, Proper cheese, tuna, sesame",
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
];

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
    sub: { de: "Proper + Pepperoni + 2 Getränke", en: "Proper + Pepperoni + 2 drinks" },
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
    sub: { de: "Tartufo + Crudo + 2 Spritz", en: "Tartufo + Crudo + 2 spritz" },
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
    sub: { de: "2× 40 cm + Patata + 1,5 l", en: "2× 40cm + Patata + 1.5l" },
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
  { id: "night", image: "/images/venue/restaurant-night.jpg", label: { de: "Spätabend", en: "Late night" }, copy: { de: "Do–Sa bis 1 Uhr", en: "Thu–Sat until 1" } },
  { id: "berlin", image: "/images/venue/berlin.jpg", label: { de: "Berlin", en: "Berlin" }, copy: { de: "Charlottenburg isst Proper", en: "Charlottenburg eats Proper" } },
];

export const DRINKS = [
  { id: "spritz", n: "01", name: "Aperol Spritz", image: "/images/drinks/spritz.jpg", blurb: { de: "Prosecco, Aperol, Soda. Terrassenstimmung an der Wilmersdorfer.", en: "Prosecco, Aperol, soda. Terrace energy on Wilmersdorfer." } },
  { id: "oldf", n: "02", name: "Proper Old Fashioned", image: "/images/drinks/cocktail.jpg", blurb: { de: "Bourbon, Zucker, Orangenöl. Langsames Getränk, schnelle Pizza.", en: "Bourbon, sugar, orange oil. Slow drink, fast pizza." } },
  { id: "limonata", n: "03", name: "Limonata", image: "/images/drinks/limonata.jpg", blurb: { de: "Kalt, bitter-süß, Sesam noch an den Fingern.", en: "Cold, bitter-sweet, sesame still on your fingers." } },
  { id: "wine", n: "04", name: "Hauswein Rosso", image: "/images/drinks/wine.jpg", blurb: { de: "Ein Hausrot, der weiß, was er mit Pepperoni anfängt.", en: "A house red that knows what to do with pepperoni." } },
  { id: "coffee", n: "05", name: "Espresso", image: "/images/drinks/coffee.jpg", blurb: { de: "Nach dem Tartufo. Kurz, dunkel, fertig.", en: "After the Tartufo. Short, dark, done." } },
  { id: "cola", n: "06", name: "Proper Cola", image: "/images/drinks/cola.jpg", blurb: { de: "Eis, Glas, der Klassiker neben der Macho.", en: "Ice, glass, the classic next to Macho." } },
  { id: "negroni", n: "07", name: "Negroni", image: "/images/drinks/cocktails.jpg", blurb: { de: "Gin, Wermut, Campari. Charlottenburg nach 22 Uhr.", en: "Gin, vermouth, Campari. Charlottenburg after 10." } },
  { id: "spritz2", n: "08", name: "Limoncello Sour", image: "/images/venue/plated.jpg", blurb: { de: "Amalfi im Shaker, Berlin im Glas.", en: "Amalfi in a shaker, Berlin in the glass." } },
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
    kicker: { de: "Happy Hour", en: "Happy hour" },
    title: { de: "Spritz & Stück", en: "Spritz & slice" },
    sub: { de: "Aperol + beliebige 20 cm", en: "Aperol + any 20cm" },
    when: { de: "Mo–Fr 15–18 Uhr", en: "Mon–Fri 15–18" },
    save: { de: "11,90 €", en: "€11.90" },
    cta: { de: "Zur Bar", en: "To the bar" },
    image: "/images/pizzas/pepperoni.webp",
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

export const NIGHTS = [
  {
    id: "opening",
    day: { de: "NEU", en: "NEW" },
    title: { de: "Eröffnung", en: "Grand opening" },
    tag: { de: "Charlottenburg", en: "Charlottenburg" },
    when: { de: "Wilmersdorfer Str. 159", en: "Wilmersdorfer Str. 159" },
    copy: { de: "Luftballons hängen noch. Der Ofen ist schon laut. Berlins Proper-Tisch ist offen.", en: "Balloons still up. The oven is already loud. Berlin's Proper table is open." },
    image: "/images/venue/maps-01.jpg",
  },
  {
    id: "match",
    day: { de: "SA", en: "SAT" },
    title: { de: "Spieltag", en: "Match day" },
    tag: { de: "Die Lounge", en: "The lounge" },
    when: { de: "Samstag ab 15 Uhr", en: "Saturday from 15:00" },
    copy: { de: "Patata auf dem Tisch, Cola im Glas, der Spielstand an der Wand.", en: "Patata on the table, cola in the glass, the score on the wall." },
    image: "/images/venue/friends.jpg",
  },
  {
    id: "date",
    day: { de: "FR", en: "FRI" },
    title: { de: "Date-Stück", en: "Date slice" },
    tag: { de: "Signature", en: "Signature" },
    when: { de: "Freitag ab 19 Uhr", en: "Friday from 19:00" },
    copy: { de: "Tartufo, zwei Spritz, das Fenster zur Wilmersdorfer.", en: "Tartufo, two spritz, the window on Wilmersdorfer." },
    image: "/images/venue/trattoria.jpg",
  },
  {
    id: "late",
    day: { de: "DO–SA", en: "THU–SAT" },
    title: { de: "Später Ofen", en: "Late oven" },
    tag: { de: "Wochenende", en: "Weekends" },
    when: { de: "Bis 1 Uhr", en: "Until 1" },
    copy: { de: "Der Teig schläft nicht. Charlottenburg auch nicht.", en: "The dough doesn't sleep. Neither does Charlottenburg." },
    image: "/images/venue/restaurant-night.jpg",
  },
  {
    id: "live",
    day: { de: "FR", en: "FRI" },
    title: { de: "Live-Sets", en: "Live sets" },
    tag: { de: "Freitag", en: "Friday" },
    when: { de: "Freitag 21 Uhr", en: "Friday 21:00" },
    copy: { de: "Wenig Licht, Sesam in der Luft, eine Playlist, die dich nicht hetzt.", en: "Low lights, sesame in the air, a playlist that doesn't rush you." },
    image: "/images/nights/concert.jpg",
  },
  {
    id: "family",
    day: { de: "SO", en: "SUN" },
    title: { de: "Familien-Sonntag", en: "Family Sunday" },
    tag: { de: "Sonntag", en: "Sunday" },
    when: { de: "Sonntag 12–18 Uhr", en: "Sunday 12–18" },
    copy: { de: "60 cm in der Mitte. Kinder, Cousins, extra Locasoße.", en: "60cm in the middle. Kids, cousins, extra Loca sauce." },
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
  { id: "cover", label: { de: "Cover", en: "Cover" } },
  { id: "klassiker", label: { de: "Klassiker", en: "Classics" } },
  { id: "specials", label: { de: "Specials", en: "Specials" } },
  { id: "patata", label: { de: "Patata", en: "Patata" } },
  { id: "gourmet", label: { de: "Gourmet", en: "Gourmet" } },
  { id: "suess", label: { de: "Süßes", en: "Sweet" } },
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
  patata: {
    title: { de: "Patata", en: "Patata" },
    kicker: { de: "Kapitel III", en: "Chapter III" },
    photo: "/images/pizzas/patata.webp",
    intro: { de: "Kartoffelecken auf Pizza. Berlin hat verstanden.", en: "Potato wedges on pizza. Berlin got it." },
  },
  gourmet: {
    title: { de: "Gourmet", en: "Gourmet" },
    kicker: { de: "Kapitel IV", en: "Chapter IV" },
    photo: "/images/pizzas/tartufo.webp",
    intro: { de: "Trüffel, Crudo, vier Käse. Wenn es Proper sein soll.", en: "Truffle, crudo, four cheeses. When it has to be Proper." },
  },
  suess: {
    title: { de: "Süßes", en: "Sweet" },
    kicker: { de: "Kapitel V", en: "Chapter V" },
    photo: "/images/pizzas/nutella.webp",
    intro: { de: "Caprese zum Teilen. Nutella zum Schluss.", en: "Caprese to share. Nutella to finish." },
  },
};

export function eur(n: number, lang: UILang = "de") {
  return n.toLocaleString(lang === "de" ? "de-DE" : "en-GB", { style: "currency", currency: "EUR" });
}
