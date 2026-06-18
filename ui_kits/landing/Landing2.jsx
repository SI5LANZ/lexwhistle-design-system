/* ===== LexWhistle landing — pricing, contact, footer ===== */

const PLANS = [
  { name: "Start", price: "99", desc: "Für Unternehmen bis 100 Mitarbeiter.", cta: "Auswählen", feat: ["1 Meldekanal", "Anonymer Echtzeit-Chat", "QR-Plakat (Druckvorlage)", "Server in Deutschland", "E-Mail-Support"], featured: false },
  { name: "Business", price: "199", desc: "Der Standard für den Mittelstand.", cta: "Jetzt starten", feat: ["Bis 3 Meldekanäle", "Mehrere Fallbearbeiter", "Whitelabeling (Ihr Logo)", "Revisionssichere Doku", "Statistiken & Export", "Prioritäts-Support"], featured: true },
  { name: "Enterprise", price: "299", desc: "Für Konzerne & mehrere Standorte.", cta: "Vertrieb kontaktieren", feat: ["Unbegrenzte Meldekanäle", "SSO & Rollen", "Eigene Domain", "Individuelle Kategorien", "Persönlicher Ansprechpartner", "SLA 99,9 %"], featured: false },
];

function Check({ on }) {
  return <Icon name="check" size={17} color={on ? "#10B981" : "#10B981"} strokeWidth={2.4} style={{ marginTop: 1, flexShrink: 0 }} />;
}

