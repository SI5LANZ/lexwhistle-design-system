/* ===== LexWhistle employee mobile — anonymous chat (whistleblower side) ===== */

function AnonChat({ caseId, messages, onSend }) {
  const [draft, setDraft] = React.useState("");
  const endRef = React.useRef(null);
  React.useEffect(() => { if (endRef.current) endRef.current.scrollTop = endRef.current.scrollHeight; }, [messages]);
  const send = () => { if (draft.trim()) { onSend(draft.trim()); setDraft(""); } };
  return (
    <div style={{ display: "flex", flexDirection: "column", height: 620 }}>
      <div style={chatStyles.head}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#0F172A" }}>Anonymer Chat</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#94A3B8" }}>{caseId}</div>
        </div>
        <span style={chatStyles.secure}><Icon name="lock" size={12} color="#047857" />Verschlüsselt</span>
      </div>

      <div ref={endRef} style={chatStyles.thread}>
        <div style={chatStyles.daySep}>Heute</div>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "me" ? "flex-end" : "flex-start" }}>
            <div style={{ ...chatStyles.bubble, ...(m.from === "me" ? chatStyles.mine : chatStyles.theirs) }}>
              {m.from !== "me" && <div style={chatStyles.sender}>Fallbearbeiter</div>}
              {m.text}
              <span style={{ ...chatStyles.time, color: m.from === "me" ? "rgba(255,255,255,.7)" : "#94A3B8" }}>{m.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={chatStyles.composer}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Anonym antworten…" style={chatStyles.input} />
        <button onClick={send} style={chatStyles.sendBtn}><Icon name="arrow-up" size={20} color="#fff" strokeWidth={2.4} /></button>
      </div>
    </div>
  );
}

const chatStyles = {
  head: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 22px", borderBottom: "1px solid #F1F5F9" },
  secure: { display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 600, color: "#047857", background: "#ECFDF5", padding: "4px 9px", borderRadius: 999 },
  thread: { flex: 1, overflowY: "auto", padding: "18px 18px", display: "flex", flexDirection: "column", gap: 8, background: "#F8FAFC" },
  daySep: { textAlign: "center", fontSize: 11.5, color: "#94A3B8", margin: "2px 0 8px" },
  bubble: { maxWidth: "78%", fontSize: 14.5, lineHeight: 1.45, padding: "10px 13px 18px", borderRadius: 18, position: "relative" },
  mine: { background: "#3B82F6", color: "#fff", borderBottomRightRadius: 5 },
  theirs: { background: "#fff", color: "#0F172A", border: "1px solid #E2E8F0", borderBottomLeftRadius: 5 },
  sender: { fontSize: 11, fontWeight: 600, color: "#64748B", marginBottom: 3 },
  time: { position: "absolute", right: 12, bottom: 5, fontSize: 10 },
  composer: { display: "flex", gap: 9, alignItems: "center", padding: "12px 16px", borderTop: "1px solid #F1F5F9", background: "#fff" },
  input: { flex: 1, fontFamily: "var(--font-sans)", fontSize: 15, color: "#0F172A", background: "#F1F5F9", border: "1px solid transparent", borderRadius: 999, padding: "11px 16px", outline: "none" },
  sendBtn: { width: 40, height: 40, flexShrink: 0, borderRadius: "50%", background: "#3B82F6", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
};

Object.assign(window, { AnonChat });
