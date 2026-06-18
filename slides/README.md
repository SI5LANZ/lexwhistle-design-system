# LexWhistle — Produktpräsentation (Pitch Deck)

A 9-slide product/sales presentation for LexWhistle, built on the design system. 1920×1080, 16:9.

Open `index.html`. Navigate with ←/→, click thumbnails, or `deck-stage.goTo(n)`. Print → Save as PDF
gives one page per slide.

## Slides
1. **Titel** — "In 5 Minuten zu 100 % rechtssicher." (dark, blue spotlight)
2. **Das Gesetz** — the €20.000 fine + stat row
3. **Die Lösung** — one anonymous channel; Diskretion · Sicherheit · Seriosität (dark)
4. **So funktioniert's** — QR-Code → Anonyme Meldung → Rechtssicherer Chat
5. **QR-Plakat** — live break-room poster mockup (whitelabel, crisp QR) (dark)
6. **Mitarbeiter-Ansicht** — mobile mockups (report + Fall-ID confirmation) (dark)
7. **Anonymer Chat** — mobile chat close-up (dark)
8. **Chef-Dashboard** — desktop dashboard mockup in a browser frame
9. **Warum LexWhistle** — 6-feature grid
10. **Preise** — 99 / 199 / 299 € (Business featured)
11. **Landingpage** — marketing site in a browser frame (dark)
12. **Kontakt** — "Jetzt rechtssicher werden." + contact (dark)

## Notes
- Recurring motif: soft **blurred blue spotlight** (`.spot`) on dark slides, per brand direction.
- Mockups are real screenshots of the UI kits, in `../assets/mockups/` (phones cropped to float on
  dark slides; dashboard framed in browser chrome).
- Lucide icons via CDN; tokens/fonts from `../colors_and_type.css`; logo from `../assets/`.
- `deck-stage.js` is the shared deck shell (scaling, nav, thumbnails, print).
