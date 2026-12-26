# Foundation — Illustration

> How Agentica illustrations are drawn: isometric volumes, built in code, colored by tokens.
> **Status:** ✅ Approved (human, 2026-12-25) — ADR-118. The drawings of the site are in
> `site/marketing/drawings.js`.
> **Type:** guideline
> **Logical path:** guidelines/foundations/illustration.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/tokens-system.md
> **Relations:** guidelines/foundations/color.md, tokens/semantic.json, tokens/semantic.dark.json,
> decisions/ADR-118-illustrations-drawn-in-code.md, governance/rules/illustrations-source.md,
> governance/rules/performance.md

---

## Principle

An illustration makes a decision or a relation visible: who decides, what depends on what, what
stays when a framework changes. It never replaces the text next to it.

---

## Visual characteristics

| Dimension | Decision |
|-----------|----------|
| **View** | Isometric, the same angle everywhere |
| **Shapes** | Cubes, plates, sheets of paper and threads, shared by all drawings |
| **People** | A solid volume, built like the cubes. Never a flat silhouette |
| **Links** | Threads that start from the objects. Arrows, branches and paths are made of threads |
| **Icons** | Lucide, on a plain face, only when they help recognition |
| **Text** | None. One drawing serves French and English |
| **Depth** | Three faces and an outline. No shadow, no gradient, no blur |
| **Motion** | None. Nothing is triggered by scrolling |
| **Themes** | Light and dark, through tokens |
| **Phone** | Its own framing, not a reduced desktop drawing |

---

## Palette

All tokens start with `semantic.color.illustration.`. A material has four tokens: `top`, `left`,
`right` and `edge`. They always go together.

| Material | Use |
|----------|-----|
| `volume-base` | Ground, platforms, panels |
| `volume-brand` | People, and what the system owns |
| `volume-accent` | The one thing to notice. Rare |
| `volume-neutral` | What is old or outside the system |
| `volume-paper` | Written documents |

| Token | Use |
|-------|-----|
| `icon` | Icon on a base volume. Never on paper: 1.57:1 in dark |
| `icon-on-brand` | Icon on a brand or accent volume |
| `brand` | Threads |
| `accent` | The one thread to follow. Rare |

Values and contrasts, in both themes: ADR-118.

`ink`, `neutral` and `surface` come from the previous style. Do not use them in a new drawing.

---

## Accessibility

- A drawing is decorative: `aria-hidden="true"` on its container.
- The text next to it says the same thing. If it does not, fix the text.
- An icon reaches at least 3:1 on its face, in both themes. The two icon tokens do.
- Color is never the only difference between two objects: shape or position also changes.

---

## Rules

```
✅ Reuse the shared shapes before drawing a new one
✅ Look at the drawing in light and in dark, on a phone and on a desktop
✅ Keep the space of the drawing reserved while it loads
❌ No text inside a drawing
❌ No hardcoded color, no color computed from another one
❌ No object that looks placed on top: a link starts from the object it links
❌ No screenshot or fake interface disguised as an illustration
❌ No scattered shapes that say nothing
```

A new material needs a Token Change Request (DESIGN.md section 5).

---

## History

| Period | Style | Decision |
|--------|-------|----------|
| 2026-06-06 | "Tactile Tech": flat shapes with grain. Three SVG diagrams, approved and never put on the site | ADR-051 |
| Since 2026-07-10 | PNG images in `Brand/illustrations/`, still on the current site and in presentations | `governance/rules/illustrations-source.md` |
| Approved 2026-12-25 | Isometric drawings in code | ADR-118 |
