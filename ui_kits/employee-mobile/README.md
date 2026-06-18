# UI Kit — Employee Mobile (anonymous reporting)

The **mobile-first** surface a whistleblower lands on after scanning the break-room QR code. No app
install — it's a web page. Whitelabeled with the customer's logo; "powered by LexWhistle" sits quietly
below.

## Interactive flow (`index.html`)
`Meldung (form)` → `Übermittlung (submitting)` → `Bestätigung + Fall-ID` → `Anonymer Chat`.
Pick a category, type a report (12+ chars enables the button), submit, receive a monospace case ID,
then answer the case handler's follow-up in an iMessage-style anonymous chat.

## Components
| File | Exports | Notes |
|---|---|---|
| `Chrome.jsx` | `PhoneFrame`, `BrandHeader`, `ReassureBar`, `Field`, `BigButton`, `Icon` | Device frame (mobile *web page*, not an app), whitelabel header, reassurance banner, form primitives |
| `Screens.jsx` | `ReportForm`, `Submitting`, `Confirmation`, `CATEGORIES` | The report form, loading, and the success/Fall-ID screen |
| `AnonChat.jsx` | `AnonChat` | Anonymous encrypted chat (whistleblower side) |

## Design notes
- Anonymity is the hero: emerald `ReassureBar` up top, `eye-off` / `lock` icons, explicit "keine
  IP-Adresse" copy.
- One obvious action per screen; big thumb-reachable primary button.
- Success uses the **only** emerald moment; case ID is Geist Mono, large, copyable.
- Icons: Lucide via CDN. Fonts + tokens from `../../colors_and_type.css`.
