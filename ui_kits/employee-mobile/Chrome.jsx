/* ===== Shared chrome for the LexWhistle employee mobile kit =====
   Exposes: PhoneFrame, BrandHeader, ReassureBar, Field, BigButton, lucide helper */

function Icon({ name, size = 20, color = "currentColor", strokeWidth = 1.9, style }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = "";
      const el = document.createElement("i");
      el.setAttribute("data-lucide", name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        attrs: { width: size, height: size, stroke: color, "stroke-width": strokeWidth },
        nameAttr: "data-lucide",
      });
    }
  }, [name, size, color, strokeWidth]);
  return <span ref={ref} style={{ display: "inline-flex", lineHeight: 0, ...style }} />;
}

/* iPhone-style frame, no app chrome — it's a mobile *web page* */
function PhoneFrame({ children, url = "melden.musterfirma.de" }) {
  return (
    <div style={pmStyles.frame}>
      <div style={pmStyles.notch} />
      <div style={pmStyles.statusbar}>
        <span>9:41</span>
        <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <Icon name="signal" size={15} color="#0F172A" />
          <Icon name="wifi" size={15} color="#0F172A" />
          <Icon name="battery-full" size={17} color="#0F172A" />
        </span>
      </div>
      <div style={pmStyles.urlbar}>
        <Icon name="lock" size={12} color="#10B981" />
        <span style={{ color: "#64748B", fontSize: 13 }}>{url}</span>
      </div>
      <div style={pmStyles.screen}>{children}</div>
    </div>
  );
}

/* Whitelabel header — customer's own logo sits here */
function BrandHeader({ company = "Muster GmbH" }) {
  return (
    <div style={pmStyles.brandHeader}>
      <div style={pmStyles.custLogo}>
        <div style={pmStyles.custMark}>{company.charAt(0)}</div>
        <span style={{ fontWeight: 600, fontSize: 15, color: "#0F172A" }}>{company}</span>
      </div>
      <span style={pmStyles.poweredBy}>
        Meldekanal · <strong style={{ color: "#334155" }}>LexWhistle</strong>
      </span>
    </div>
  );
}

function ReassureBar() {
  return (
    <div style={pmStyles.reassure}>
      <Icon name="eye-off" size={16} color="#047857" />
      <span>100 % anonym — keine IP-Adresse, kein Name, kein Gerät wird gespeichert.</span>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={pmStyles.label}>{label}</label>
      {children}
      {hint && <div style={pmStyles.hint}>{hint}</div>}
    </div>
  );
}

function BigButton({ children, onClick, disabled, icon, variant = "primary", busy }) {
  const base = variant === "primary" ? pmStyles.btnPrimary : pmStyles.btnGhost;
  return (
    <button onClick={onClick} disabled={disabled || busy}
      style={{ ...pmStyles.bigBtn, ...base, ...(disabled ? pmStyles.btnDisabled : {}) }}>
      {busy ? <span style={pmStyles.spinner} /> : icon && <Icon name={icon} size={19} color={variant === "primary" ? "#fff" : "#0F172A"} />}
      {children}
    </button>
  );
}

const pmStyles = {
  frame: { width: 390, background: "#fff", borderRadius: 46, padding: "0 0 14px", position: "relative",
    boxShadow: "0 30px 70px -20px rgba(15,23,42,.45), 0 0 0 11px #0F172A, 0 0 0 12px #1E293B", overflow: "hidden", fontFamily: "var(--font-sans)" },
  notch: { position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 150, height: 30, background: "#0F172A", borderRadius: "0 0 18px 18px", zIndex: 5 },
  statusbar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 28px 6px", fontSize: 14, fontWeight: 600, color: "#0F172A" },
  urlbar: { display: "flex", gap: 7, alignItems: "center", justifyContent: "center", padding: "8px 0 10px", background: "#F1F5F9", margin: "0 14px", borderRadius: 10 },
  screen: { padding: "0", maxHeight: 720, overflowY: "auto" },
  brandHeader: { display: "flex", flexDirection: "column", gap: 10, alignItems: "center", padding: "26px 24px 18px", borderBottom: "1px solid #F1F5F9" },
  custLogo: { display: "flex", alignItems: "center", gap: 10 },
  custMark: { width: 34, height: 34, borderRadius: 9, background: "#0F172A", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16 },
  poweredBy: { fontSize: 11, color: "#94A3B8", letterSpacing: ".02em" },
  reassure: { display: "flex", gap: 9, alignItems: "flex-start", background: "#ECFDF5", color: "#047857", fontSize: 12.5, lineHeight: 1.45, padding: "11px 13px", borderRadius: 12, margin: "0 0 22px" },
  label: { display: "block", fontSize: 14, fontWeight: 600, color: "#0F172A", marginBottom: 8 },
  hint: { fontSize: 12, color: "#94A3B8", marginTop: 6 },
  bigBtn: { width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 9, fontFamily: "var(--font-sans)", fontSize: 16, fontWeight: 600, borderRadius: 13, padding: "15px 18px", cursor: "pointer", border: "1px solid transparent", transition: "all .15s ease" },
  btnPrimary: { background: "#3B82F6", color: "#fff" },
  btnGhost: { background: "#fff", color: "#0F172A", border: "1px solid #CBD5E1" },
  btnDisabled: { background: "#E2E8F0", color: "#94A3B8", cursor: "not-allowed" },
  spinner: { width: 17, height: 17, border: "2.5px solid rgba(255,255,255,.4)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin .7s linear infinite" },
};

Object.assign(window, { Icon, PhoneFrame, BrandHeader, ReassureBar, Field, BigButton, pmStyles });
