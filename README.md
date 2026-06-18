# LexWhistle — Design System

> **LexWhistle** is a B2B micro-SaaS **whistleblower / Hinweisgeber platform** for the German market.
> Since the *Hinweisgeberschutzgesetz* (Whistleblower Protection Act, in force since late 2023),
> every German company with **50+ employees** must provide an internal, fully anonymous reporting
> channel. Non-compliance carries fines up to **€20,000**. LexWhistle makes a company compliant
> "in 5 minutes."

This repository is the **brand + UI foundation**: tokens, type, logo, iconography rules, and
high-fidelity UI-kit recreations of the three product surfaces.

---

## The product in one breath

1. **Employee** scans a QR code on a break-room poster → lands on a **mobile web page** (no app
   install) → types a concern **100% anonymously** (theft, bullying, safety violations) and picks a
   category → gets a **case ID**.
2. **Manager / GF** logs into a **desktop dashboard** → sees the report → talks to the (still
   anonymous) employee via a **real-time, iMessage-style chat** to resolve the case.

**Audience:** German *Geschäftsführer*, HR leads, *Mittelstand* owners — incl. a 60-year-old
*Handwerksmeister* who must operate it in 30 seconds without instruction.

**Two feelings the design must radiate at first glance:** absolute **discretion (security)** and
**lawyerly seriousness (Seriosität)**. Never playful, never bureaucratic *Behörden*-software.

---

## Design philosophy — the "Apple / Vercel standard"

- Absolute simplicity & minimalism; **extreme white space**.
- Razor-sharp edges, subtle/refined shadows (never heavy drop shadows).
- Intuitive guidance — one obvious action per screen.
- Built to pair with the engineer's stack: **Tailwind CSS + shadcn/ui**. Our tokens map 1:1 onto the
  Tailwind `slate` ramp + `blue`/`emerald` accents, so design and code stay in sync.

---

## Sources & provenance

This brand was created **from a written briefing** (LexWhistle, B2B-SaaS). There is **no upstream
codebase or Figma** — LexWhistle is greenfield. Everything here is original to this project:

- **Palette & type direction:** specified in the briefing (Deep Navy `#0F172A`, Slate `#64748B`,
  background `#F8FAFC`, accent Digital Blue `#3B82F6` / Mint `#10B981`; sans-serif Inter / SF Pro /
  Geist).
- **Typeface chosen:** **Geist Sans + Geist Mono** (the Vercel family) — best matches the requested
  "Vercel standard" and sidesteps the Inter cliché. ⚠️ *See "Fonts" below — currently loaded from
  Google Fonts CDN; flag if you need self-hosted `.woff2` files.*
- **Icons:** **Lucide** (the icon set shadcn/ui ships with), linked from CDN. See ICONOGRAPHY.

If you (the reader) later add a real codebase or Figma, record the links here.

---

## CONTENT FUNDAMENTALS — how LexWhistle writes

The product is **German-language**, B2B, and reassuring. Marketing may mix in light English tech
terms; the product UI stays clean German.

- **Voice:** calm, precise, authoritative — a trusted advisor, not a salesman, never alarmist even
  when discussing fines. Confidence through brevity.
- **Address:** formal **"Sie"** everywhere (this is German B2B for executives — never "du").
  English surfaces use plain, direct "you."
- **Casing:** Sentence case for headings and buttons (`Anonym absenden`, not `ANONYM ABSENDEN`).
  Eyebrows/overlines may be uppercase with wide tracking. Respect German noun capitalization.
- **Tone by surface:**
  - *Employee mobile:* maximally reassuring + safe. Lead with the promise of anonymity.
    e.g. *"Ihre Meldung ist zu 100 % anonym. Es werden keine IP-Adressen oder Namen gespeichert."*
  - *Manager dashboard:* terse, functional, professional. Status words: *Neu · In Bearbeitung ·
    Geschlossen.*
  - *Landing page:* confident outcome-claims with a compliance edge.
    Hero: **"In 5 Minuten zu 100 % rechtssicher."** Problem framing names the **€20.000** fine plainly.
