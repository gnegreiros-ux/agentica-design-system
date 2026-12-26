# ADR-118 — Isometric illustrations drawn in code, with their own palette

> **Date:** 2026-12-25
> **Status:** 🔶 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** contract
> **Logical path:** decisions/ADR-118-illustrations-drawn-in-code.md
> **Read before:** DESIGN.md, guidelines/foundations/illustration.md, governance/rules/illustrations-source.md, governance/rules/performance.md
> **Relations:** ADR-051-illustration-style-palette.md (superseded once this ADR is active), ADR-084-illustrations-migrated-to-agtc-image-no-wrapper.md (amended: site illustrations), ADR-102-token-annotation-schema.md, ADR-114-all-colors-from-radix.md, ADR-117-marketing-typeface-special-gothic.md, ADR-119-every-page-light-and-dark.md, tokens/semantic.json, tokens/semantic.dark.json

This ADR is also the Token Change Request for the illustration colors (DESIGN.md section 5).
Both parts were approved by Guilherme Negreiros on 2026-12-25. Part B is in the token files; the
drawings wait for the new pages.

---

## Approval

| Part | Change | Approval level | Decision |
|------|--------|----------------|----------|
| **A** | Isometric style drawn in code, replacing ADR-051 | Design System Lead | Approved |
| **B** | Add 22 semantic tokens under `color.illustration`, light and dark | Design System Lead | Approved |

No primitive is added or changed. No existing token changes.

---

## Context

The home page shows nine images, 4.9MB in total. Three problems come from the format itself:

- **Language.** The words are part of the image. The English pages show French words.
- **Theme.** The images are made for a dark background, and the home page is shown only in dark.
- **Change.** Editing one detail means making the whole image again.

ADR-051 chose the "Tactile Tech" style and rejected isometric drawing as "colder" and "less
aligned with the system's 'human' narrative".

---

## Decision

### Part A — The style

- **Site illustrations are drawn in code, as isometric SVG.** They are built from a few shared shapes: cubes, plates, sheets of paper, threads.
- **One material for everything.** A person is a solid volume, built like the cubes, never a flat silhouette.
- **Threads carry the links.** Arrows, branches and paths are made of threads that start from the objects. Nothing looks placed on top.
- **No text in a drawing.** One drawing serves both languages.
- **Icons come from Lucide**, on a plain face, and only when they help recognition.
- **Crimson stays rare**, as on the rest of the site.
- **Drawings are decorative.** They are hidden from assistive technology (`aria-hidden="true"`), and the text next to them says the same thing.
- **Drawings do not move**, and nothing is triggered by scrolling (ADR-058).
- **Every color is a semantic token**, so a drawing follows the theme.
- **A phone gets its own framing**, not a reduced desktop drawing.

ADR-084 keeps the `<figure>` in the page and stays in force for image files. Drawings in code do
not go through `agtc-image`: a file loaded as an image cannot read the colors of the page.

The current images stay in `Brand/illustrations/`. Presentations use them.

### Part B — The palette

Five materials, four tokens each: three faces and the outline. Full names start with
`semantic.color.illustration.`, for example `semantic.color.illustration.volume-base.top`.

| Material | Theme | `top` | `left` | `right` | `edge` |
|----------|-------|-------|--------|---------|--------|
| `volume-base` | Light | `teal.1` | `teal.3` | `teal.5` | `teal.8` |
| `volume-base` | Dark | `teal.2` | `teal.3` | `teal.4` | `teal.8` |
| `volume-brand` | Light | `teal.7` | `teal.9` | `teal.11` | `teal.11` |
| `volume-brand` | Dark | `teal.11` | `teal.9` | `teal.7` | `teal.12` |
| `volume-accent` | Light | `crimson.7` | `crimson.9` | `crimson.11` | `crimson.11` |
| `volume-accent` | Dark | `crimson.11` | `crimson.9` | `crimson.8` | `crimson.12` |
| `volume-neutral` | Light | `slate.3` | `slate.6` | `slate.8` | `slate.8` |
| `volume-neutral` | Dark | `slate.6` | `slate.4` | `slate.3` | `slate.9` |
| `volume-paper` | Light | `slate.1` | `slate.5` | `slate.7` | `slate.8` |
| `volume-paper` | Dark | `slate.12` | `slate.10` | `slate.8` | `slate.7` |

