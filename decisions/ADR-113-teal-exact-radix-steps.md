# ADR-113 — Teal uses the exact Radix steps

> **Date:** 2026-12-23
> **Status:** 🔶 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** contract
> **Logical path:** decisions/ADR-113-teal-exact-radix-steps.md
> **Read before:** DESIGN.md, governance/rules/tokens-system.md, governance/rules/foundation.md
> **Relations:** ADR-008-radix-colors.md, ADR-048-action-teal-wcag-contrast.md, ADR-050-action-teal-contrast-real-surface.md (its `teal.11` value is replaced by Part B), ADR-089-audit-tokens-debt-zero-and-dark-mode-primitives.md, ADR-112-success-color-radix-grass.md, tokens/primitives.json, tokens/semantic.json, tokens/semantic.dark.json, tokens/component.json

This ADR is also the Token Change Request (DESIGN.md section 5). Guilherme Negreiros asked for
the exact Radix teal in the current code and approved Part B on 2026-12-23. The status stays
Proposed until the change is on `main`.

---

## Context

Teal is the brand color. Several of its values are close to Radix Colors 3.0.0 but not equal:

- `teal.11` was darkened by hand from `#008573` to `#007a68` (ADR-050), to reach 4.5:1 as
  text on the page background.
- `teal.5`, `teal.6` and `teal.7` differ slightly from Radix. No token uses them.
- The dark theme uses hand-picked teals such as `#34d3bb`, which are not Radix steps.

---

## Part A — Dark theme and unused steps

| Token | Before | After | Radix step |
|-------|--------|-------|------------|
| `action.primary`, `border.focus`, `brand.primary`, `brand.primary-text`, `feedback.info`, `feedback.info-text` (dark) | `#34d3bb` | `#0bd8b6` | tealDark 11 |
| `action.primary-hover` (dark) | `#5fe0cd` | `#adf0dd` | tealDark 12 |
| `brand.primary-subtle` (dark) | `#0d2924` | `#0d2d2a` | tealDark 3 |
| `feedback.info-subtle` (dark) | `#0f2925` | `#0d2d2a` | tealDark 3 |
| `feedback.info-border` (dark) | `#1e5e57` | `#145750` | tealDark 6 |
| `text.on-action` (dark) | `#04201c` | `#0d1514` | tealDark 1 |
| `primitive.color.teal.5` / `6` / `7` | `#b8ecdf` / `#a1e0d2` / `#83cfc4` | `#b8eae0` / `#a1ded2` / `#83cdc1` | teal 5 / 6 / 7 |

No token is added, renamed or removed. Lowest text contrast measured in dark mode: 6.64:1.

---

## Part B — Light theme

Restoring `teal.11` to `#008573` alone breaks Rule 1 of `foundation.md` (WCAG 2.2 AA):

| `#008573` as text on | Contrast | AA text (4.5:1) |
|----------------------|----------|-----------------|
| White | 4.56:1 | ✅ |
| `background.page` (`#fcfcfc`) | 4.44:1 | ❌ |
| `background.subtle` (`#f9f9f9`) | 4.33:1 | ❌ |
| `gray.3` (`#f0f0f0`), code | 4.00:1 | ❌ |

On the 165 pages of the site this gives 3,563 contrast violations. A white page background
does not solve it: 3,077 remain.

**teal.11 paints, teal.12 writes.** Both are exact Radix steps.

| Change | Detail |
|--------|--------|
| `primitive.color.teal.11` | `#007a68` → `#008573` |
| New semantic token `action.primary-text` | light `teal.12` (`#0d3d38`), dark `#0bd8b6` (tealDark 11) |
| 5 component tokens move from `action.primary` to `action.primary-text` | `button.secondary.text`, `button.ghost.text`, `link.default.text`, `tabs.default.tab-text-active`, `top-nav.tab.color-active` |
| Fills, borders, focus rings, indicators, icons, large figures | stay on `action.primary` (they need 3:1, or 4.5:1 for the white label on top) |
| `agtc-link` | the underline gets thicker on hover, because the resting and hover colors are now equal in light mode. Same cue as GOV.UK Frontend |
| `agtc-feature-card` | its four hard-coded fallback colors go away (Rule 3) |
| Site | small text in `site/build.js` moves to the new token; icons and large figures keep `action.primary` |

White on `teal.11` is 4.56:1, so button labels pass, with little margin.

What it costs: in light mode, links, secondary buttons and active tabs become a very dark
green, close to body text. Links stay recognizable because they are underlined.

---

## Token naming benchmark

Required for a new token by `governance/rules/design-systems-benchmark.md`.

| Source | Convention observed | Decision |
|--------|---------------------|----------|
| [Carbon](https://carbondesignsystem.com/elements/color/tokens/) | Separate tokens for the fill (`$button-primary`) and the link text (`$link-primary`), usage first | ✅ Diverge (approved 2026-12-23) |
| [Atlassian](https://atlassian.design/components/tokens/all-tokens) | Usage first, then intent, then emphasis: `color.background.brand.bold` | ✅ Diverge (approved 2026-12-23) |

Reason: Agentica names the role first and the usage last. `action.primary-text` follows
`feedback.info-text`, `feedback.warning-text` and `brand.primary-text`, which already exist.

---

## Rejected alternatives

- **Restore `teal.11` and accept the violations.** Forbidden by Rule 1.
- **White page background.** Leaves 3,077 violations, and a component cannot choose the
  surface it is placed on.
- **Another shade between the two teals.** Not a Radix step.

---

## Consequences

- **npm.** One new token, so a minor of `@agentica-ds/tokens`; a patch of `@agentica-ds/components`.
- **Angular.** The example app reads the tokens from npm, so it changes only after a release.
  `.page-header a` in both example apps already uses the new token, with a fallback until then.
- **Figma.** Later, on purpose: the code is the source and comes first. Until then the Figma
  variables and the fallback values in `figma-components.md` keep the former colors.
- **Snapshots.** Light and dark pages must be regenerated in CI.
- **Info in dark mode** still uses the brand teal while light mode uses blue. Decided in ADR-114.
- **Other scales.** 84 of the 372 compared light primitives would still differ from Radix after
  Parts A and B. Three of them are used: `slate.3`, `slate.9` and `blue.6`. Decided in ADR-114.
