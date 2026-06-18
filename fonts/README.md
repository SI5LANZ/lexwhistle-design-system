# Fonts — LexWhistle

LexWhistle uses the **Geist** type family (Geist Sans + Geist Mono), the open-source typeface from
Vercel. It is the best match for the requested "Vercel standard" and avoids the over-used Inter.

## Current delivery (CDN)
`colors_and_type.css` loads the fonts via Google Fonts:

```css
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap');
```

This is the canonical render and needs no local files.

## To self-host (offline / production)
1. Download the official `.woff2` files from <https://github.com/vercel/geist-font>
   (or `npm i geist`).
2. Place them in this folder, e.g. `Geist-Regular.woff2`, `Geist-Medium.woff2`,
   `Geist-SemiBold.woff2`, `Geist-Bold.woff2`, `GeistMono-Regular.woff2`, `GeistMono-Medium.woff2`.
3. Replace the `@import` in `colors_and_type.css` with `@font-face` blocks pointing at these files.

## ⚠️ Substitution flag
No `.woff2` files are committed here yet — the CDN @import is in use. If you need a fully
self-contained / offline design system, please drop the Geist files into this folder and I'll wire
up the `@font-face` declarations.

## Fallback stack
If Geist fails to load, the stack falls back to **SF Pro Display → system-ui** (sans) and
**SF Mono → ui-monospace** (mono) — both keep the clean, modern character intact.
