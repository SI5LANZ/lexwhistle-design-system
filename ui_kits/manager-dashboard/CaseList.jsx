/* ===== LexWhistle manager dashboard — case list (left pane) ===== */

const STATUS = {
  neu: { label: "Neu", dot: "#3B82F6", bg: "#DBEAFE", fg: "#1D4ED8" },
  bearb: { label: "In Bearbeitung", dot: "#F59E0B", bg: "#FEF3C7", fg: "#B45309" },
  zu: { label: "Geschlossen", dot: "#10B981", bg: "#D1FAE5", fg: "#047857" },
  over: { label: "Überfällig", dot: "#E11D48", bg: "#FFE4E6", fg: "#BE123C" },
};

function StatusBadge({ s }) {
  const v = STATUS[s];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 600, padding: "3px 9px", borderRadius: 999, background: v.bg, color: v.fg }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: v.dot }} />{v.label}
    </span>
  );
}

const FILTERS = [["offen", "Offen"], ["all", "Alle"], ["zu", "Geschlossen"]];

function CaseList({ cases, activeId, onSelect }) {
  const [filter, setFilter] = React.useState("offen");
  const shown = cases.filter((c) => filter === "all" ? true : filter === "zu" ? c.status === "zu" : c.status !== "zu");
  return (
    <div style={listStyles.wrap}>
      <div style={listStyles.tabs}>
        {FILTERS.map(([id, label]) => (
          <button key={id} onClick={() => setFilter(id)}
            style={{ ...listStyles.tab, ...(filter === id ? listStyles.tabOn : {}) }}>{label}</button>
        ))}
      </div>
      <div style={listStyles.scroll}>
        {shown.map((c) => (
          <button key={c.id} onClick={() => onSelect(c.id)}
            style={{ ...listStyles.row, ...(activeId === c.id ? listStyles.rowOn : {}) }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={listStyles.cat}>{c.category}</span>
              <span style={listStyles.time}>{c.time}</span>
            </div>
            <div style={listStyles.title}>{c.title}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 9 }}>
              <span style={listStyles.id}>{c.id}</span>
              <StatusBadge s={c.status} />
            </div>
            {c.unread > 0 && <span style={listStyles.unread} />}
          </button>
        ))}
      </div>
    </div>
  );
}

const listStyles = {
  wrap: { width: 360, flexShrink: 0, borderRight: "1px solid #E2E8F0", background: "#fff", display: "flex", flexDirection: "column" },
  tabs: { display: "flex", gap: 6, padding: "14px 16px", borderBottom: "1px solid #F1F5F9" },
  tab: { fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 500, color: "#64748B", background: "transparent", border: "none", borderRadius: 8, padding: "6px 11px", cursor: "pointer" },
  tabOn: { background: "#0F172A", color: "#fff" },
  scroll: { flex: 1, overflowY: "auto", padding: "8px 10px" },
  row: { position: "relative", width: "100%", textAlign: "left", border: "1px solid transparent", borderRadius: 12, padding: "13px 14px", background: "transparent", cursor: "pointer", marginBottom: 2, transition: "all .1s ease" },
  rowOn: { background: "#F8FAFC", border: "1px solid #E2E8F0", boxShadow: "var(--shadow-xs)" },
  cat: { fontSize: 11.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".04em", color: "#94A3B8" },
  time: { fontSize: 11.5, color: "#94A3B8" },
  title: { fontSize: 14.5, fontWeight: 600, color: "#0F172A", lineHeight: 1.35, letterSpacing: "-.01em" },
  id: { fontFamily: "var(--font-mono)", fontSize: 12, color: "#94A3B8" },
  unread: { position: "absolute", top: 15, right: 0, width: 7, height: 7, borderRadius: "50%", background: "#3B82F6" },
};

Object.assign(window, { CaseList, StatusBadge, STATUS });
