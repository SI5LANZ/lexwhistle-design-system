# UI Kit — Marketing Landing Page

The public sales page — a high-end B2B tech product site. Confident, calm, compliance-led. Dark navy
hero + footer; white/slate content sections between.

## Sections (`index.html`)
`Nav` (sticky, translucent) → `Hero` ("In 5 Minuten zu 100 % rechtssicher" + product mock) →
`Problem` (the €20.000 fine + stat row) → `Steps` (QR-Code → Anonyme Meldung → Rechtssicherer Chat) →
`Pricing` (99 / 199 / 299 €, middle plan featured) → `Contact` (demo-request form with success state) →
`Footer`.

## Components
| File | Exports | Notes |
|---|---|---|
| `Styles.jsx` | `lpStyles` | All landing style tokens (load first) |
| `Landing1.jsx` | `Nav`, `Hero`, `HeroMock`, `Problem`, `Steps`, `Icon` | Top of page incl. the in-hero dashboard mock |
| `Landing2.jsx` | `Pricing`, `Contact`, `Footer` | Plans, lead form (interactive), footer |

## Design notes
- Two background worlds only: **dark navy** (hero, contact, footer) and **light** (white + `#F8FAFC`).
- Blue `#3B82F6` reserved for primary CTAs, the shield mark, and accents; emerald only for the
  success checkmark + plan ticks.
- 96px vertical section rhythm; generous white space; `text-wrap: balance` on headlines.
- German formal "Sie", outcome-led copy, the fine stated plainly — no hype, no emoji.
- Lucide icons via CDN; fonts/tokens from `../../colors_and_type.css`.
