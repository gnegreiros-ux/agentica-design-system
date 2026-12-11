---
name: ux-pattern-review
description: Before publishing a new or UX-relevant-modified Agentica component, look up the reference UX patterns from the 5 source-of-truth references, present them to the human with direct links for approval, then document the decision across 6 surfaces (guideline, code, story, site, ADR, GitHub Projects). Use when creating a new component or making a UX-relevant change (new variant/state, validation logic, error/help display, interaction) to an existing one.
---

# Skill: ux-pattern-review

> Reusable capability: present the reference UX patterns for a component,
> gather human approval, then document the decision on 6 surfaces.
> **Type:** skill
> **Logical path:** .claude/skills/ux-pattern-review/SKILL.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/ux-patterns-sources.md, governance/rules/design-systems-benchmark.md
> **Relations:** governance/rules/ux-patterns-sources.md, governance/rules/design-systems-benchmark.md, .claude/skills/pipelines/ux-patterns.md, guidelines/components/, decisions/ADR-036-ux-pattern-review-pre-composant.md, decisions/ADR-108-design-systems-benchmark-registry.md

---

## Objective

Before publishing a component — new or modified in a UX-relevant way — present to
the human the **UX patterns suggested** by the 5 reference sources (see
`governance/rules/ux-patterns-sources.md`), **with direct links**, so they can **judge and approve**
which ones to apply. The decision is then **documented everywhere**.

> **The human always has the final word.** This skill proposes, the human decides.

---

## When to run this skill

- On the **creation** of a new component (always).
- On a **relevant modification** of an existing component: new variant/state, change
  to validation logic, error/help display, an interaction, or adding a type.
- **Not necessary** for: contrast fix, typo, variable rename, refactor with no
  behavior change.

---

## Process

### Step 1 — Frame it
Identify:
- The component involved and its **type** (field, action, feedback, container, icon, navigation, data…).
- The **nature of the change** (creation vs. modification; which UX aspect is affected).

### Step 2 — Consult the behavioral sources (hybrid)
- Read the **type → priority sources matrix** in `governance/rules/ux-patterns-sources.md`.
- Do a **targeted WebFetch** on the priority source(s) for this component type.
- Always include NN/g as the usability baseline.

### Step 2bis — Consult the design-systems benchmark (structural changes only)
- Applies only when the change is **structural**: new component, new variant/prop,
  new or renamed token, or a change to the component's public API — see the trigger
  matrix in `governance/rules/design-systems-benchmark.md`. Skip this step for a pure
  behavior change (validation timing, error wording) that carries no new name or shape.
- Read the **concern → priority sources matrix** in that registry and do a **targeted
  WebFetch** on at least one benchmark source per concern touched (token naming,
  variant/prop naming, API surface, accessibility implementation, doc anatomy).
- Note what convention each benchmark uses — this feeds the "Convention observed"
  column in Step 3's benchmark table, it does not by itself decide anything.

### Step 3 — Present the suggested patterns
Produce a table (format below) listing each candidate pattern with:
name, source + **direct link**, problem it solves, default recommendation.
Explicitly cover the **review checklist** questions: states, error display,
help text, **validation timing**, required markers, progressive disclosure, dark patterns.

When Step 2bis ran, also produce the **benchmark table** (format below): concern,
source consulted + link, convention observed, recommendation to adopt or diverge.

### Step 4 — Wait for human approval
- The human checks off the patterns to apply (✅) and rejects the others (❌), with justification.
- **Do not build or publish anything before this approval.**
- If in doubt about the impact (e.g. critical action, sensitive data): escalate.

### Step 5 — Document on the 6 surfaces
Propagate the **Pattern Decision Record** (see `governance/rules/ux-patterns-sources.md`):
1. **Guideline** `guidelines/components/<comp>.md` → section `## UX Patterns Reference`.
2. **Code** `components/agtc-<comp>.js` → "WHY" header comment block + links.
3. **Storybook** `components/agtc-<comp>.stories.js` → `parameters.docs.description.component`.
4. **Site** → `node site/build.js`.
5. **ADR** for the component's implementation → list of applied patterns.
6. **GitHub Projects** → reflect the work item (status, domain) — see ADR-069.

When Step 2bis ran, also add a `## Design System Benchmark` section to the same
guideline (see `governance/rules/design-systems-benchmark.md`'s propagation table)
and list any divergence in the same component ADR (step 5).

---

## Output format — suggested patterns

```markdown
## UX pattern review — <component>

Type: <type> · Nature: <creation | modification: aspect affected>
Sources consulted: <list with links>

| Pattern | Source (link) | Problem solved | Recommendation | Decision |
|---------|---------------|-----------------|----------------|----------|
| Inline error under the field | [NN/g — error handling](https://www.nngroup.com/articles/design-pattern-guidelines/) | Where to show the error | Recommended | ☐ ✅ / ☐ ❌ |
| onBlur validation (not onChange) | [IxDF — forms](https://ixdf.org/literature/topics/ui-design-patterns) | When to validate | Recommended | ☐ ✅ / ☐ ❌ |
| Required marker `*` + aria-required | [IxDF — required fields](https://ixdf.org/literature/topics/ui-design-patterns) | Signal required fields | Recommended | ☐ ✅ / ☐ ❌ |
| … | … | … | … | ☐ ✅ / ☐ ❌ |

### Open questions for the human
- [validation timing, edge cases, trade-offs]

### Awaiting approval
> Check off the patterns to apply. No publishing before your decision.
```

---

## Output format — benchmark table (structural changes only, Step 2bis)

```markdown
## Design system benchmark — <component>

| Concern | Source consulted (link) | Convention observed | Decision |
|---------|--------------------------|------------------------|----------|
| Token naming | [Carbon — color tokens](https://carbondesignsystem.com/) | `color.background.*` tiered naming | ☐ Adopt / ☐ Diverge (justify) |
| Variant naming | [Atlassian — props](https://atlassian.design/) | `appearance` for visual variant, not `variant` | ☐ Adopt / ☐ Diverge (justify) |
| … | … | … | ☐ Adopt / ☐ Diverge (justify) |

### Awaiting approval
> Check off adopt/diverge for each row. Every "Diverge" needs a one-line justification
> before it is recorded in the guideline and the component's ADR.
```

---

## What this skill does NOT do

```
❌ Invent a pattern not from the reference sources
❌ Decide alone which patterns to apply
❌ Build or publish a component without human approval
❌ Skip propagation to the 6 surfaces
❌ Bypass the quality-gate's ux-patterns pipeline
```
