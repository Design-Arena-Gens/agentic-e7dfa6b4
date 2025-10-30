const productVariants = [
  {
    name: 'Rinderdöner Premium',
    description:
      'Saftiges Rindfleisch aus artgerechter Haltung, 48 Stunden in unserer hauseigenen Gewürzmischung gereift. Ideal für anspruchsvolle Gastronomie-Konzepte.',
    specs: [
      { label: 'Fleischanteil', value: '93 % Rind' },
      { label: 'Gewichtseinheiten', value: '7 kg · 10 kg · 15 kg' },
      { label: 'Textur', value: 'Fein geschnitten, stabil am Spieß' }
    ],
    badge: 'Beliebt in Steakhäusern'
  },
  {
    name: 'Putendöner Natur',
    description:
      'Zartes Putenfleisch mit leichter Zitronen-Note. Perfekt für leichte Döner-Kreationen und Bowls. Frei von Geschmacksverstärkern.',
    specs: [
      { label: 'Fleischanteil', value: '95 % Pute' },
      { label: 'Gewichtseinheiten', value: '6 kg · 9 kg · 12 kg' },
      { label: 'Textur', value: 'Zart, gleichmäßig saftig' }
    ],
    badge: 'Kalorienarm'
  },
  {
    name: 'Hähnchendöner Klassik',
    description:
      'Krosses Hähnchenfleisch mit mediterraner Kräuter-Marinade. Unser Allrounder für Döner, Dürüm und Tellergerichte.',
    specs: [
      { label: 'Fleischanteil', value: '92 % Hähnchen' },
      { label: 'Gewichtseinheiten', value: '5 kg · 8 kg · 12 kg' },
      { label: 'Textur', value: 'Fest, gleichmäßig rösch' }
    ],
    badge: 'Servicefreundlich'
  },
  {
    name: 'Hähnchen & Paprika Signature',
    description:
      'Handgeschnittenes Hähnchenfleisch, kombiniert mit gerösteter roter Paprika und leicht rauchiger Note. Ein farbenfrohes Highlight für moderne Konzepte.',
    specs: [
      { label: 'Fleischanteil', value: '90 % Hähnchen' },
      { label: 'Gewichtseinheiten', value: '6 kg · 9 kg · 13 kg' },
      { label: 'Textur', value: 'Saftig, Paprikastücke sichtbar' }
    ],
    badge: 'Signature-Edition'
  }
];

const processSteps = [
  {
    title: 'Auswahl & Zerlegung',
    text: 'Wir beziehen Fleisch ausschließlich von auditierten Partnerbetrieben. Jede Charge wird frisch zerlegt und auf Temperatur, Farbe und Struktur geprüft.'
  },
  {
    title: 'Veredelung & Würzung',
    text: 'Eigene Gewürzrezepturen mit frischen Kräutern, kalt gerösteten Gewürzen und naturbelassenem Salz. Jede Sorte erhält ihr charakteristisches Aromaprofil.'
  },
  {
    title: 'Handlagen & Spieße',
    text: 'Erfahrene Mitarbeiter schichten jede Lage mit präzisen Handgriffen. So bleibt der Döner stabil, dreht gleichmäßig und gewährleistet saubere Schnitte.'
  },
  {
    title: 'Qualitätskontrolle & Versand',
    text: 'Modernste Schockfrostung, lückenlose Chargenverfolgung und temperaturgeführte Logistik bringen Ihre Bestellung pünktlich ans Ziel.'
  }
];

const testimonials = [
  {
    quote:
      'Unsere Franchise-Läden profitieren von der konstanten Qualität. Die Spieße laufen sauber durch, egal ob mittags Rush Hour ist oder spät abends.',
    author: 'Ebru Kaya · Kaya Food Group'
  },
  {
    quote:
      'Besonders der Hähnchen-Paprika-Spieß sorgt für Begeisterung. Bunte Optik, authentischer Geschmack – unsere Gäste fragen gezielt danach.',
    author: 'Markus Vogel · Streetfood Atelier'
  },
  {
    quote:
      'Vom Erstgespräch bis zur Lieferung haben wir einen verlässlichen Partner. Flexible Grammaturen und individuelle Gewürzanpassungen sparen uns Zeit.',
    author: 'Seda Yılmaz · Gastro Beratung Rhein-Main'
  }
];

