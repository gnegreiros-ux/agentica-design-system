# ADR-109 — Agentica owns its foundation; the builder leaves this repository

> **Date:** 2026-12-13
> **Status:** 🔶 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** governance
> **Logical path:** decisions/ADR-109-agentica-owns-its-foundation.md
> **Read before:** AGENTS.md, governance/rules/foundation.md
> **Relations:** governance/rules/foundation.md, tests/governance/foundation-rule-structure.spec.js, decisions/CHANGELOG-structure.md, decisions/ADR-098-primitive-direct-blocking-in-ci.md, decisions/ADR-099-workstream-version-follows-published-packages.md (deprecated), decisions/ADR-105-clone-core-source-rename.md

---

## Context

This repository holds two products that grew together:

- **Agentica**, the design system: tokens, components, npm packages, guidelines, the
  agentica.design site.
- **The builder**: brand-agnostic tools to build any agentic design system — the
  foundation (`GOVERNANCE.md`), the Clone, the Master Skill and the doc-generator, with
  the scripts and specs that keep them in sync.

The goal is now to finish Agentica and use it the way a product team would. That needs
Agentica to stand on its own. An inventory of every reference to the builder outside the
builder's own folders (2026-12-13) found that Agentica imports no builder code. Its only
real dependency is the **text of the four non-negotiable rules**, which lives in
`GOVERNANCE.md` — a file that must stay brand-agnostic (tested) and is copied into the
Clone and the Master Skill by `scripts/sync-governance.mjs`. Agentica's own rules,
prototyping skill, token audit and one spec pointed at it.

The builder was extracted on 2026-12-13, with its history, to its own repository,
`agentica-builder`, where its test suite passes on its own. It is parked: not actively
developed.

## Decision

1. **Agentica owns its foundation.** The four rules move to
   `governance/rules/foundation.md`. Their numbering, titles and statements are unchanged;
   their examples and verifications are written in Agentica's terms (its token names, its
   audits, its CI). The file is not synchronized with `GOVERNANCE.md` and evolves under
   ADR review like any other rule. Relaxing or removing one of the four rules still
   requires its own ADR.
2. **Every Agentica reference to `GOVERNANCE.md` points to `foundation.md`**: the
   prototyping rule and skill, `scripts/audit-tokens.js`, the Rule 4 spec. `AGENTS.md` and
   the site's agent reading order list `foundation.md` right after `DESIGN.md`.
3. **`tests/governance/foundation-rule-structure.spec.js`** fails if a rule is renumbered,
   renamed, added or removed, or loses its Statement / Why / Verification.
4. **The builder leaves this repository**, in one step: its files and specs are removed
   together with every link that only existed to accommodate it (audit exemptions,
   Playwright fixture server, npm scripts, CI filters). The two cannot be split: each
   link serves a builder file, and cutting it first turns CI red. The move is logged in
   `decisions/CHANGELOG-structure.md`. The builder's decisions (ADR-100, ADR-105 and
   others) stay in `decisions/` as history.

## Rationale

- Agentica cannot be independent while its most basic rules live in a file owned by
  another product, and that the other product requires to stay neutral.
- Restating the rules in Agentica's terms makes them directly checkable: each
  verification names a real script, spec or workflow of this repository.
- Keeping the statements unchanged means no existing ADR or rule that cites "Rule 3" or
  "Rule 4" changes meaning.

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|----------------------|
| Keep pointing at `GOVERNANCE.md` until the builder is removed | Leaves Agentica depending on the builder for exactly the period the separation is being done, and loses the rules the day the builder leaves. |
| Add Agentica as a third sync target of `sync-governance.mjs` | Ties Agentica to the builder's tooling permanently, and forces Agentica's rules to stay brand-agnostic. |
| Put the rules in `DESIGN.md` or `AGENTS.md` | `DESIGN.md` is the portable brand contract and `AGENTS.md` the agent router; both already point to rule files rather than holding rules. A rule file in `governance/rules/` follows the existing structure. |

## Consequences

- Agentica's foundation can now diverge from the builder's `GOVERNANCE.md`. Changes to
  one never propagate to the other.
- ADR-099, which tied Agentica's `v1.0.0` to the builder workstream, is deprecated
  separately: it recorded a project-management choice, not a design system decision.
