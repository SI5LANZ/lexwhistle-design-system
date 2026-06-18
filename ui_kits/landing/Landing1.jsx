/* ===== LexWhistle landing — nav, hero, problem, steps ===== */

function Icon({ name, size = 18, color = "currentColor", strokeWidth = 1.9, style }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = "";
      const el = document.createElement("i");
      el.setAttribute("data-lucide", name);
      ref.current.appendChild(el);
      window.lucide.createIcons({ attrs: { width: size, height: size, stroke: color, "stroke-width": strokeWidth } });
    }
  }, [name, size, color, strokeWidth]);
  return <span ref={ref} style={{ display: "inline-flex", lineHeight: 0, ...style }} />;
}

function Nav() {
  return (
    <header style={lpStyles.nav}>
      <div style={lpStyles.navInner}>
        <img src="../../assets/logo-wordmark-dark.svg" style={{ height: 30 }} alt="LexWhistle" />
        <nav style={lpStyles.navLinks}>
          <a style={lpStyles.navLink} href="#problem">Gesetz</a>
          <a style={lpStyles.navLink} href="#steps">So funktioniert's</a>
          <a style={lpStyles.navLink} href="#pricing">Preise</a>
          <a style={lpStyles.navLink} href="#contact">Kontakt</a>
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a style={{ ...lpStyles.navLink, fontWeight: 600 }} href="#">Anmelden</a>
          <a href="#contact" style={lpStyles.navCta}>Live-Demo</a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section style={lpStyles.hero}>
      <div style={lpStyles.heroGlow} />
      <div style={lpStyles.heroInner}>
        <span style={lpStyles.eyebrow}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }} />Konform mit dem Hinweisgeberschutzgesetz</span>
        <h1 style={lpStyles.heroH1}>In 5 Minuten zu<br />100 % rechtssicher.</h1>
        <p style={lpStyles.heroSub}>
          Der anonyme Meldekanal für Ihr Unternehmen — ohne App, ohne IT-Projekt, ohne juristisches
          Risiko. Pflicht für alle Unternehmen ab 50 Mitarbeitern.
        </p>
        <div style={lpStyles.heroCtas}>
          <a href="#pricing" style={lpStyles.ctaPrimary}><Icon name="shield-check" size={19} color="#fff" />Jetzt rechtssicher werden</a>
          <a href="#steps" style={lpStyles.ctaSecondary}><Icon name="play" size={17} color="#fff" />Live-Demo ansehen</a>
        </div>
        <div style={lpStyles.trustRow}>
          <span><Icon name="check" size={15} color="#10B981" />Keine Installation</span>
          <span><Icon name="check" size={15} color="#10B981" />DSGVO-konform, Server in DE</span>
          <span><Icon name="check" size={15} color="#10B981" />In 5 Minuten startklar</span>
        </div>
      </div>
      <HeroMock />
    </section>
  );
}

function HeroMock() {
  return (
    <div style={lpStyles.mock}>
      <div style={lpStyles.mockBar}>
        <span style={{ display: "flex", gap: 6 }}>
          <span style={lpStyles.dot} /><span style={lpStyles.dot} /><span style={lpStyles.dot} />
        </span>
        <span style={lpStyles.mockUrl}><Icon name="lock" size={11} color="#10B981" />app.lexwhistle.de</span>
        <span />
      </div>
      <div style={lpStyles.mockBody}>
        <div style={lpStyles.mockRow}>
          <div>
            <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".04em" }}>Sicherheitsverstoß</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#0F172A", marginTop: 3 }}>Blockierte Fluchtwege</div>
          </div>
          <span style={lpStyles.mockBadge}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "#3B82F6" }} />Neu</span>
        </div>
        <div style={lpStyles.mockBubbleL}>Ich möchte ungern auffallen, daher schreibe ich anonym.</div>
        <div style={lpStyles.mockBubbleR}>Vielen Dank. In welcher Halle war das?</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#94A3B8", marginTop: 4 }}>LW-7Q4F-2025 · Anonym</div>
      </div>
    </div>
  );
}

function Problem() {
  return (
    <section id="problem" style={lpStyles.problem}>
      <div style={lpStyles.sectionInner}>
        <span style={lpStyles.eyebrowDark}>Die gesetzliche Pflicht</span>
        <div style={lpStyles.problemGrid}>
          <h2 style={lpStyles.h2}>Kein Meldekanal?<br />Bis zu <span style={{ color: "#E11D48" }}>20.000 € Bußgeld.</span></h2>
          <p style={lpStyles.problemText}>
            Seit Ende 2023 verpflichtet das Hinweisgeberschutzgesetz alle Unternehmen ab 50
            Mitarbeitern, einen internen, anonymen Meldekanal bereitzustellen. Wer keinen einrichtet,
            riskiert empfindliche Bußgelder — und verliert das Vertrauen der eigenen Belegschaft.
          </p>
        </div>
        <div style={lpStyles.statRow}>
          <div style={lpStyles.stat}><div style={lpStyles.statNum}>20.000 €</div><div style={lpStyles.statLbl}>Bußgeld bei Verstoß</div></div>
          <div style={lpStyles.stat}><div style={lpStyles.statNum}>50+</div><div style={lpStyles.statLbl}>Mitarbeiter = Pflicht</div></div>
          <div style={lpStyles.stat}><div style={lpStyles.statNum}>5 Min.</div><div style={lpStyles.statLbl}>bis Sie konform sind</div></div>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { icon: "qr-code", n: "01", title: "QR-Code aushängen", text: "Sie erhalten ein fertiges Plakat für den Pausenraum. Mitarbeiter scannen den Code mit dem Smartphone." },
  { icon: "eye-off", n: "02", title: "Anonyme Meldung", text: "Ohne App, ohne Login: Der Hinweisgeber meldet den Missstand vollständig anonym in unter einer Minute." },
  { icon: "message-square", n: "03", title: "Rechtssicherer Chat", text: "Sie klären den Fall über einen verschlüsselten, anonymen Echtzeit-Chat — revisionssicher dokumentiert." },
];

function Steps() {
  return (
    <section id="steps" style={lpStyles.steps}>
      <div style={lpStyles.sectionInner}>
        <span style={lpStyles.eyebrow} >So funktioniert's</span>
        <h2 style={{ ...lpStyles.h2, color: "#0F172A", marginBottom: 8 }}>Drei Schritte. Null Aufwand.</h2>
        <p style={{ ...lpStyles.lead, maxWidth: 560, marginBottom: 48 }}>Vom Aushang bis zur Aufklärung — alles in einem System, das ein 60-jähriger Handwerksmeister ohne Erklärung bedient.</p>
        <div style={lpStyles.stepGrid}>
          {STEPS.map((s) => (
            <div key={s.n} style={lpStyles.stepCard}>
              <div style={lpStyles.stepIcon}><Icon name={s.icon} size={22} color="#3B82F6" /></div>
              <div style={lpStyles.stepN}>{s.n}</div>
              <h3 style={lpStyles.stepTitle}>{s.title}</h3>
              <p style={lpStyles.stepText}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Icon, Nav, Hero, Problem, Steps });
