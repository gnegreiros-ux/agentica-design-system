# Pipeline: ux-patterns

> Blocking guardrail — any component creation and any relevant UX modification
> must go through a human-approved UX pattern review, documented across 6 surfaces.
> **Status:** ✅ Active
> **Trigger:** new component, or relevant UX modification of an existing component

---

## Principle

> No component is published without the **reference UX patterns** having been presented
> to the human (with links) and their decision **documented everywhere**.

Execution reference: `.claude/skills/ux-pattern-review/SKILL.md`
Behavioral sources and checklist: `governance/rules/ux-patterns-sources.md`
Structural benchmark registry and checklist: `governance/rules/design-systems-benchmark.md`

---

## Trigger matrix — behavioral review

| Change made | Review required? |
|--------------------|-----------------|
| New `components/agtc-*.js` | ✅ Yes — full review |
| New `guidelines/components/*.md` | ✅ Yes — full review |
| New variant or new state on a component | ✅ Yes |
| Change to validation logic (timing, rules) | ✅ Yes |
| Change to error display / help text | ✅ Yes |
| New interaction or newly supported type | ✅ Yes |
| Contrast / WCAG fix | ❌ No — covered by `pipelines/wcag.md` |
| Typo, variable rename, refactor with no behavior change | ❌ No |
| Token update with no behavioral impact | ❌ No |

> Same "decision vs. adjustment" distinction as the ADR-015 amendment: the review triggers
> when a **UX behavior is created**, not when an existing one is fixed.

## Trigger matrix — structural benchmark check

| Change made | Benchmark check required? |
|--------------------|-----------------|
| New component | ✅ Yes |
| New variant or new prop on a component | ✅ Yes |
| New or renamed token (any tier) | ✅ Yes |
| Change to a component's public API (slots, events, attributes) | ✅ Yes |
| Validation timing / error wording / help text (behavior only, no new name/shape) | ❌ No — behavioral review above covers it |
| Contrast / WCAG value fix | ❌ No |
| Typo, refactor with no API or token change | ❌ No |

> The two matrices are independent: a change can trigger one, both, or neither.
> A new variant triggers both (it is a new UX behavior *and* a new name/shape).

---

## Pipeline checks

### 1. Did the review happen?
- [ ] Suggested patterns presented to the human (table + **direct links** to the sources)
- [ ] Review checklist covered: states, error display, help text, **validation timing**,
      required markers, progressive disclosure, dark patterns

### 2. Did the human approve?
- [ ] Explicit decision (✅/❌) recorded for each proposed pattern
- [ ] No pattern applied without approval

### 3. Are the 6 surfaces documented?
- [ ] **Guideline** — section `## UX Patterns Reference` up to date
- [ ] **Code** — header comment block "WHY" + links
- [ ] **Storybook** — `parameters.docs.description.component` (unless component has no story → note it)
- [ ] **Site** — `node site/build.js` run
- [ ] **ADR** — applied patterns listed in the component's implementation ADR
- [ ] **GitHub Projects** — project item reflected (status, domain) — see ADR-069

### 4. If a structural change: did the benchmark check happen?
- [ ] Benchmark candidates presented to the human (table + **direct links** to `governance/rules/design-systems-benchmark.md`'s sources)
- [ ] Checklist covered: token naming, variant/prop naming, API surface, accessibility
      implementation, documentation anatomy (whichever concerns the change touches)
- [ ] Explicit decision recorded per row: **adopt** the benchmark convention, or
      **diverge** with a one-line justification
- [ ] **Guideline** — section `## Design System Benchmark` up to date (if the trigger matrix applied)
- [ ] **ADR** — divergences (if any) listed in the component's implementation ADR

---

## Partial report (example)

```
### X. UX pattern review
- [x] Component: agtc-input (change: validation logic)
- [x] Patterns presented with links (NN/g, IxDF, Smashing)
- [x] Human approval: 4 patterns ✅, 1 ❌ (lazy registration — not relevant)
- [x] 6 surfaces documented (guideline, code, story, site, ADR-033, log)
- [ ] ⚠️ Verify site rebuild

### X+1. Design system benchmark (new variant added → structural trigger)
- [x] Benchmark presented: token naming (Carbon), prop naming (Atlassian)
- [x] Human decision: token naming adopted, prop naming diverged (keeps `variant`
      over `appearance` — consistency with every other Agentica component)
- [x] Guideline `## Design System Benchmark` section added, divergence logged in ADR-033
```
