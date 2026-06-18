# UI Kit — Manager Dashboard (desktop)

The **desktop** workspace where the Geschäftsführer / case handler reviews reports and talks to the
anonymous whistleblower. Two-pane layout under a navy sidebar — a calm, dense, professional console.

## Interactive (`index.html`)
Navy `Sidebar` (Posteingang / Alle Fälle / Statistiken / Meldekanal / Einstellungen) · sticky
`TopBar` with search · **case list** (filter Offen/Alle/Geschlossen, click a row) · **case detail**
with the original report, metadata, an iMessage-style **anonymous chat**, and actions to advance or
close the case. Sending a message auto-moves a `Neu` case to `In Bearbeitung` and triggers a reply.

## Components
| File | Exports | Notes |
|---|---|---|
| `Shell.jsx` | `Sidebar`, `TopBar`, `Icon`, `NAV` | Navy nav rail with org switcher + badge counts; translucent top bar with search/avatar |
| `CaseList.jsx` | `CaseList`, `StatusBadge`, `STATUS` | Filterable case rows with category, ID, status dot, unread marker |
| `CaseDetail.jsx` | `CaseDetail` | Report header, meta pills, anonymous encrypted chat thread + composer |

## Design notes
- Sidebar is the brand navy `#0F172A`; everything else lives on `#F8FAFC` with white cards.
- Status system: blue=Neu, amber=In Bearbeitung, emerald=Geschlossen, rose=Überfällig (dot + label).
- Chat mirrors the employee side: manager's bubbles are accent blue, the anonymous melder's are white.
- "Melder: Anonym" + `eye-off` icon reinforce that identity is never exposed to the handler.
- Lucide icons via CDN; tokens/fonts from `../../colors_and_type.css`.
