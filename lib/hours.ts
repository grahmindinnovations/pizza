import { SITE } from "@/data/content";

function parseHM(hm: string) {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}
//ffj
export function openingStatus(now = new Date()) {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const rule = SITE.hours.find((h) => h.days.includes(day));
  if (!rule) return { open: false, label: "Geschlossen", until: "", close: "" };

  const openM = parseHM(rule.open);
  let closeM = parseHM(rule.close);
  const overnight = closeM <= openM;
  if (overnight) closeM += 24 * 60;

  const open = overnight ? mins >= openM || mins < parseHM(rule.close) : mins >= openM && mins < closeM;

  return {
    open,
    label: open ? "Geöffnet" : "Geschlossen",
    until: open ? `bis ${rule.close}` : `öffnet ${rule.open}`,
    close: rule.close,
  };
}
