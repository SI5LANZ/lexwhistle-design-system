---
name: lexwhistle-design
description: Use this skill to generate well-branded interfaces and assets for LexWhistle, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

# LexWhistle Design Skill

LexWhistle is a B2B whistleblower / Hinweisgeber platform for the German market (anonymous reporting,
Apple/Vercel-minimal aesthetic, navy + slate + restrained blue accent).

Read the **README.md** in this skill first — it holds the full brand context, content + visual
foundations, and iconography rules. Then explore the other files:

- `colors_and_type.css` — all design tokens (color, type, radii, shadow, spacing) + semantic vars.
  Link or copy this into anything you build.
- `assets/` — logo (mark, light/dark wordmark), favicon. Copy these out; never redraw them.
- `fonts/` — Geist / Geist Mono sourcing notes.
- `preview/` — small reference cards for colors, type, spacing, components.
- `ui_kits/employee-mobile/`, `ui_kits/manager-dashboard/`, `ui_kits/landing/` — high-fidelity
  React/JSX recreations of the three product surfaces. Reuse these components.

## How to work
- **Visual artifacts** (slides, mocks, throwaway prototypes): copy assets out and produce static HTML
  files the user can open. Pull components from the UI kits and tokens from `colors_and_type.css`.
- **Production code**: the engineer uses Tailwind CSS + shadcn/ui. The tokens map onto the Tailwind
  `slate` ramp + `blue`/`emerald` accents — read the rules here and design natively in that stack.

## Non-negotiables
- German formal "Sie", calm/authoritative tone, no emoji, the fine stated plainly.
- Navy `#0F172A` dominant; blue `#3B82F6` only for primary action/focus; emerald `#10B981` only for
  success. Extreme white space, razor-sharp edges, subtle shadows.
- Lucide icons (outline). Geist Sans + Geist Mono.

If the user invokes this skill without guidance, ask what they want to build, ask a few focused
questions, then act as an expert designer and output HTML artifacts _or_ production code as needed.