export default function Page() {
  return (
    <main>
      <nav className="navbar">
        <div className="container navbar-inner">
          <div className="logo">Anatolia Genusswerk</div>
          <div className="nav-links">
            <a href="#sortiment">Sortiment</a>
            <a href="#prozess">Manufaktur</a>
            <a href="#qualitaet">Qualität</a>
            <a href="#kontakt">Kontakt</a>
          </div>
        </div>
      </nav>

      <header className="container hero">
        <div className="hero-highlight">
          <p className="hero-title">Meisterhafte Dönerproduktion für professionelle Küchen</p>
          <p className="hero-subtitle">
            Anatolia Genusswerk steht für authentische Dönerkultur aus Frankfurt am Main. Mit Erfahrung aus drei Generationen
            liefern wir fein abgestimmte Spieße aus Rind, Pute und Hähnchen – präzise zugeschnitten auf Ihren Gastronomiebedarf.
          </p>
          <div className="tag-list">
            <span className="tag">✓ HACCP-Zertifizierung</span>
            <span className="tag">✓ Individuelle Gewürzprofile</span>
            <span className="tag">✓ Express-Lieferung deutschlandweit</span>
          </div>
        </div>

        <div className="hero-grid">
          <div>
            <h2 className="section-title">Warum wir?</h2>
            <p className="section-subtitle">
              Wir verbinden traditionelles Handwerk mit modernster Prozesssicherheit. Unsere Spieße sind stabil, schnittfest und überzeugen
              durch natürliche Zutaten ohne Zusatzstoffe.
            </p>
          </div>
          <div>
            <a className="btn-primary" href="#kontakt">
              Angebot anfragen
            </a>
          </div>
        </div>
      </header>

      <section id="sortiment">
        <div className="container">
          <h2 className="section-title">Sortiment für jeden Anspruch</h2>
          <p className="section-subtitle">
            Von klassischen Rinder- und Putenvarianten bis zu kreativen Signature-Kombinationen – jede Sorte entsteht in aufwendiger Handarbeit und
            wird nach Bestellung frisch zusammengestellt.
          </p>

          <div className="product-grid">
            {productVariants.map((variant) => (
              <article className="product-card" key={variant.name}>
                <span className="spec-badge">{variant.badge}</span>
                <h3>{variant.name}</h3>
                <p>{variant.description}</p>
                <div className="product-specs">
                  {variant.specs.map((spec) => (
                    <div className="spec-item" key={spec.label}>
                      <span>{spec.label}</span>
                      <span>{spec.value}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="prozess">
        <div className="container">
          <h2 className="section-title">Manufaktur-Prozess mit Präzision</h2>
          <p className="section-subtitle">
            Transparente Abläufe und strenge Qualitätsprüfungen garantieren stabile Spieße und gleichmäßige Röstaromen. Jeder Produktionsschritt wird digital dokumentiert.
          </p>

          <div className="process-grid">
            {processSteps.map((step, index) => (
              <article className="process-card" key={step.title}>
                <span className="process-step">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="qualitaet">
        <div className="container">
          <h2 className="section-title">Geprüfte Qualität & Service</h2>
          <div className="hero-grid">
            <div>
              <h3>Frische, die überzeugt</h3>
              <p className="section-subtitle">
                Unser Qualitätslabor überwacht jede Charge auf Mikroflora, Wasserbindung und Gewichtsverlust. So garantieren wir
                Standzeiten von bis zu 12 Stunden am Grill – ohne Aromaverlust.
              </p>
            </div>
            <div>
              <ul className="product-specs">
                <li className="spec-item">
                  <span>Gewürzhaus</span>
                  <span>Eigenes Mischwerk</span>
                </li>
                <li className="spec-item">
                  <span>Lieferung</span>
                  <span>48h deutschlandweit</span>
                </li>
                <li className="spec-item">
                  <span>Beratung</span>
                  <span>Menü- & Kalkulationssupport</span>
                </li>
                <li className="spec-item">
                  <span>Individualisierung</span>
                  <span>ab 200 kg/Monat</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="testimonials">
            <h3>Kundenstimmen</h3>
            <div className="testimonials-grid">
              {testimonials.map((entry) => (
                <div className="testimonial-card" key={entry.author}>
                  <p>“{entry.quote}”</p>
                  <span>{entry.author}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="kontakt">
        <div className="container">
          <div className="contact-section">
            <h2 className="section-title">Kontakt & Probebestellung</h2>
            <p>
              Lassen Sie uns gemeinsam Ihr Döner-Konzept verfeinern. Wir beraten Sie persönlich und entwickeln passende Spieße für Ihre Frequenz, Geräte und Zielgruppe.
            </p>
            <div className="contact-grid">
              <div className="contact-card">
                <strong>Vertrieb & Beratung</strong>
                <span>+49 (0)69 123 456 70</span>
                <span>vertrieb@anatolia-genusswerk.de</span>
              </div>
              <div className="contact-card">
                <strong>Produktion</strong>
                <span>Borsigallee 12, 60388 Frankfurt am Main</span>
                <span>Werktags 6:00 – 18:00 Uhr</span>
              </div>
              <div className="contact-card">
                <strong>Probierpaket</strong>
                <span>4 Spieße nach Wahl</span>
                <span>Lieferung innerhalb von 72 Stunden</span>
              </div>
            </div>
            <a className="btn-primary" href="mailto:vertrieb@anatolia-genusswerk.de">
              Probierpaket sichern
            </a>
          </div>
          <div className="footer">© {new Date().getFullYear()} Anatolia Genusswerk GmbH · Handwerkliche Dönerproduktion</div>
        </div>
      </section>
    </main>
  );
}