| Material | Use |
|----------|-----|
| `volume-base` | Ground, platforms, panels |
| `volume-brand` | People, and what the system owns |
| `volume-accent` | The one thing to notice. Rare |
| `volume-neutral` | What is old or outside the system |
| `volume-paper` | Written documents |

Two tokens for the icons:

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `icon` | `teal.11` | `teal.11` | Icon on a base volume |
| `icon-on-brand` | `teal.12` | `teal.1` | Icon on a brand or accent volume |

Every value is a Radix step cited by name, `{primitive.color.*}` in light and
`{primitive.color-dark.*}` in dark, with the same family in both themes (ADR-114). Each token has
a `$description` and a `com.agentica.usage` block (ADR-102).

Threads use `illustration.brand` and `illustration.accent`, which exist. Icon plates and the
ground of the tree use `background.page`, `background.surface`, `border.default`, `border.strong`
and `border.control`.

---

## Accessibility

Only icons need to be recognised, so only they must reach 3:1.

| Icon | On | Light | Dark |
|------|----|-------|------|
| `icon` | `volume-base.top` | 4.49:1 | 9.55:1 |
| `icon-on-brand` | `volume-brand.top` | 6.58:1 | 10.15:1 |
| `icon-on-brand` | `volume-accent.top` | 6.42:1 | 8.79:1 |

No icon goes on a paper volume: `icon` reaches only 1.57:1 on `volume-paper.top` in dark.

The private draft used `teal.1` for `icon-on-brand` in light: 1.80:1, too weak. This request
corrects it.

Some faces and outlines stay below 3:1 against the page (`volume-base.edge` in light: 2.30:1).
This is accepted: they give shape, not information, and the text says the same thing.

---

## Rationale

- **The person answers the "colder" objection of ADR-051.** They stand at the center of the drawings and are made of the same material as the system.
- **One material makes one family.** Nine separate images could not guarantee it.
- **The nine drawings weigh 17KB compressed**, instead of 4.9MB.
- **Existing tokens are not enough.** A volume needs three shades and an outline that change together with the theme. `illustration.*` has one flat color per role.

---

## Impact

| Surface | Effect |
|---------|--------|
| `@agentica-ds/tokens` | Minor release: 22 new names, none removed |
| `@agentica-ds/components` | None |
| Site | The token list and the decision pages gain the new entries. Nothing else until the new pages ship |
| Figma | 22 variables to add, light and dark |

`ink`, `neutral` and `surface` from ADR-051 stay in the package. The new drawings do not use them.
Deprecating them would be a separate request.

---

## Token naming benchmark

Required for new tokens by `governance/rules/design-systems-benchmark.md`.

| Source | Convention observed | Decision |
|--------|---------------------|----------|
| [Atlassian](https://atlassian.design/foundations/illustrations) | No color token named for illustrations | Diverged ❌: every color must be a token here, and drawings in code can read them |
| [Carbon](https://carbondesignsystem.com/elements/pictograms/usage/) | No color token named either; a separate version of each pictogram for light and dark backgrounds | Diverged ❌: one drawing, whose tokens change with the theme |

Names describe a role (`base`, `brand`, `accent`, `neutral`, `paper`), then a face. They never
name a color.

---

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|----------------------|
| Keep the images and redo them per language and per theme | Four versions of each image, and the weight grows with them. |
| Export each drawing as an SVG file | Loaded as an image, it cannot follow the theme. |
| Write the SVG into the HTML | It adds weight to every page, and `performance.md` forbids it above 10KB. |
| Compute the faces from one color (`color-mix`) | The results would not be Radix steps (ADR-114). |
| Reuse `viz` | It is for data. ADR-051 already rejected it for the same reason. |

---

## Rollout

- **First:** part B, with the rules and guides below. No page changes its look.
- **Then:** the drawings, with the new pages.

To update with this decision: `guidelines/foundations/illustration.md`,
`governance/rules/illustrations-source.md` (two sources: code for the site, images for
presentations), `governance/rules/performance.md` (drawings built by a script).

## Consequences

- Without JavaScript, a page shows no drawing. Its text is complete.
- The space of a drawing is reserved before it appears, so the page does not jump.
- A new drawing reuses the shared shapes. A new material needs its own request.
- The status of ADR-051 becomes "Superseded by ADR-118" when this ADR becomes active.
