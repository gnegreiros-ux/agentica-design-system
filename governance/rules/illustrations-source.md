---
paths:
  - "Brand/illustrations/**"
  - "site/**"
---

# Rule: illustrations-source

> Where illustrations come from: code for the site, Brand/illustrations/ for images.
> **Type:** rule
> **Logical path:** governance/rules/illustrations-source.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/performance.md
> **Relations:** site/marketing/drawings.js, site/build.js (`pageImages`), governance/rules/performance.md, guidelines/foundations/illustration.md, decisions/ADR-118

---

## Absolute rule

> **Every illustration has one source, and only one.**

| Illustration | Source |
|--------------|--------|
| Drawing on a page of the site | Code, in `site/marketing/drawings.js` (ADR-118) |
| Image file: presentations, posters, the example of the Image component | `Brand/illustrations/` |

**Drawings in code** follow `guidelines/foundations/illustration.md`: no text, tokens only, light and
dark. They never get a copy as an image file. Do not add an illustration image to a page of the site: draw it.

The rest of this file is about image files.

> **`Brand/illustrations/` is the single source of truth for all image files.**
> Never add, modify, or delete an illustration directly in `site/dist/img/`.

```
✅ Add an illustration → drop it into Brand/illustrations/
✅ Update → replace the file in Brand/illustrations/
✅ Delete → remove the file from Brand/illustrations/, after checking no presentation uses it
❌ Never modify a PNG directly in site/dist/img/
❌ Never commit a PNG in site/dist/img/ that doesn't exist in Brand/illustrations/
```

---

## Naming convention

| Type | Format | Example |
|------|--------|---------|
| Illustration | `IMG-[NAME].png` | `IMG-HERO-SYSTEM.png` |
| Dark theme variant | `IMG-[NAME]-on-dark.png` | `IMG-HERO-SYSTEM-on-dark.png` |
| Light theme variant | `IMG-[NAME]-on-light.png` | `IMG-HERO-SYSTEM-on-light.png` |
| Brand poster | `Agentica [name].png` | `Agentica Affiche.png` |
| Brand infographic | `Agentica-[name].png` | `Agentica-infographique.png` |

**The build copies one file to `site/dist/img/`:** `IMG-AGENTICA.png`, the example shown on the
Image component page. The list is `pageImages` in `site/build.js`. Every other image stays in
`Brand/illustrations/`, for presentations and communications.

---

## Light and dark

An image file has one look. A drawing in code follows the theme on its own, because its colors are
tokens. This is one more reason to draw instead of adding `-on-dark` and `-on-light` images.

---

## Consumers of Brand/illustrations/

| Project | Usage | Source path |
|--------|-------|---------------|
| Agentica site (`site/`) | The example of the Image component, copied by the build | `Brand/illustrations/IMG-AGENTICA.png` |
| Presentations | Slides — all illustrations (`IMG-*.png` + `Agentica *.png`) | `Brand/illustrations/` |
| *(Future)* | Other projects | `Brand/illustrations/` |

> Every project in this repository consumes `Brand/illustrations/` as its source.
> Never duplicate files into a sub-project's local `assets/` folder.

### Images the site no longer shows

The site showed these images until its marketing pages were redrawn in code. They stay here as the
source of the drawings (ADR-118) and for presentations:
`IMG-CONTEXT-on-dark`, `IMG-CONTRACTS`, `IMG-DURABILITY`, `IMG-HERO-SYSTEM`, `IMG-HUMAN-LOOP`,
`IMG-HUMANS-AI`, `IMG-KNOWLEDGE-ASSETS`, `IMG-SINGLE-SOURCE`.

`IMG-FUTURE.png` is slide 16 of the presentation.

### Unreferenced files — pending owner review (audited 2026-09-11)

No page used these files at the time of the audit, and nobody has confirmed whether a presentation
does. Once reviewed, move a file to the list above or delete it.

`IMG-ADOPTION`, `IMG-BUILDER`, `IMG-CONTEXT`, `IMG-DESUETUDE`, `IMG-EXPERIMENT`,
`IMG-HERO-SYSTEM-on-dark`, `IMG-HERO-SYSTEM-on-light`, `IMG-HUMAN-LOOP-on-light`,
`IMG-HUMANS-AI_EN`, `IMG-MULTIPLIER`, `IMG-SITE`.

---

## Rules for agents

```
✅ Draw a new illustration of the site in site/marketing/drawings.js
✅ Add an image to pageImages only when a page needs a real image file
❌ Create or modify PNGs directly in site/dist/img/
❌ Use brand posters (Agentica *.png) as web page illustrations
❌ Duplicate illustrations into another project folder
❌ Delete an IMG-*.png from Brand/illustrations/ without checking if it's used in a presentation
```
