# ADR-120 — Closed scales: every semantic token cites a primitive

> **Date:** 2026-12-26
> **Status:** ✅ Active
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** contract
> **Logical path:** decisions/ADR-120-closed-token-scales.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/tokens-system.md
> **Relations:** ADR-020-grille-4px.md (completed), ADR-025-densite-espacement-math-tokens.md (formulas replaced, modes and values kept), ADR-046-inverse-surfaces-shadows-tokens.md and ADR-049-card-shadow-token.md (shadow values replaced), ADR-052-dtcg-standard-conformance.md, ADR-085-audit-tokens-debt-triage.md (`radius.pill` replaced), ADR-094-control-min-max-width.md (same values, new primitive group), ADR-096-semantic-layout-container-tokens.md ("not aliased" and two widths replaced), ADR-114-all-colors-from-radix.md (same rule, for colors), VERSIONING.md, scripts/audit-tokens.js

This ADR is also the Token Change Request (DESIGN.md section 5). Guilherme Negreiros chose the
radii, the widths, the shadows and the end of the formulas on 2026-12-26. In force on `main`
since #387.

---

## Context

- 11 semantic tokens held a raw value: 5 page widths, 4 shadows and 2 radii.
- 10 density spacings held a `floor()`/`ceil()` formula, which is not part of the DTCG format. Until tokens 1.2.0 the formulas reached the published CSS, and browsers dropped them.
- The radii 2, 6 and 10px followed no written rule. ADR-020 asks for multiples of 4px.
- The audit only blocked raw values for colors (ADR-114).

---

## Decision

**Every semantic token cites a primitive by name: no raw value, no calculation. A spacing,
radius or width primitive exists only if it belongs to a closed scale. A value outside the scales
needs a new ADR.**

| Scale | Allowed values | Rule |
|-------|----------------|------|
| `primitive.space` | 0, 2, 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64, 80, 96, 120px | Multiples of 4. 2px is the only half-step |
| `primitive.radius` | 2, 4, 8, 10000px | Taken from the spacing scale. 10000px means fully round |
| `primitive.width` | 480, 600, 640, 720, 960, 1200, 1280px | Multiples of 40 |

Following the rule matters more than keeping a value 2px larger or smaller.

- New spacing steps: `none` (0px, because `space.0` is already 2px) and `7` (28px).
- 480px and 640px move from the spacing scale to the new width scale. Its names follow the same logic: `width.120` is 120 × 4px.
- A shadow is a DTCG object (`color`, `offsetX`, `offsetY`, `blur`, `spread`). Each field cites a primitive. The builds write it as a CSS `box-shadow`.

### Values that change

| Token | Before | After |
|-------|--------|-------|
| `radius.control` (buttons, inputs, segmented track) | 6px | 4px |
| `radius.control-inner` (segment) | 4px | 2px |
| `component.checkbox.default.radius` | `radius.control`, 6px | `radius.control-inner`, 2px |
| `radius.card` (cards, tables, banners, code blocks) | 10px | 8px |
| `radius.pill`, `component.badge.*.radius` | 9999px | 10000px, same rendering |
| `layout.container.intro` | 700px | 720px |
| `layout.container.default` | 1180px | 1200px |
| `shadow.header`, light | black 12% | black 10% |
| `shadow.card`, light | `0 1px 3px` black 10%, `0 1px 2px` black 6% | `0 2px 4px` black 10% |
| `shadow.card`, dark | same geometry, black 50% and 40% | `0 2px 4px` black 50% |

The other radii, widths and shadows and the 10 density spacings keep their value. No semantic or
component token is renamed or removed.

### The rule is checked

`scripts/audit-tokens.js` runs in CI and fails on:

- **check 7:** a semantic token, light or dark, that holds a raw value or a calculation. Deprecated tokens are skipped, as in check 6 (`shadow.card-hover`);
- **check 8:** a spacing, radius or width primitive that is not in its scale.

---

## Rationale

- A value written in a semantic token is a precedent. The next one is easier to add, and nobody can trace it.
- A closed list is easier to apply than a formula: a value is in it or not.
- 2, 4 and 8px nest exactly. The segmented control has a 4px track, a 2px margin and a 2px segment.
- With the 8px radius, a checkbox would look like a radio button. At 2px it stays square.
- A DTCG value with one reference per field can be read by any tool that follows the format.

---

## Impact

| Surface | Effect |
|---------|--------|
| `@agentica-ds/tokens` | Minor release: values change, names do not. `primitive.space.120`, `primitive.space.160` and `primitive.density.grid-unit` are removed: primitives are not public API (VERSIONING.md) |
| `@agentica-ds/components` | No file changes. Components take the smaller corners and the card shadow from the tokens package |
| Raw JSON | A shadow `$value` is an object instead of a string (not public API) |
| Accessibility | No change to text or border contrast, target size or focus outline |
| Site | Page sections 20px wider, introduction text 20px wider |
| Figma | Follows the code: radius, width and shadow variables to update |

---

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|----------------------|
| Allow a formula, such as base × 0.5 | Any value would pass, and it is not DTCG. |
| Radii of 4, 8 and 12px | Rounder than before, and the corners of the segmented control do not nest. |
| Keep 6px and 10px as half-steps | The same half-steps would allow a 14px spacing. |
| Keep the density formulas for their single multiplier | The multiplier rarely changes. Five references per mode are simple to edit. |
| Put the widths in the spacing scale | A page width is not a distance between two elements. |

---

## Consequences

- An agent that needs a value picks one from the scale, or stops and asks for a decision.
- `semantic.space.density.factor.*` has no use left: the three tokens are deprecated and leave in a major release.
- Changing a density means editing five references instead of one multiplier.
- No component token holds a raw size any more. `top-nav.tab.padding-x` was the only one outside the scale: it went from 14px to 16px and cites `semantic.space.control.padding-x` (approved on 2026-12-26). The last three kept their value: `top-nav.cta.gap` (8px) cites `semantic.space.control.gap`, and two new semantic tokens name the other two, `semantic.space.component.padding-none` (0px, `card.padding-none`) and `semantic.size.indicator.width` (2px, `top-nav.tab.indicator-width`) (approved on 2026-12-28).
- The audit does not block a raw size in a component token yet.