function Pricing() {
  return (
    <section id="pricing" style={lpStyles.pricing}>
      <div style={lpStyles.sectionInner}>
        <div style={lpStyles.pricingHead}>
          <span style={lpStyles.eyebrowDark}>Transparente Preise. Keine versteckten Kosten.</span>
          <h2 style={lpStyles.h2}>Ein Preis. Volle Rechtssicherheit.</h2>
        </div>
        <div style={lpStyles.pricingGrid}>
          {PLANS.map((p) => {
            const feat = p.featured;
            const c = feat ? "#fff" : "#0F172A";
            const muted = feat ? "#94A3B8" : "#64748B";
            return (
              <div key={p.name} style={feat ? lpStyles.priceCardFeat : lpStyles.priceCard}>
                {feat && <span style={lpStyles.popBadge}>Beliebt</span>}
                <span style={{ ...lpStyles.planName, color: feat ? "#94A3B8" : "#3B82F6" }}>{p.name}</span>
                <div style={{ ...lpStyles.planPrice, color: c }}>
                  <span style={lpStyles.planNum}>{p.price} €</span>
                  <span style={{ ...lpStyles.planPer, color: muted }}>/ Monat</span>
                </div>
                <p style={{ ...lpStyles.planDesc, color: muted }}>{p.desc}</p>
                <ul style={lpStyles.featList}>
                  {p.feat.map((f) => (
                    <li key={f} style={{ ...lpStyles.featItem, color: feat ? "#E2E8F0" : "#334155" }}><Check />{f}</li>
                  ))}
                </ul>
                <a href="#contact" style={{ ...lpStyles.planCta, color: feat ? "#0F172A" : "#fff", background: feat ? "#fff" : "#0F172A" }}>{p.cta}</a>
              </div>
            );
          })}
        </div>
        <p style={{ textAlign: "center", marginTop: 28, fontSize: 14, color: "#94A3B8" }}>Alle Preise zzgl. MwSt. · Monatlich kündbar · 14 Tage kostenlos testen</p>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = React.useState(false);
  return (
    <section id="contact" style={lpStyles.contact}>
      <div style={{ position: "absolute", top: -120, right: -160, width: 800, height: 660, borderRadius: "50%", background: "radial-gradient(circle,rgba(96,165,250,.40) 0%,transparent 64%)", filter: "blur(20px)", pointerEvents: "none" }} />
      <div style={{ ...lpStyles.sectionInner, position: "relative" }}>
        <div style={lpStyles.contactGrid}>
          <div>
            <span style={{ ...lpStyles.eyebrow }}>Live-Demo</span>
            <h2 style={{ ...lpStyles.h2, color: "#fff", marginTop: 22 }}>Sehen Sie LexWhistle in Aktion.</h2>
            <p style={{ fontSize: 17.5, lineHeight: 1.6, color: "#94A3B8", marginTop: 18, maxWidth: 420 }}>
              In 15 Minuten zeigen wir Ihnen, wie Sie Ihr Unternehmen rechtssicher machen. Unverbindlich
              und kostenlos.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 30 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 11, color: "#CBD5E1", fontSize: 15 }}><Icon name="shield-check" size={19} color="#10B981" />DSGVO-konform, gehostet in Deutschland</span>
              <span style={{ display: "flex", alignItems: "center", gap: 11, color: "#CBD5E1", fontSize: 15 }}><Icon name="phone" size={19} color="#10B981" />Persönliche Beratung auf Deutsch</span>
            </div>
          </div>
          <form style={lpStyles.contactForm} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "30px 10px" }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#10B981", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px", boxShadow: "0 0 0 7px #ECFDF5" }}><Icon name="check" size={30} color="#fff" strokeWidth={2.6} /></div>
                <h3 style={{ margin: 0, fontSize: 21, fontWeight: 700, color: "#0F172A" }}>Vielen Dank!</h3>
                <p style={{ margin: "8px 0 0", fontSize: 15, color: "#64748B" }}>Wir melden uns innerhalb von 24 Stunden bei Ihnen.</p>
              </div>
            ) : (
              <React.Fragment>
                <div style={lpStyles.formRow}><label style={lpStyles.formLabel}>Unternehmen</label><input style={lpStyles.input} placeholder="Muster GmbH" /></div>
                <div style={lpStyles.formRow}><label style={lpStyles.formLabel}>Ihr Name</label><input style={lpStyles.input} placeholder="Max Mustermann" /></div>
                <div style={lpStyles.formRow}><label style={lpStyles.formLabel}>E-Mail</label><input style={lpStyles.input} placeholder="name@firma.de" /></div>
                <div style={lpStyles.formRow}><label style={lpStyles.formLabel}>Mitarbeiterzahl</label><input style={lpStyles.input} placeholder="z. B. 142" /></div>
                <button type="submit" style={lpStyles.submitBtn}><Icon name="calendar-check" size={18} color="#fff" />Demo-Termin anfragen</button>
              </React.Fragment>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={lpStyles.footer}>
      <div style={lpStyles.footerInner}>
        <div style={{ maxWidth: 280 }}>
          <img src="../../assets/logo-wordmark-dark.svg" style={{ height: 28 }} alt="LexWhistle" />
          <p style={{ fontSize: 13.5, lineHeight: 1.6, color: "#64748B", marginTop: 16 }}>Der anonyme Meldekanal nach dem Hinweisgeberschutzgesetz. Made &amp; hosted in Germany.</p>
        </div>
        <div style={lpStyles.footerLinks}>
          <div style={lpStyles.footerCol}>
            <span style={lpStyles.footerHead}>Produkt</span>
            <a style={lpStyles.footerLink} href="#steps">So funktioniert's</a>
            <a style={lpStyles.footerLink} href="#pricing">Preise</a>
            <a style={lpStyles.footerLink} href="#">Sicherheit</a>
          </div>
          <div style={lpStyles.footerCol}>
            <span style={lpStyles.footerHead}>Rechtliches</span>
            <a style={lpStyles.footerLink} href="#">Impressum</a>
            <a style={lpStyles.footerLink} href="#">Datenschutz</a>
            <a style={lpStyles.footerLink} href="#">AGB</a>
          </div>
          <div style={lpStyles.footerCol}>
            <span style={lpStyles.footerHead}>Kontakt</span>
            <a style={lpStyles.footerLink} href="#">kontakt@lexwhistle.de</a>
            <a style={lpStyles.footerLink} href="#">+49 30 1234567</a>
          </div>
        </div>
      </div>
      <div style={{ ...WRAP_FOOT }}>© 2025 LexWhistle GmbH · Alle Rechte vorbehalten</div>
    </footer>
  );
}
const WRAP_FOOT = { maxWidth: 1120, margin: "40px auto 0", padding: "20px 32px 0", borderTop: "1px solid #43608F", fontSize: 13, color: "#94A3B8" };

Object.assign(window, { Pricing, Contact, Footer });
