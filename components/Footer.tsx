import { SITE } from "@/data/content";

export default function Footer() {
  return (
    <footer className="site">
      <div>
        <img src="/images/brand/logo.svg" alt="" width={64} height={64} />
        <h3 style={{ marginTop: 12 }}>{SITE.name}</h3>
        <p>{SITE.line}</p>
        <p className="tiny">Proper Pizza Germany GmbH · Berlin</p>
      </div>
      <div>
        <h3>Visit</h3>
        <p>
          {SITE.address}
          <br />
          {SITE.postal}
        </p>
        <p style={{ marginTop: 8 }}>
          Mo–Mi 10–23
          <br />
          Do–Sa 10–01
          <br />
          So 10–23
        </p>
        <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">
          Google Maps →
        </a>
      </div>
      <div>
        <h3>Karte</h3>
        <p>
          <a href="#menu">Speisekarte</a>
          <br />
          <a href="#table">Tisch zusammenstellen</a>
          <br />
          <a href="#book">Reservieren</a>
        </p>
        <p className="tiny">
          Preise der deutschen Speisekarte (ca. 30cm). Abbildungen Serviervorschläge.
        </p>
      </div>
    </footer>
  );
}
