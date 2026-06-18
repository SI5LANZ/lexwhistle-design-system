/* ===== LexWhistle manager dashboard — shell (sidebar, topbar, icon) ===== */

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

const NAV = [
  { id: "inbox", label: "Posteingang", icon: "inbox", badge: 3 },
  { id: "all", label: "Alle Fälle", icon: "folder" },
  { id: "stats", label: "Statistiken", icon: "bar-chart-3" },
  { id: "channel", label: "Meldekanal", icon: "qr-code" },
  { id: "settings", label: "Einstellungen", icon: "settings" },
];

function Sidebar({ active, setActive }) {
  return (
    <aside style={shellStyles.sidebar}>
      <div style={shellStyles.brand}>
        <img src="../../assets/logo-mark.svg" style={{ width: 30, height: 30 }} alt="" />
        <span style={{ fontWeight: 700, fontSize: 16, color: "#fff", letterSpacing: "-.01em" }}>
          Lex<span style={{ color: "#3B82F6", fontWeight: 600 }}>Whistle</span>
        </span>
      </div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 2, padding: "0 12px" }}>
        {NAV.map((n) => (
          <button key={n.id} onClick={() => setActive(n.id)}
            style={{ ...shellStyles.navItem, ...(active === n.id ? shellStyles.navOn : {}) }}>
            <Icon name={n.icon} size={18} color={active === n.id ? "#fff" : "#94A3B8"} />
            <span style={{ flex: 1, textAlign: "left" }}>{n.label}</span>
            {n.badge && <span style={shellStyles.navBadge}>{n.badge}</span>}
          </button>
        ))}
      </nav>
      <div style={{ flex: 1 }} />
      <div style={shellStyles.org}>
        <div style={shellStyles.orgMark}>M</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#E2E8F0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Muster GmbH</div>
          <div style={{ fontSize: 11, color: "#64748B" }}>Business · 142 MA</div>
        </div>
        <Icon name="chevrons-up-down" size={15} color="#64748B" />
      </div>
    </aside>
  );
}

function TopBar({ title, count }) {
  return (
    <header style={shellStyles.topbar}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <h1 style={{ margin: 0, fontSize: 19, fontWeight: 600, letterSpacing: "-.01em", color: "#0F172A" }}>{title}</h1>
        {count != null && <span style={{ fontSize: 13, color: "#94A3B8" }}>{count} Fälle</span>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={shellStyles.search}>
          <Icon name="search" size={16} color="#94A3B8" />
          <input placeholder="Fall-ID oder Stichwort…" style={shellStyles.searchInput} />
        </div>
        <button style={shellStyles.iconBtn}><Icon name="bell" size={18} color="#475569" /></button>
        <div style={shellStyles.avatar}>GF</div>
      </div>
    </header>
  );
}

const shellStyles = {
  sidebar: { width: 234, flexShrink: 0, background: "#0F172A", display: "flex", flexDirection: "column", padding: "20px 0", borderRight: "1px solid #1E293B" },
  brand: { display: "flex", alignItems: "center", gap: 10, padding: "0 20px 22px" },
  navItem: { display: "flex", alignItems: "center", gap: 11, fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 500, color: "#94A3B8", background: "transparent", border: "none", borderRadius: 9, padding: "9px 11px", cursor: "pointer", transition: "all .12s ease" },
  navOn: { background: "#1E293B", color: "#fff" },
  navBadge: { background: "#3B82F6", color: "#fff", fontSize: 11, fontWeight: 700, padding: "1px 7px", borderRadius: 999 },
  org: { display: "flex", alignItems: "center", gap: 10, margin: "0 12px", padding: "10px 11px", borderRadius: 11, background: "#1E293B", cursor: "pointer" },
  orgMark: { width: 30, height: 30, borderRadius: 8, background: "#3B82F6", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14 },
  topbar: { height: 62, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", background: "rgba(255,255,255,.85)", backdropFilter: "blur(8px)", borderBottom: "1px solid #E2E8F0" },
  search: { display: "flex", alignItems: "center", gap: 8, background: "#F1F5F9", borderRadius: 9, padding: "8px 12px", width: 240 },
  searchInput: { border: "none", background: "transparent", outline: "none", fontFamily: "var(--font-sans)", fontSize: 13.5, color: "#0F172A", width: "100%" },
  iconBtn: { width: 36, height: 36, borderRadius: 9, border: "1px solid #E2E8F0", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
  avatar: { width: 36, height: 36, borderRadius: "50%", background: "#0F172A", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600 },
};

Object.assign(window, { Icon, Sidebar, TopBar, NAV, shellStyles });