- **Numbers:** German formatting — `20.000 €`, `99 €/Monat`, `100 %` (space before %). Case IDs are
  monospace, e.g. `LW-7Q4F-2025`.
- **Emoji:** **Never.** No emoji anywhere — it would undercut discretion + seriousness.
- **Punctuation:** real characters — `–` (en dash), `…`, German quotes „…" in body copy where
  natural. No exclamation-mark hype.
- **What we avoid:** legalese walls, fear-mongering, startup-y slang, ALL-CAPS shouting, playful
  microcopy.

**Specimen lines**
- CTA: `Jetzt rechtssicher werden` · `Live-Demo ansehen` · `Anonym absenden`
- Reassurance: `Ihre Identität bleibt geschützt – immer.`
- Success: `Meldung erfolgreich übermittelt.` + the generated ID.
- Pricing eyebrow: `Transparente Preise. Keine versteckten Kosten.`

---

## VISUAL FOUNDATIONS

**Palette.** Dominant **Deep Navy `#0F172A`** (the brand anchor — headers, footers, primary text,
the logo tile). **Slate ramp** (`#475569`→`#E2E8F0`) for secondary text, borders, dividers, muted
surfaces. Backgrounds are **clean white `#FFFFFF`** for cards over a soft **`#F8FAFC`** app canvas.
Accent **Digital Blue `#3B82F6`** is rationed — primary CTA, focus rings, links. **Mint/Emerald `#10B981`** appears **only** for success states. Amber + rose carry
open/overdue status. The system *is* the Tailwind slate palette — deliberately, so it reads as
"serious software," not a brand experiment.

**Type.** Geist Sans throughout; Geist Mono for case IDs, codes, and tabular data. Headlines are
**bold, tight tracking (`-0.02em`), balanced wrap**, large and confident. Body is regular weight,
`1.55` line-height, `text-wrap: pretty`. Eyebrows are uppercase 12px with wide tracking in accent
blue. No serifs, ever. No script. (Scale + weights in `colors_and_type.css`.)

**Spacing & layout.** Strict **4px grid**. Generous white space is a feature, not emptiness —
sections breathe (80–96px vertical rhythm on the landing page). Content is **left-aligned and
calm**; centered only for hero + the mobile submission flow. Fixed elements: a translucent sticky
top nav on the landing page; a fixed bottom action bar on mobile so the primary button is always
reachable by thumb.

**Backgrounds.** No photography-heavy hero, no illustration whimsy. Surfaces are **flat white or
flat `#F8FAFC`**. The only "texture" is an optional ultra-subtle dot-grid or a faint navy radial in
the dark hero — barely perceptible. **No loud gradients.** A single restrained navy→navy-800 wash is
permitted on the dark hero/footer only.

**Borders & cards.** Cards = white, `--radius-lg` (14px) corners, a **1px `#E2E8F0` hairline** plus a
**very soft `--shadow-sm`** — never both heavy. Many surfaces use the "border via shadow ring"
(`0 0 0 1px`) for a crisper 1px edge. Inputs: `--radius-md` (10px), `#CBD5E1` border, white fill.
Corner radii are consistent and modest — nothing pill-shaped except tags/badges and the QR chip.

**Elevation / shadows.** Five-step subtle system (`--shadow-xs … --shadow-lg`). Shadows are **navy-
tinted, low-opacity, tight** — they imply a clean sheet of paper lifting, never a glow. Focus uses a
**3px blue halo** (`--shadow-focus`), never a thick outline.

**Motion.** Restrained and quick. Transitions **120–200ms, ease-out**. Fades + 2–8px translate on
enter. **No bounce, no spring, no parallax.** Hover/press feedback is instant. Chat messages slide-up
fade in. Success checkmark does a single calm scale-in. Motion should feel *engineered*, not *fun*.

