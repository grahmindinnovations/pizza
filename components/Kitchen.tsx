import { COMBOS, eur } from "@/data/content";

export default function Kitchen() {
  return (
    <section className="kitchen" id="kitchen">
      <div
        className="kitchen-hero"
        style={{ backgroundImage: "url(/images/venue/maps-01.jpg)" }}
      >
        <p className="eyebrow">The kitchen · Wilmersdorfer 159</p>
        <h2>
          Clean flavours, fierce fire, honest ingredients
        </h2>
        <p style={{ margin: "12px 0 20px", maxWidth: "46ch", opacity: 0.9 }}>
          48-Stunden-Teig, Sesamkruste, Proper Sauce. Der Ofen in Charlottenburg
          läuft — gefilmt von der Straße, gegessen am Tisch.
        </p>
        <a className="btn btn-yellow" href="#menu">
          Speisekarte ansehen →
        </a>
        <p className="eyebrow" style={{ marginTop: 18 }}>
          01  Full flame · live from Charlottenburg
        </p>
      </div>
      <div className="combos">
        {COMBOS.map((c) => (
          <article className="combo" key={c.id}>
            <div className="combo-photo" style={{ backgroundImage: `url(${c.photo})` }}>
              <span className="tag">{c.tag}</span>
              <span className="kind">{c.kind}</span>
              <span className="rate">★ {c.rating} · {c.votes}</span>
            </div>
            <div className="combo-body">
              <h3>{c.title}</h3>
              <p>{c.sub}</p>
              <div className="combo-price">
                <div>
                  <s>{eur(c.old)}</s>
                  <div><b>{eur(c.price)}</b></div>
                </div>
                <span className="save">Save {eur(c.old - c.price)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
