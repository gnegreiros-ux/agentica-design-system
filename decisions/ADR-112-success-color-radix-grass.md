# ADR-112 — Success color moves from Radix Green to Radix Grass

> **Date:** 2026-12-23
> **Status:** 🔶 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** contract
> **Logical path:** decisions/ADR-112-success-color-radix-grass.md
> **Read before:** DESIGN.md, governance/rules/tokens-system.md
> **Relations:** ADR-008-radix-colors.md, ADR-024-brand-palette-teal-accent-secondary.md, ADR-045-feedback-color-family-completion.md (amended for `success` only), ADR-050-action-teal-contrast-real-surface.md, ADR-089-audit-tokens-debt-zero-and-dark-mode-primitives.md, ADR-102-token-annotation-schema.md, tokens/primitives.json, tokens/primitives.dark.json, tokens/semantic.json, tokens/semantic.dark.json

This ADR is also the Token Change Request (DESIGN.md section 5). Parts A and B were approved by
Guilherme Negreiros on 2026-12-23. The status stays Proposed until the change is on `main`.

---

## Approval

| Part | Change | Approval level |
|------|--------|----------------|
| **A** | Point the three existing `feedback.success*` tokens to Grass, light and dark | Design System Lead |
| **A** | Align the `grass` primitives with Radix Colors 3.0.0 | Principal Designer |
| **B** | Add one semantic token, `feedback.success-solid`, for filled marks | Design System Lead |

A and B ship together. Without B, icons would keep the darker text green and stay closer to
the brand teal.

---

## Context

Teal is the brand color and the primary action color. The success green sits right next to it,
so "this worked" and "this is Agentica" look alike.

The table gives the perceived distance between the success color and `action.primary`
(OKLab distance x 100; around 2, two colors are barely distinguishable).

| Theme | `action.primary` | Success today | Distance today | Distance with Grass |
|-------|------------------|---------------|----------------|---------------------|
| Light | `#007a68` | `#18794e` | 3.8 | 6.8 as text, 12.4 as a filled mark |
| Dark | `#34d3bb` | `#3dd68c` | 6.7 | 7.5 as text, 15.3 as a filled mark |

With the exact Radix teal of ADR-113 in dark mode (`#0bd8b6`), the Grass distances are 6.9 as
text and 15.5 as a filled mark. The former green would be at 5.4.

Two more facts from the audit of the current values:

- `green.11` is `#18794e` in this repository, while Radix Colors 3.0.0 gives `#218358`. The
  current success color is therefore not a Radix step.
- `feedback.success-border` has no dark value. In dark mode it falls back to the light border,
  `#addfc0`, which draws a bright outline around success badges on the site.

---

## Decision

### Part A — Move the three existing roles to Grass

The role-to-step mapping of ADR-045 does not change: step 11 for text, 3 for the subtle
background, 6 for the border. Only the family changes.

| Token | Light today | Light proposed | Dark today | Dark proposed |
|-------|-------------|----------------|------------|---------------|
| `feedback.success` | `green.11` `#18794e` | `grass.11` `#2a7e3b` | `#3dd68c` | `#71d083` (grassDark 11) |
| `feedback.success-subtle` | `green.3` `#e6f6eb` | `grass.3` `#e9f6e9` | `#132d21` | `#1b2a1e` (grassDark 3) |
| `feedback.success-border` | `green.6` `#addfc0` | `grass.6` `#b2ddb5` | none | `#2d5736` (grassDark 6) |

Eight `grass` primitives differ from Radix Colors 3.0.0 and are aligned first. No token uses
them today, so this step changes nothing on screen.

| Step | Today | Radix 3.0.0 |
|------|-------|-------------|
| 4 | `#d7eed8` | `#daf1db` |
| 5 | `#c2e3c4` | `#c9e8ca` |
| 6 | `#a9d6ab` | `#b2ddb5` |
| 7 | `#87c58b` | `#94ce9a` |
| 8 | `#5bae63` | `#65ba74` |
| 10 | `#3e9b50` | `#3e9b4f` |
| 11 | `#297c3b` | `#2a7e3b` |
| 12 | `#1b311e` | `#203c25` |

`tokens/primitives.dark.json` lists the dark scale of every Radix family used in
`semantic.json`, so the 12 grassDark steps are added there. The `green` primitives stay.

### Part B — Add `feedback.success-solid`

For filled marks only: a check inside a disc, a status dot, a "do" marker. Never for text.

| Theme | Value | On page | On `success-subtle` | Lowest surface |
|-------|-------|---------|---------------------|----------------|
| Light | `grass.10` `#3e9b4f` | 3.40:1 | 3.13:1 | 3.06:1 on `background.subtle` |
| Dark | `#46a758` (grassDark 9) | 6.45:1 | 4.96:1 | 4.96:1 on `success-subtle` |

All pairs meet the 3:1 minimum for graphics (WCAG 1.4.11).

ADR-045 keeps the four severities symmetric. This part departs from that rule on purpose:
only success is close to the brand color, so only success needs a separate solid step.

