# ADR-108 — Design systems benchmark registry for structural component changes

> **Date:** 2026-12-11
> **Status:** ✅ Active
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** governance
> **Logical path:** decisions/ADR-108-design-systems-benchmark-registry.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/design-systems-benchmark.md
> **Relations:** governance/rules/design-systems-benchmark.md, governance/rules/ux-patterns-sources.md, .claude/skills/ux-pattern-review/SKILL.md, .claude/skills/pipelines/ux-patterns.md, governance/ai-skills-reference.md, decisions/ADR-036-ux-pattern-review-pre-composant.md

---

## Context

`governance/rules/ux-patterns-sources.md` (ADR-036) already presents the human with
**behavioral** UX pattern literature — how an interaction should feel — before a
component is published. It answers *"how should this behave?"*, drawing on pattern
catalogues (NN/g, IxDF, Smashing, Dashboard Design Patterns, IF, AI Interaction Atlas),
none of which are finished, shipped products.

A different question was left unanswered: *"how do other mature, production design
systems **structure** the same thing?"* — their token naming tiers, their component
variant/prop vocabulary, their concrete accessibility implementation, their
documentation anatomy. Without a reference set, every naming or token-tier decision
(e.g. what to call a visual-variant prop, how many token tiers to expose) was made
in isolation, with no record of whether it matched or deliberately diverged from
industry precedent such as NYSDS, Material Design, Web Awesome, USWDS, GOV.UK,
Carbon, Atlassian, Spectrum, or Polaris.

The expressed need:

> **Create a benchmark document listing design-system sources (NYSDS, Material, Web
> Awesome, etc.) to serve as a best-practices evaluation source, and integrate this
> validation into the pipeline that already governs component/pattern creation and
> change.**

---

## Decision

A new registry, `governance/rules/design-systems-benchmark.md`, lists mature,
production design systems as a **structural** benchmark — distinct from, and
complementary to, the behavioral sources in `ux-patterns-sources.md`. It is consulted
**inside the existing `ux-pattern-review` skill and `pipelines/ux-patterns.md` guardrail**
(ADR-036) rather than through new, parallel machinery:

| Artifact | Role |
|----------|------|
| `governance/rules/design-systems-benchmark.md` | Registry of benchmark design systems + concern→source matrix + structural trigger matrix + review checklist + propagation |
| `.claude/skills/ux-pattern-review/SKILL.md` (amended) | New **Step 2bis**: consult the benchmark registry for structural changes only; new benchmark table in the output format |
| `.claude/skills/pipelines/ux-patterns.md` (amended) | New **structural trigger matrix** and **check #4**, independent from the behavioral trigger matrix |

The two checks run in the **same skill invocation and the same quality-gate pipeline**,
but on **independent trigger matrices**: a change can require the behavioral review,
the benchmark check, both, or neither.

### The reference benchmark set

NYSDS, Material Design 3, Web Awesome, USWDS, GOV.UK Design System, Carbon Design
System, Atlassian Design System, Adobe Spectrum, Shopify Polaris — detailed with
links and strengths in the registry. The set is a **versioned baseline**: adding a
row is a normal commit, not a new ADR, as long as the row follows the existing format.

### Structural trigger (benchmark check required)

New component · new variant or prop · new or renamed token (any tier) · change to a
component's public API (slots, events, attributes).

### Not triggered

A pure behavior change with no new name or shape (validation timing, error wording,
help text) — already covered by the behavioral review alone.

### Propagation

The benchmark decision rides on the **same Pattern Decision Record** as the behavioral
review: a `## Design System Benchmark` section in the component's guideline, and any
divergence listed in the component's implementation ADR. No separate code/Storybook/
site/GitHub Projects surface — it is a justification attached to a change that is
already being propagated for the behavioral review.

---

## Rationale

- **Reuses, does not duplicate, ADR-036's machinery.** The existing `ux-pattern-review`
  skill and `pipelines/ux-patterns.md` guardrail already fire on component creation/
  change — adding a second, parallel skill+pipeline for a closely related concern
  would double the surfaces agents and humans must remember, for no governance benefit.
- **Keeps the two questions distinct.** Behavior and structure are different decisions
  with different evidence; merging them into one undifferentiated source list (as the
  user's own phrasing — "NYSDS, Material, Web Awesome" — already implied) would have
  confused pattern literature with shipped products.
- **Precedent, not a contract.** Every benchmarked convention can be deliberately
  diverged from; the registry exists so that divergence is a recorded choice, not an
  accidental gap from never having looked.

---

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|-----------------------|
| **Merge into `ux-patterns-sources.md`'s existing 6-source table** | Would mix behavioral pattern literature with shipped product benchmarks under one label, breaking the "5/6 sources" terminology already baked into ADR-036, the skill, and the pipeline. |
| **New parallel skill + pipeline** (`design-systems-benchmark-review`) | Structural changes to a component almost always coincide with the behavioral trigger (a new variant is both a new UX behavior and a new name/shape) — a second full skill+pipeline would mean running two near-identical "present → approve → document" flows back to back for the same change. |
| **No trigger matrix — always consult for every component touch** | Would force a benchmark lookup even for a contrast fix or typo, with no governance value; the structural trigger matrix keeps the check proportional to the kind of change. |
| **Treat benchmark conventions as binding** | Contradicts "the human always has the final word" — Agentica's own conventions may deliberately diverge, as long as the divergence is documented. |

---

## Consequences

**For AI agents:**
- When a change is structural (new component/variant/prop/token/API), run Step 2bis of
  `ux-pattern-review`: consult the benchmark registry, present findings with links,
  wait for the human's adopt/diverge decision per row.
- Record the decision in the guideline's `## Design System Benchmark` section and, for
  any divergence, in the component's implementation ADR.
- The `ux-patterns` quality-gate pipeline's check #4 verifies this happened for
  structural changes before the commit is approved.

**For humans:**
- An explicit, linked comparison against real production design systems before a new
  name or token shape ships — arbitration on industry precedent rather than an
  improvised choice, with the option to diverge on the record.

**Accepted cost:**
- A structural change now carries one more table to review (benchmark, alongside the
  existing behavioral pattern table) — accepted as a governance safeguard, consistent
  with ADR-036's own trade-off.

**Retroactive application:**
- Not applied retroactively to already-shipped components; the registry governs new
  structural changes going forward. A component revisited for an unrelated structural
  change (e.g. a new variant) picks up the benchmark check at that point.
