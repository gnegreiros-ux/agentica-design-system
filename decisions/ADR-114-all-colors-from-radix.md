# ADR-114 — Every color comes from Radix, unmodified

> **Date:** 2026-12-23
> **Status:** 🔶 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** contract
> **Logical path:** decisions/ADR-114-all-colors-from-radix.md
> **Read before:** DESIGN.md, governance/rules/tokens-system.md, governance/rules/foundation.md
> **Relations:** ADR-008-radix-colors.md, ADR-017-correction-contraste-text-disabled.md (its `text.disabled` value is replaced), ADR-024-brand-palette-teal-accent-secondary.md (its custom accent and secondary scales are replaced), ADR-045-feedback-color-family-completion.md (warning moves from Orange to Amber), ADR-046-inverse-surfaces-shadows-tokens.md (its inverse surfaces and white scale are replaced), ADR-085-audit-tokens-debt-triage.md and ADR-089-audit-tokens-debt-zero-and-dark-mode-primitives.md (dark values are now references), ADR-112-success-color-radix-grass.md, ADR-113-teal-exact-radix-steps.md, tokens/primitives.json, tokens/primitives.dark.json, tokens/semantic.json, tokens/semantic.dark.json, style-dictionary/build.cjs, scripts/audit-tokens.js

This ADR is also the Token Change Request (DESIGN.md section 5). Guilherme Negreiros approved
the whole proposal on 2026-12-23, with Crimson as the accent. The status stays Proposed until
the change is on `main`.

---

## Context

ADR-008 chose Radix Colors as the palette. ADR-112 and ADR-113 brought success and teal back to
exact Radix values. The rest had drifted:

- 84 light primitives differed from Radix 3.0.0 by a few units.
- Three scales were made in-house: `accent` (rose-coral), `secondary` (burgundy) and part of
  `neutral`.
- Most dark values were typed by hand, so nobody could tell which palette they came from.
- Some roles changed family between themes. Information was blue in light mode and teal, the
  brand color, in dark mode.

---

## Decision

**Every color is a Radix step, unmodified. Each role uses one Radix family, the same in light
and dark.**

| Role | Radix family | Before |
|------|--------------|--------|
| Action, focus, brand | Teal | Teal (exact since ADR-113) |
| Accent | **Crimson** | in-house rose-coral |
| Secondary | **Bronze** | in-house burgundy |
| Success | Grass | Grass (ADR-112) |
| Danger | Red | Red; dark background and text typed by hand |
| Warning | **Amber** | Orange in light mode, amber typed by hand in dark mode |
| Information | **Blue** | Blue in light mode, teal in dark mode |
| Text, borders, surfaces, icons | **Slate** | Gray in light mode, bluish values typed by hand in dark mode |
| Overlays, borders and text on dark | **blackA, whiteA** | in-house transparent values |

No semantic or component token is added, renamed or removed.

### Main values

| Token | Light | Dark |
|-------|-------|------|
| `brand.accent` | `#ed6b86` → `#e93d82` (crimson 9) | `#ff8aa1` → `#ff92ad` (crimsonDark 11) |
| `brand.accent-text` | `#a6294c` → `#cb1d63` (crimson 11) | `#ed6b86` → `#ff92ad` (crimsonDark 11) |
| `brand.secondary` | `#463239` → `#43302b` (bronze 12) | `#6b4b56` → `#5a4c47` (bronzeDark 7) |
| `feedback.warning` | `#cc4e00` → `#ab6400` (amber 11) | `#ffca16`, unchanged (amberDark 11) |
| `feedback.info` | `#0d74ce`, unchanged (blue 11) | `#0bd8b6` → `#70b8ff` (blueDark 11) |
| `background.page` | `#fcfcfc` → `#fcfcfd` (slate 1) | `#0a0c11` → `#111113` (slateDark 1) |
| `background.surface` | white, unchanged | `#13161d` → `#18191b` (slateDark 2) |
| `background.inverse` | `#0f1117` → `#111113` (slateDark 1) | `#120c0f` → `#111113` (slateDark 1) |
| `text.primary` | `#202020` → `#1c2024` (slate 12) | `#edeef0`, unchanged (slateDark 12) |
| `text.secondary` | `#646464` → `#60646c` (slate 11) | `#a4abb8` → `#b0b4ba` (slateDark 11) |
| `text.disabled` | `#767676` → `#80838d` (slate 10) | `#6b7280` → `#777b84` (slateDark 10) |

`feedback.danger-border` and `feedback.warning-border` now have a dark value. Dark mode used to
inherit the light one.

### Exceptions

Three colors are not Radix steps: pure white (`neutral.0`, Radix has no white) and the two logo
colors (`brand.black`, `brand.gray`).

### Dark values are cited by name

`semantic.dark.json` cites `{primitive.color-dark.<family>.<step>}` instead of literal values.
`primitives.dark.json` gains Amber and Bronze. The build resolves these references in
`dark.css`. Only two dark steps are also written as primitives, because `background.inverse` and
`background.inverse-raised` are dark in both themes.

### The rule is checked

- `tests/governance/tokens-radix-exact-values.spec.js` compares every color primitive with the
  `@radix-ui/colors` package. The three exceptions are listed there.
- `scripts/audit-tokens.js` check 7 fails when a semantic color is a literal value.

---

## Contrast

The site has 0 contrast violations on 167 pages, in light and dark (WCAG 2.2 AA). The pairs
with the least margin:

| Pair | Contrast | Needed |
|------|----------|--------|
| `border.control` on `background.surface-raised`, dark | 3.10:1 | 3:1 |
| `border.control` on `background.page`, light | 3.21:1 | 3:1 |
| `brand.accent-text` on `brand.accent-subtle`, light | 4.66:1 | 4.5:1 |

Two limits to know:

- **`text.disabled` is 3.78:1 on white in light mode**; it was 4.54:1. WCAG 1.4.3 exempts
  disabled controls, but ADR-017 kept 4.5:1 by choice. No Radix step sits between slate 10 and
  slate 11, which is already the secondary text color.
- **`feedback.warning` is not for text on `feedback.warning-subtle`** (4.24:1). Use
  `feedback.warning-text`.

---

## Rejected alternatives

- **Ruby as the accent.** Too close to danger. Measured color distance (OKLab × 100): 3.4 in light mode and
  1.6 in dark mode, against 7.9 and 4.0 for Crimson.
- **Keep the in-house scales.** They have no source, and each new need adds a color.
- **Align only the steps in use.** The next token could pick a step that is not aligned.

---

## Consequences

- **npm.** A minor of `@agentica-ds/tokens`: values change, names do not. The package now ships
  `tokens/primitives.dark.json`.
- **Primitives.** The `accent` and `secondary` scales and `neutral` 50, 500, 900 and 950 are
  removed, and the `white` scale is reversed to match Radix. Primitives are not public API
  (VERSIONING.md).
- **Site.** Decorative glows are derived from Radix steps. Transparent whites and blacks written
  directly in `site/build.js` remain.
- **Angular Material theme file.** It is still generated, from Slate and Crimson instead of Gray
  and the in-house accent.
- **Figma.** Later, on purpose: the code is the source and comes first. Until then the Figma
  variables and the fallback values in `figma-components.md` keep the former colors.
- **Snapshots.** Light and dark pages must be regenerated in CI, once for ADR-112, 113 and 114.
