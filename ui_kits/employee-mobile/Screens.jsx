/* ===== LexWhistle employee mobile — the screens ===== */

const CATEGORIES = ["Diebstahl / Betrug", "Mobbing / Belästigung", "Sicherheitsverstoß", "Korruption / Bestechung", "Datenschutz", "Sonstiges"];

function ReportForm({ state, set, onSubmit }) {
  const valid = state.category && state.message.trim().length > 12;
  return (
    <div style={{ padding: "22px 24px 8px" }}>
      <h1 style={scrStyles.h1}>Ihre Meldung</h1>
      <p style={scrStyles.sub}>Beschreiben Sie den Missstand. Niemand kann Rückschlüsse auf Sie ziehen.</p>
      <ReassureBar />
      <Field label="Kategorie">
        <div style={scrStyles.chips}>
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => set({ category: c })}
              style={{ ...scrStyles.chip, ...(state.category === c ? scrStyles.chipOn : {}) }}>
              {c}
            </button>
          ))}
        </div>
      </Field>
      <Field label="Ihre Meldung" hint={`${state.message.length} Zeichen · mind. 12`}>
        <textarea value={state.message} onChange={(e) => set({ message: e.target.value })}
          placeholder="Was ist passiert? Wann und wo? Wer ist beteiligt?"
          style={scrStyles.textarea} />
      </Field>
      <Field label="Anhang (optional)">
        <button style={scrStyles.attach}><Icon name="paperclip" size={16} color="#64748B" />Foto oder Dokument hinzufügen</button>
      </Field>
      <div style={{ height: 6 }} />
      <BigButton icon="send" disabled={!valid} onClick={onSubmit}>Anonym absenden</BigButton>
      <p style={scrStyles.legal}>Mit dem Absenden bestätigen Sie, dass Ihre Angaben nach bestem Wissen erfolgen.</p>
    </div>
  );
}

function Submitting() {
  return (
    <div style={scrStyles.center}>
      <span style={{ ...pmStyles.spinner, width: 34, height: 34, borderWidth: 3, borderColor: "rgba(59,130,246,.25)", borderTopColor: "#3B82F6" }} />
      <p style={{ color: "#64748B", fontSize: 15, marginTop: 22 }}>Meldung wird verschlüsselt übermittelt…</p>
    </div>
  );
}

function Confirmation({ caseId, onTrack }) {
  return (
    <div style={{ padding: "30px 24px" }}>
      <div style={scrStyles.successBurst}><Icon name="check" size={34} color="#fff" strokeWidth={2.6} /></div>
      <h1 style={{ ...scrStyles.h1, textAlign: "center", marginTop: 22 }}>Meldung übermittelt</h1>
      <p style={{ ...scrStyles.sub, textAlign: "center" }}>Vielen Dank. Ihre Meldung ist sicher beim Verantwortlichen eingegangen.</p>

      <div style={scrStyles.idCard}>
        <span style={scrStyles.idLabel}>Ihre vertrauliche Fall-ID</span>
        <span style={scrStyles.idValue}>{caseId}</span>
        <span style={scrStyles.idHint}>Notieren Sie diese ID. Nur damit können Sie anonym auf Rückfragen antworten.</span>
      </div>

      <div style={scrStyles.steps}>
        <div style={scrStyles.stepRow}><Icon name="shield-check" size={18} color="#10B981" /><span>Ihre Identität bleibt geschützt — immer.</span></div>
        <div style={scrStyles.stepRow}><Icon name="message-square" size={18} color="#3B82F6" /><span>Antworten Sie auf Rückfragen im anonymen Chat.</span></div>
        <div style={scrStyles.stepRow}><Icon name="clock" size={18} color="#64748B" /><span>Sie erhalten innerhalb von 7 Tagen eine Eingangsbestätigung.</span></div>
      </div>

      <BigButton icon="message-square" onClick={onTrack}>Zum anonymen Chat</BigButton>
    </div>
  );
}

const scrStyles = {
  h1: { margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-.02em", color: "#0F172A" },
  sub: { margin: "6px 0 20px", fontSize: 14.5, lineHeight: 1.5, color: "#64748B" },
  chips: { display: "flex", flexWrap: "wrap", gap: 8 },
  chip: { fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 500, color: "#334155", background: "#fff", border: "1px solid #CBD5E1", borderRadius: 999, padding: "8px 13px", cursor: "pointer", transition: "all .12s ease" },
  chipOn: { background: "#0F172A", color: "#fff", borderColor: "#0F172A" },
  textarea: { width: "100%", boxSizing: "border-box", fontFamily: "var(--font-sans)", fontSize: 15, lineHeight: 1.5, color: "#0F172A", background: "#fff", border: "1px solid #CBD5E1", borderRadius: 12, padding: "13px 14px", minHeight: 120, resize: "none", outline: "none" },
  attach: { width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "var(--font-sans)", fontSize: 14, color: "#64748B", background: "#F8FAFC", border: "1px dashed #CBD5E1", borderRadius: 12, padding: "13px", cursor: "pointer" },
  legal: { fontSize: 11.5, color: "#94A3B8", textAlign: "center", lineHeight: 1.5, margin: "14px 4px 0" },
  center: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 420 },
  successBurst: { width: 72, height: 72, borderRadius: "50%", background: "#10B981", display: "flex", alignItems: "center", justifyContent: "center", margin: "8px auto 0", boxShadow: "0 0 0 8px #ECFDF5", animation: "pop .4s cubic-bezier(.2,1.2,.4,1)" },
  idCard: { background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 16, padding: "18px 18px", textAlign: "center", margin: "24px 0" },
  idLabel: { display: "block", fontSize: 11.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".05em", color: "#94A3B8" },
  idValue: { display: "block", fontFamily: "var(--font-mono)", fontSize: 26, fontWeight: 600, color: "#0F172A", letterSpacing: ".04em", margin: "8px 0 10px" },
  idHint: { display: "block", fontSize: 12, color: "#64748B", lineHeight: 1.45 },
  steps: { display: "flex", flexDirection: "column", gap: 14, margin: "4px 0 26px" },
  stepRow: { display: "flex", gap: 11, alignItems: "center", fontSize: 13.5, color: "#334155", lineHeight: 1.4 },
};

Object.assign(window, { ReportForm, Submitting, Confirmation, CATEGORIES });
