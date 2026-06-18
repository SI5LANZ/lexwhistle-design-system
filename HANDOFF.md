# Developer Handoff — LexWhistle

Diese Anleitung richtet sich an die **Entwickler**. Sie erklärt, wie das Design-System in einer
echten Codebasis (**Tailwind CSS + shadcn/ui**, React) umgesetzt wird.

> **Wichtig:** Die HTML-Dateien in diesem Repo sind **Design-Referenzen** (Prototypen, die Look &
> Verhalten zeigen) — kein Produktionscode zum 1:1-Kopieren. Ziel ist es, diese Designs mit den
> etablierten Patterns eurer Codebasis nachzubauen. Die JSX-Komponenten in `ui_kits/` sind bewusst
> „nur Optik" und nicht produktionsreif (kein echtes State-Management, keine Anbindung).

---

## 1. Was wohin gehört

| Zweck | Datei | Im Code verwenden als |
|---|---|---|
| **Alle Design-Tokens** | `colors_and_type.css` | Quelle der Wahrheit für Farben, Type, Radius, Shadow, Spacing |
| **Marken-Assets** | `assets/*.svg` | Logo, Wortmarke (hell/dunkel), Favicon |
| **Referenz-Screens** | `ui_kits/*/index.html` | Interaktive Vorlage — so soll es aussehen & sich verhalten |
| **Referenz-Komponenten** | `ui_kits/*/*.jsx` | Aufbau/Struktur der Komponenten (Optik, nicht Logik) |
| **QR-Plakat** | `qr-poster.html` | Druckvorlage Pausenraum (Whitelabel) |
| **Brand-Regeln** | `README.md` | Tonalität, Iconografie, visuelle Grundlagen |

Fonts: **Geist Sans + Geist Mono**. Im Code via `npm i geist` (self-hosted) statt CDN.
Icons: **Lucide** → `npm i lucide-react` (ist mit shadcn/ui ohnehin da).

---

## 2. Tailwind-Konfiguration (Tokens übernehmen)

Die Tokens basieren auf der Tailwind-`slate`-Ramp + `blue`/`emerald`. Ihr müsst also kaum etwas
Eigenes definieren — nur die semantischen Aliase. `tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";

export default {
  theme: {
    extend: {
      colors: {
        // Marke
        navy:    { DEFAULT: "#0F172A", 950: "#020617", 900: "#0F172A", 800: "#1E293B", 700: "#334155" },
        // semantische Aliase (zeigen auf slate/blue/emerald)
        brand:   "#3B82F6",          // primärer CTA / Fokus / Akzent
        "brand-hover": "#2563EB",
        success: "#10B981",          // NUR Erfolgsmeldungen
        warning: "#F59E0B",
        danger:  "#E11D48",
      },
      fontFamily: {
        sans: ["Geist", "SF Pro Display", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "SF Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        // shadcn nutzt --radius; Default = 10px (md)
        sm: "8px", md: "10px", lg: "14px", xl: "20px",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(15,23,42,.05)",
        sm: "0 1px 3px 0 rgba(15,23,42,.07), 0 1px 2px -1px rgba(15,23,42,.06)",
        md: "0 4px 12px -2px rgba(15,23,42,.08), 0 2px 6px -2px rgba(15,23,42,.06)",
        lg: "0 12px 32px -8px rgba(15,23,42,.14), 0 4px 12px -4px rgba(15,23,42,.08)",
      },
    },
  },
} satisfies Config;
```

## 3. shadcn/ui — CSS-Variablen (globals.css)

shadcn liest seine Theme-Variablen aus `:root`. So sind sie auf LexWhistle gemappt (HSL, light mode):

```css
:root {
  --background: 210 40% 98%;        /* #F8FAFC  app-bg     */
  --foreground: 222 47% 11%;        /* #0F172A  navy text  */
  --card: 0 0% 100%;                /* #FFFFFF             */
  --card-foreground: 222 47% 11%;
  --primary: 217 91% 60%;           /* #3B82F6  brand blue */
  --primary-foreground: 0 0% 100%;
  --secondary: 210 40% 96%;         /* #F1F5F9             */
  --muted-foreground: 215 16% 47%;  /* #64748B  slate text */
  --border: 214 32% 91%;            /* #E2E8F0  hairline   */
  --ring: 217 91% 60%;              /* #3B82F6  focus      */
  --radius: 0.625rem;               /* 10px                */
  --success: 160 84% 39%;           /* #10B981 (eigene Var)*/
}
```

> Tipp: `--primary` = Markenblau. `--success` (`#10B981`) ist **kein** Standard-shadcn-Token — als
> eigene Utility/Variante ergänzen und **nur** für Erfolgsmeldungen einsetzen.

## 4. Wichtigste Regeln (aus `README.md`)

- **Blau `#3B82F6`** sparsam: primärer CTA, Fokus-Ring, Links, Brandmark. Sonst Navy + Slate.
  Optional als **weicher, geblurrter Spotlight-Verlauf** auf dunklen Flächen (siehe Deck/Landing).
- **Emerald `#10B981`** ausschließlich für Erfolg („Meldung erfolgreich übermittelt").
- **Status-System:** blue = Neu · amber = In Bearbeitung · emerald = Geschlossen · rose = Überfällig
  (immer Punkt + Label, **nie** Emoji).
- Viel Weißraum, rasierklingenscharfe Kanten, dezente Schatten. Formelles „Sie", kein Emoji.
- Fall-IDs in **Geist Mono** (`LW-7Q4F-2025`).

## 5. Empfohlene Build-Reihenfolge

1. Tokens + Fonts + shadcn-Variablen einrichten (Abschnitt 2–3).
2. Basis-Komponenten aus shadcn generieren (`button`, `input`, `textarea`, `card`, `badge`, `dialog`).
3. **Mitarbeiter-Mobile** (`ui_kits/employee-mobile/`) — Formular → Fall-ID → anonymer Chat.
4. **Chef-Dashboard** (`ui_kits/manager-dashboard/`) — Fallliste + Detail/Chat.
5. **Landingpage** (`ui_kits/landing/`) — kann auch in Framer/Webflow umgesetzt werden.

Jedes UI-Kit hat eine eigene `README.md` mit Komponenten- und Verhaltensbeschreibung.