**Hover states.** Buttons darken (`--accent` → `--accent-hover`); secondary/ghost get a `#F1F5F9`
fill; rows get `#F8FAFC`; links shift to `--accent-hover`. Cards may lift one elevation step. Never
brighten on hover.

**Press states.** Subtle `translateY(0.5px)` + slightly deeper color; no scale-down gimmicks beyond a
~`0.99` on the big mobile CTA. Focus-visible always shows the blue halo.

**Transparency & blur.** Used sparingly: sticky nav is `rgba(255,255,255,0.8)` + `backdrop-blur`;
modal/sheet scrims are `rgba(15,23,42,0.5)`. No frosted-glass everywhere — it's an accent.

**Imagery vibe.** If product/marketing imagery is added: **cool, desaturated, clean** — navy/slate
tones, soft daylight, no warm filters, no grain, no stock-y handshakes. Prefer product UI shots,
abstract security motifs (lock, shield, QR), and the poster mockup. (None shipped here; use
placeholders.)

---

## ICONOGRAPHY

- **System:** **[Lucide](https://lucide.dev)** — the icon set shadcn/ui ships with. Clean, geometric,
  **outline / stroke** icons at a consistent **1.75–2px stroke**, 24px grid, rounded line caps. This
  matches the razor-sharp-but-friendly aesthetic exactly.
- **Delivery:** linked from CDN (`lucide@latest`) in the UI kits — no local icon font. To self-host,
  `npm i lucide-react` (the engineer already has it via shadcn/ui).
- **Sizing:** 16px (inline / dense tables), 20px (buttons, list rows), 24px (feature bullets).
  Icon color follows text: `--fg2` muted, `--fg1` active, `--accent` only for interactive emphasis.
- **No emoji. No unicode glyph icons.** Status is shown with a small **colored dot + label**
  (emerald/amber/rose), not an emoji.
- **Common icons:** `shield-check`, `lock`, `qr-code`, `message-square`, `send`, `eye-off`,
  `check-circle-2`, `chevron-right`, `building-2`, `file-text`, `bell`, `search`.
- **Brand mark** is bespoke (see `assets/`): a deep-navy rounded-square tile holding a **blue shield**
  (`#3B82F6` — the same accent as the primary button) with a **keyhole cut** in negative space.
  Shield = Sicherheit + anwaltliche Seriosität; keyhole = Diskretion + Anonymität. Exactly **two
  colours** (navy + blue), no greys — stays crisp and recognizable down to favicon size.

---

## Fonts

`colors_and_type.css` loads **Geist** + **Geist Mono** from the Google Fonts CDN. The `fonts/` folder
documents this. ⚠️ **Substitution flag:** if you need fully offline / self-hosted builds, drop the
`.woff2` files into `fonts/` and swap the `@import` for `@font-face`. The official files live at
<https://github.com/vercel/geist-font>. Until then, the CDN version is the canonical render.

---

## Index — what's in this repo

| Path | What |
|---|---|
| `README.md` | This file — brand context, content + visual foundations, iconography |
| `HANDOFF.md` | **Developer handoff** — Tailwind config + shadcn variable mapping, build order |
| `SKILL.md` | Agent-Skills entry point (for use in Claude Code) |
| `colors_and_type.css` | All design tokens: color, type, radii, shadow, spacing + semantic vars |
| `assets/` | Logo (mark, light/dark wordmark), favicon, brand SVGs |
| `fonts/` | Webfont sourcing notes (Geist / Geist Mono) |
| `preview/` | Design-system cards (colors, type, spacing, components) — power the DS tab |
| `ui_kits/employee-mobile/` | UI kit — anonymous mobile reporting flow (mobile-first) |
| `ui_kits/manager-dashboard/` | UI kit — desktop case dashboard + anonymous chat |
| `ui_kits/landing/` | UI kit — marketing / sales landing page |

Each `ui_kits/*/` has its own `README.md`, an interactive `index.html`, and small JSX components.