---

## Accessibility

Measured with axe-core on the 164 pages of the site, rebuilt with the Part A values in a
separate copy: **0 contrast violations in light and in dark**, as before the change.

| Success text on | Light today | Light proposed | Dark today | Dark proposed |
|-----------------|-------------|----------------|------------|---------------|
| `success-subtle` (badges) | 4.82:1 | **4.54:1** | 7.85:1 | 7.91:1 |
| `background.page` | 5.27:1 | 4.93:1 | 10.42:1 | 10.29:1 |
| `background.surface` | 5.40:1 | 5.06:1 | 9.64:1 | 9.52:1 |
| `background.subtle` | 4.74:1 | **4.44:1, fails** | 8.80:1 (raised) | 8.68:1 (raised) |

Two limits to accept knowingly:

1. **Success text must not sit on `background.subtle` in light mode.** No page does this today.
   The rule goes into the token's `doNotUse`.
2. **Color alone does not separate success from critical.** With simulated deuteranopia, the
   distance to the critical red drops from 9.0 to 5.8 in light mode, and is 1.1 in dark mode
   both before and after. Every success state keeps a word, and an icon where space allows
   (WCAG 1.4.1).

---

## Impact

| Surface | Effect |
|---------|--------|
| `agtc-badge`, `agtc-banner` | New green through existing tokens. No component code or component token changes |
| Site | "Do" columns, check icons and audit pages follow. The color page lists the new token. `site/dist` must be rebuilt |
| `site/audit-lib.js` | One hard-coded success pair to update by hand; its background is already outdated |
| Figma | Variables `color/feedback/success`, `-subtle` and `-border`, light and dark. Fallback table in `governance/instructions/figma-components.md` |
| Visual tests | 22 badge, banner and card snapshots, plus the color foundation page. Regenerate in CI |
| iOS, Angular, Tailwind | Regenerated by `npm run tokens` |
| Android | Nothing to update: `tokens.colors.xml` contains no colors today |
| npm consumers | No name changes. One new token, so a **minor** of `@agentica-ds/tokens` (VERSIONING.md) |

Checked in the separate copy with Part A applied: `npm run tokens`, `tokens-audit` and
`validate:contracts` pass. Apart from the `grass` primitives, the three `feedback.success*`
variables are the only compiled CSS values that change.

---

## Token naming benchmark

Required for a new token by `governance/rules/design-systems-benchmark.md`.

| Source | Convention observed | Decision |
|--------|---------------------|----------|
| [Carbon](https://carbondesignsystem.com/elements/color/tokens/) | One success color for icons and marks (`$support-success`), no success text token | ✅ Diverge (approved 2026-12-23) |
| [Atlassian](https://atlassian.design/components/tokens/all-tokens) | Usage first, then intent: `color.background.success` | ✅ Diverge (approved 2026-12-23) |

Reason: Agentica names the role first and the usage last. `feedback.success-solid`
follows `feedback.success-subtle` and `feedback.success-border`, which already exist.

---

## Rejected alternatives

| Alternative | Reason |
|-------------|--------|
| Keep Green and restore its Radix values | Closest to teal of the three families compared, on both backgrounds |
| Lime | Very distinct in dark mode, but turns khaki on white and nearly matches the critical red with deuteranopia |
| Jade | Closer to teal than Green |
| Darken `grass.11` for more contrast | Creates a house shade, against the choice to use exact Radix steps |
| Use Grass 12 for badge text | Reads as near-black, so the green signal is lost |

References: Radix lists teal and green among its success scales, so the separation has to come from
our own rules ([Radix Colors](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette)).
Cypress makes the same split, teal for the brand and a separate green for passing states
([Cypress Design System](https://design.cypress.io/colors)).

---

## Rollout

1. Align the `grass` primitives and add the grassDark scale.
2. Change the three semantic tokens, add the dark border, and add `success-solid`.
   Use `$description`, not `$intent` (ADR-102).
3. Update `doNotUse` and `site/audit-lib.js`.
4. Run `npm run tokens`, the audits and the full axe suite. Regenerate the snapshots in CI.
5. Later, once the code is settled: update the Figma variables and the fallback table, then
   review badges and banners in light and dark.
6. Add the changeset, run the quality gate, and get human approval before the commit.
7. Rebuild `site/dist` after the commit. Set this ADR to Active once the change is on `main`.

To roll back, revert the token commit: no name is removed and no component changes.

---

## Out of scope

- **Teal.** `action.primary` differs from Radix in light mode (ADR-050) and in dark mode. With the
  exact Radix teals, Grass text would sit at 7.3 (light) and 6.9 (dark), so this proposal holds
  either way.
- **Info in dark mode** uses the brand teal (`#34d3bb`), which raises the same confusion. Decided in ADR-114.
- **`danger-border` and `warning-border`** also have no dark value.
- **Native outputs.** The Android color file is empty and the iOS file writes colors as bare hex
  values, which is not valid Swift. Both predate this change.
- **Badge border.** The site draws one around success badges; the published component token is
  `transparent`.
