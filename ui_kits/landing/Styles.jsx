/* ===== LexWhistle landing — shared style tokens (window.lpStyles) ===== */
const WRAP = { maxWidth: 1120, margin: "0 auto", padding: "0 32px" };

const lpStyles = {
  /* nav */
  nav: { position: "sticky", top: 0, zIndex: 50, background: "rgba(42,62,105,.78)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,.1)" },
  navInner: { ...WRAP, height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" },
  navLinks: { display: "flex", gap: 30 },
  navLink: { fontFamily: "var(--font-sans)", fontSize: 14.5, color: "#CBD5E1", textDecoration: "none", fontWeight: 500, whiteSpace: "nowrap" },
  navCta: { fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 600, color: "#0F172A", background: "#fff", padding: "9px 16px", borderRadius: 9, textDecoration: "none", whiteSpace: "nowrap" },

  /* hero */
  hero: { position: "relative", background: "linear-gradient(180deg,#3A568F 0%,#2A3E69 58%,#22325A 100%)", overflow: "hidden", paddingBottom: 90 },
  heroGlow: { position: "absolute", top: -180, left: "50%", transform: "translateX(-50%)", width: 1040, height: 700, background: "radial-gradient(circle,rgba(96,165,250,.42) 0%,transparent 64%)", filter: "blur(16px)", pointerEvents: "none" },
  heroInner: { ...WRAP, position: "relative", textAlign: "center", paddingTop: 80 },
  eyebrow: { display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "#CBD5E1", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", padding: "7px 14px", borderRadius: 999, letterSpacing: ".01em" },
  heroH1: { margin: "26px 0 0", fontSize: 60, lineHeight: 1.05, fontWeight: 700, letterSpacing: "-.03em", color: "#fff", textWrap: "balance" },
  heroSub: { margin: "22px auto 0", maxWidth: 600, fontSize: 19, lineHeight: 1.55, color: "#94A3B8", textWrap: "pretty" },
  heroCtas: { display: "flex", gap: 13, justifyContent: "center", marginTop: 34 },
  ctaPrimary: { display: "inline-flex", alignItems: "center", gap: 9, fontFamily: "var(--font-sans)", fontSize: 16, fontWeight: 600, color: "#fff", background: "#3B82F6", padding: "14px 24px", borderRadius: 12, textDecoration: "none", boxShadow: "0 8px 24px -6px rgba(59,130,246,.5)" },
  ctaSecondary: { display: "inline-flex", alignItems: "center", gap: 9, fontFamily: "var(--font-sans)", fontSize: 16, fontWeight: 600, color: "#fff", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.15)", padding: "14px 22px", borderRadius: 12, textDecoration: "none" },
  trustRow: { display: "flex", gap: 26, justifyContent: "center", marginTop: 30, flexWrap: "wrap", fontFamily: "var(--font-sans)", fontSize: 14, color: "#CBD5E1" },

  /* hero product mock */
  mock: { ...WRAP, position: "relative", marginTop: 56, maxWidth: 720, background: "#fff", borderRadius: 18, padding: 0, overflow: "hidden", boxShadow: "0 40px 90px -30px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.06)" },
  mockBar: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 18px", borderBottom: "1px solid #E2E8F0", background: "#F8FAFC" },
  dot: { width: 11, height: 11, borderRadius: "50%", background: "#E2E8F0" },
  mockUrl: { display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: 12.5, color: "#64748B" },
  mockBody: { padding: "22px 26px 26px", display: "flex", flexDirection: "column", gap: 12 },
  mockRow: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  mockBadge: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, padding: "4px 11px", borderRadius: 999, background: "#DBEAFE", color: "#1D4ED8" },
  mockBubbleL: { alignSelf: "flex-start", maxWidth: "70%", fontSize: 14.5, lineHeight: 1.45, padding: "10px 14px", borderRadius: 16, borderBottomLeftRadius: 5, background: "#F1F5F9", color: "#0F172A" },
  mockBubbleR: { alignSelf: "flex-end", maxWidth: "70%", fontSize: 14.5, lineHeight: 1.45, padding: "10px 14px", borderRadius: 16, borderBottomRightRadius: 5, background: "#3B82F6", color: "#fff" },

  /* problem */
  problem: { background: "#fff", padding: "96px 0" },
  sectionInner: { ...WRAP },
  eyebrowDark: { display: "inline-block", fontFamily: "var(--font-sans)", fontSize: 12.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", color: "#3B82F6", marginBottom: 18 },
  problemGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" },
  h2: { margin: 0, fontSize: 40, lineHeight: 1.12, fontWeight: 700, letterSpacing: "-.025em", color: "#0F172A", textWrap: "balance" },
  problemText: { margin: 0, fontSize: 17, lineHeight: 1.65, color: "#64748B", textWrap: "pretty" },
  statRow: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginTop: 56 },
  stat: { background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 16, padding: "28px 26px" },
  statNum: { fontFamily: "var(--font-sans)", fontSize: 38, fontWeight: 700, letterSpacing: "-.03em", color: "#0F172A" },
  statLbl: { fontSize: 14.5, color: "#64748B", marginTop: 6 },

  /* steps */
  steps: { background: "#F8FAFC", padding: "96px 0", borderTop: "1px solid #E2E8F0", borderBottom: "1px solid #E2E8F0" },
  lead: { fontSize: 18, lineHeight: 1.6, color: "#64748B" },
  stepGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 },
  stepCard: { position: "relative", background: "#fff", border: "1px solid #E2E8F0", borderRadius: 18, padding: "30px 28px", boxShadow: "var(--shadow-sm)" },
  stepIcon: { width: 50, height: 50, borderRadius: 13, background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 },
  stepN: { position: "absolute", top: 28, right: 28, fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 600, color: "#CBD5E1" },
  stepTitle: { margin: "0 0 8px", fontSize: 20, fontWeight: 600, letterSpacing: "-.01em", color: "#0F172A" },
  stepText: { margin: 0, fontSize: 15, lineHeight: 1.6, color: "#64748B" },

  /* pricing */
  pricing: { background: "#fff", padding: "96px 0" },
  pricingHead: { textAlign: "center", marginBottom: 56 },
  pricingGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, alignItems: "stretch" },
  priceCard: { display: "flex", flexDirection: "column", background: "#fff", border: "1px solid #E2E8F0", borderRadius: 20, padding: "32px 30px" },
  priceCardFeat: { display: "flex", flexDirection: "column", background: "#2A3E69", border: "1px solid #43608F", borderRadius: 20, padding: "32px 30px", boxShadow: "0 24px 50px -18px rgba(34,50,90,.5)", position: "relative" },
  popBadge: { position: "absolute", top: 24, right: 24, fontSize: 11.5, fontWeight: 700, color: "#0F172A", background: "#10B981", padding: "4px 11px", borderRadius: 999 },
  planName: { fontSize: 15, fontWeight: 600, letterSpacing: ".02em", textTransform: "uppercase" },
  planPrice: { display: "flex", alignItems: "baseline", gap: 4, margin: "14px 0 4px" },
  planNum: { fontSize: 46, fontWeight: 700, letterSpacing: "-.03em" },
  planPer: { fontSize: 15, fontWeight: 500 },
  planDesc: { fontSize: 14.5, lineHeight: 1.5, marginBottom: 24 },
  featList: { listStyle: "none", padding: 0, margin: "0 0 28px", display: "flex", flexDirection: "column", gap: 13, flex: 1 },
  featItem: { display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14.5, lineHeight: 1.4 },
  planCta: { display: "block", textAlign: "center", fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 600, padding: "13px", borderRadius: 11, textDecoration: "none" },

  /* contact */
  contact: { position: "relative", overflow: "hidden", background: "linear-gradient(180deg,#2A3E69,#22325A)", padding: "96px 0" },
  contactGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" },
  contactForm: { background: "#fff", borderRadius: 20, padding: "32px 30px", boxShadow: "0 30px 70px -25px rgba(0,0,0,.5)" },
  formRow: { marginBottom: 16 },
  formLabel: { display: "block", fontSize: 13.5, fontWeight: 600, color: "#0F172A", marginBottom: 7 },
  input: { width: "100%", boxSizing: "border-box", fontFamily: "var(--font-sans)", fontSize: 14.5, color: "#0F172A", background: "#fff", border: "1px solid #CBD5E1", borderRadius: 10, padding: "11px 13px", outline: "none" },
  submitBtn: { width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "var(--font-sans)", fontSize: 15.5, fontWeight: 600, color: "#fff", background: "#3B82F6", border: "none", borderRadius: 11, padding: "14px", cursor: "pointer", marginTop: 4 },

  /* footer */
  footer: { background: "#22325A", padding: "56px 0 40px", borderTop: "1px solid #43608F" },
  footerInner: { ...WRAP, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 40, flexWrap: "wrap" },
  footerLinks: { display: "flex", gap: 60, flexWrap: "wrap" },
  footerCol: { display: "flex", flexDirection: "column", gap: 11 },
  footerHead: { fontSize: 12.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", color: "#64748B", marginBottom: 4 },
  footerLink: { fontSize: 14, color: "#94A3B8", textDecoration: "none" },
};

Object.assign(window, { lpStyles });
