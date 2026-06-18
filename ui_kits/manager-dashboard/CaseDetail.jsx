/* ===== LexWhistle manager dashboard — case detail + anonymous chat (right pane) ===== */

function MetaPill({ icon, label, value }) {
  return (
    <div style={detailStyles.meta}>
      <Icon name={icon} size={15} color="#94A3B8" />
      <span style={{ color: "#94A3B8" }}>{label}</span>
      <span style={{ color: "#334155", fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function CaseDetail({ c, onSend, onAdvance }) {
  const [draft, setDraft] = React.useState("");
  const threadRef = React.useRef(null);
  React.useEffect(() => { if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight; }, [c.messages]);
  if (!c) return null;
  const send = () => { if (draft.trim()) { onSend(c.id, draft.trim()); setDraft(""); } };

  return (
    <div style={detailStyles.wrap}>
      <div style={detailStyles.header}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 7 }}>
            <span style={{ fontSize: 11.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".04em", color: "#94A3B8" }}>{c.category}</span>
            <StatusBadge s={c.status} />
          </div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700, letterSpacing: "-.02em", color: "#0F172A" }}>{c.title}</h2>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={detailStyles.ghostBtn}><Icon name="archive" size={16} color="#475569" />Archivieren</button>
          {c.status !== "zu" && <button style={detailStyles.primaryBtn} onClick={() => onAdvance(c.id)}>
            <Icon name="check" size={16} color="#fff" />{c.status === "neu" ? "Bearbeiten" : "Fall schließen"}</button>}
        </div>
      </div>

      <div style={detailStyles.metaRow}>
        <MetaPill icon="hash" label="Fall-ID" value={c.id} />
        <MetaPill icon="calendar" label="Eingegangen" value={c.received} />
        <MetaPill icon="eye-off" label="Melder" value="Anonym" />
        <MetaPill icon="map-pin" label="Standort" value={c.location} />
      </div>

      <div ref={threadRef} style={detailStyles.thread}>
        <div style={detailStyles.original}>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: "#94A3B8", marginBottom: 7, textTransform: "uppercase", letterSpacing: ".04em" }}>Ursprüngliche Meldung</div>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "#334155" }}>{c.body}</p>
        </div>
        <div style={detailStyles.daySep}><span style={{ background: "#F8FAFC", padding: "0 12px", fontSize: 11.5, color: "#94A3B8", position: "relative", zIndex: 1 }}>Anonymer Chat · verschlüsselt</span><span style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 1, background: "#E2E8F0" }} /></div>
        {c.messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "me" ? "flex-end" : "flex-start" }}>
            <div style={{ ...detailStyles.bubble, ...(m.from === "me" ? detailStyles.mine : detailStyles.theirs) }}>
              {m.text}<span style={{ ...detailStyles.time, color: m.from === "me" ? "rgba(255,255,255,.7)" : "#94A3B8" }}>{m.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={detailStyles.composer}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Nachricht an den anonymen Melder…" style={detailStyles.input} />
        <button onClick={send} style={detailStyles.sendBtn}><Icon name="send" size={17} color="#fff" />Senden</button>
      </div>
    </div>
  );
}

const detailStyles = {
  wrap: { flex: 1, display: "flex", flexDirection: "column", background: "#F8FAFC", minWidth: 0 },
  header: { display: "flex", alignItems: "flex-start", gap: 16, padding: "20px 26px 16px", background: "#fff", borderBottom: "1px solid #E2E8F0" },
  ghostBtn: { display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "#475569", background: "#fff", border: "1px solid #CBD5E1", borderRadius: 9, padding: "8px 13px", cursor: "pointer", whiteSpace: "nowrap" },
  primaryBtn: { display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "#fff", background: "#3B82F6", border: "1px solid transparent", borderRadius: 9, padding: "8px 13px", cursor: "pointer", whiteSpace: "nowrap" },
  metaRow: { display: "flex", gap: 22, flexWrap: "wrap", padding: "13px 26px", background: "#fff", borderBottom: "1px solid #E2E8F0" },
  meta: { display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontFamily: "var(--font-sans)" },
  thread: { flex: 1, overflowY: "auto", padding: "22px 26px", display: "flex", flexDirection: "column", gap: 10 },
  original: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: "16px 18px", boxShadow: "var(--shadow-xs)" },
  daySep: { textAlign: "center", margin: "8px 0", position: "relative" },
  bubble: { maxWidth: "62%", fontSize: 14.5, lineHeight: 1.45, padding: "10px 14px 17px", borderRadius: 16, position: "relative" },
  mine: { background: "#3B82F6", color: "#fff", borderBottomRightRadius: 5 },
  theirs: { background: "#fff", color: "#0F172A", border: "1px solid #E2E8F0", borderBottomLeftRadius: 5 },
  time: { position: "absolute", right: 13, bottom: 5, fontSize: 10 },
  composer: { display: "flex", gap: 10, padding: "14px 26px", background: "#fff", borderTop: "1px solid #E2E8F0" },
  input: { flex: 1, fontFamily: "var(--font-sans)", fontSize: 14.5, color: "#0F172A", background: "#F1F5F9", border: "1px solid transparent", borderRadius: 10, padding: "11px 15px", outline: "none" },
  sendBtn: { display: "inline-flex", alignItems: "center", gap: 7, fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 600, color: "#fff", background: "#0F172A", border: "none", borderRadius: 10, padding: "0 18px", cursor: "pointer" },
};

Object.assign(window, { CaseDetail });
