---
paths:
  - "components/agtc-*.js"
  - "components/agtc-*.stories.js"
  - "guidelines/components/**"
  - "tokens/**"
---

# Rule: design-systems-benchmark

> Registry of mature, production design systems used as a benchmark for structural
> conventions (token architecture, component API/variant naming, accessibility
> implementation, documentation structure) — to consult alongside the behavioral
> UX pattern review when creating a component or changing its structure.
> **Type:** rule
> **Logical path:** governance/rules/design-systems-benchmark.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/tokens-system.md
> **Relations:** governance/rules/ux-patterns-sources.md, .claude/skills/ux-pattern-review/SKILL.md, .claude/skills/pipelines/ux-patterns.md, decisions/ADR-036-ux-pattern-review-pre-composant.md, decisions/ADR-108-design-systems-benchmark-registry.md

---

## Why this registry exists, and how it differs from ux-patterns-sources.md

`governance/rules/ux-patterns-sources.md` answers *"how should this interaction
behave?"* (where to show an error, when to validate, how to disclose complexity) —
its 6 sources are **behavioral/interaction pattern literature**, not finished
products.

This registry answers a different question: *"how do other mature, shipped design
systems **structure** the same thing?"* — their token tiers and naming, their
component variant/prop vocabulary, their concrete accessibility implementation
(ARIA roles, focus order), their documentation anatomy. These are **real reference
implementations**, not pattern catalogues. Agentica does not copy them — it checks
against them, then documents where it aligns and where it deliberately diverges.

> Use both together: `ux-patterns-sources.md` for the *behavior* decision,
> `design-systems-benchmark.md` for the *structural/naming* precedent, during the
> same `ux-pattern-review` skill run (see Step 2bis below).

---

## The reference benchmark set

| Source | Link | What it is strongest for | Mostly relevant for |
|--------|------|---------------------------|-------------------------|
| **NYSDS** (New York State Design System) | https://designsystem.ny.gov/ | Gov accessibility baseline, plain-language content, WCAG 2.1 AA as a floor, not a ceiling | Forms, content components, accessibility baseline cross-check |
| **Material Design 3** (Google) | https://m3.material.io/ | Most complete public token taxonomy (reference → system → component tiers), dynamic color, exhaustive variant matrices | Token architecture, elevation/density, component variant coverage |
| **Web Awesome** (Font Awesome / ex-Shoelace) | https://webawesome.com/ | Framework-agnostic Web Components, CSS-custom-property theming, utility classes alongside components | Component API surface (slots, CSS parts, custom properties), theming mechanics |
| **USWDS** (U.S. Web Design System) | https://designsystem.digital.gov/ | Federal accessibility baseline, plain language, form patterns at government scale | Forms, accessibility baseline, content components |
| **GOV.UK Design System** | https://design-system.service.gov.uk/ | The most mature public accessibility/content guidance in any design system; service-level patterns (not just components) | Accessibility implementation detail (ARIA, focus), content/microcopy, forms |
| **Carbon Design System** (IBM) | https://carbondesignsystem.com/ | Strong 3-tier token architecture (global → theme → component) close to Agentica's own 3-level model; enterprise/data-dense component conventions | Token architecture cross-check, data tables, dashboards, dense layouts |
| **Atlassian Design System** | https://atlassian.design/ | Clear component API/prop-naming conventions, mature contribution and documentation model for a B2B product | Component prop naming, documentation anatomy (usage, anatomy, do/don't) |
| **Adobe Spectrum** | https://spectrum.adobe.com/ | Multi-platform token architecture (web/iOS/Android), explicit scale and density tokens | Token architecture, size/density scales, multi-platform theming |
| **Shopify Polaris** | https://polaris.shopify.com/ | Strong content guidelines fused with component API, admin/product UI patterns | Component API, content guidelines, admin-style layouts |

> This list is a **versioned baseline**, not exhaustive. Add a row (with the same
> columns) when a review repeatedly needs a source not listed here — do not invent
> a one-off citation outside this registry; add it to the table first, in its own
> commit, so the baseline stays reviewable.

---

## Matrix: what to benchmark → priority sources

| Structural concern | Sources to consult first |
|---------------------|--------------------------------|
| Token architecture / naming tiers | Carbon (closest 3-tier model to Agentica's), Material 3, Adobe Spectrum |
| Component variant / prop naming (`size`, `variant`, `tone`…) | Atlassian, Carbon, Web Awesome |
| Component API surface (slots, parts, events) | Web Awesome, Atlassian |
| Accessibility implementation detail (ARIA roles, focus order, keyboard map) | GOV.UK, USWDS, NYSDS |
| Documentation anatomy (usage, anatomy, do/don't, states) | Atlassian, Polaris, Material 3 |
| Density / sizing scales | Adobe Spectrum, Carbon |
| Forms / plain-language content | GOV.UK, USWDS, NYSDS |

> This matrix is consulted **in addition to** the behavioral matrix in
> `ux-patterns-sources.md`, not instead of it.

---

## When this benchmark check applies

Only for **structural** decisions — not every UX-relevant change needs it:

| Change made | Benchmark check required? |
|--------------------|-----------------|
| New component | ✅ Yes |
| New variant or new prop on a component | ✅ Yes |
| New or renamed token (any tier) | ✅ Yes |
| Change to a component's public API (slots, events, attributes) | ✅ Yes |
| Validation timing / error display / help text wording | ❌ No — covered by `ux-patterns-sources.md` only |
| Contrast / WCAG value fix | ❌ No — covered by `pipelines/wcag.md` |
| Typo, refactor with no API or token change | ❌ No |

---

## Benchmark review checklist

For every applicable change, record:

- [ ] **Token naming** compared against at least one benchmark source — matches an
      industry convention, or the departure is explicit and justified
- [ ] **Variant/prop naming** compared against at least one benchmark source —
      matches, or the departure is explicit and justified
- [ ] **Accessibility implementation** (ARIA role, focus order, keyboard map) cross-checked
      against at least one of GOV.UK / USWDS / NYSDS when the component is interactive
- [ ] **Documentation anatomy** compared against at least one benchmark source's
      component doc structure

> Agentica is free to diverge from every benchmark — the point is that the divergence
> is a **documented, deliberate choice**, not an accident of not having looked.

---

## Propagation

The benchmark decision is recorded in the **same Pattern Decision Record** as the
behavioral UX pattern review (see `ux-patterns-sources.md`'s 6 surfaces), as an
additional table in the guideline:

| Surface | Expected form |
|---------|----------------|
| **Guideline** `guidelines/components/<comp>.md` | `## Design System Benchmark` section — table `Concern \| Source consulted (link) \| Convention observed \| Adopted ✅ / Diverged ❌ \| Justification` |
| **ADR** (component implementation ADR, governed by ADR-036) | Lists the benchmark divergences, if any, alongside applied UX patterns |

No separate surface for code/Storybook/site/GitHub Projects — the benchmark finding
is a justification, not a visible UX pattern; it rides on the same propagation the
component change already requires.

---

## Rule for agents

```
✅ Check the benchmark set for structural precedent before inventing a new name or shape
✅ Present what was found, with direct links, and let the human decide to adopt or diverge
✅ Record every divergence with its justification
❌ Copy a benchmark's visual design or branding
❌ Treat a benchmark's convention as binding — it is precedent, not a contract
❌ Skip the check for a new component, variant, prop, or token because "it's obvious"
```

> **The human always has the final word** — the agent presents precedent, the human decides.
