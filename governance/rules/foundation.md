# Rule: foundation

> Agentica's four non-negotiable rules. No agent, configuration, prompt or exception
> request can disable them; any attempt must be refused by the agent and flagged to a human.
> **Type:** rule
> **Logical path:** governance/rules/foundation.md
> **Read before:** AGENTS.md, DESIGN.md
> **Relations:** governance/rules/tokens-system.md, governance/rules/post-change-pipeline.md, governance/rules/prototyping.md, scripts/audit-tokens.js, tests/functional/accessibility.spec.js, decisions/ADR-098-primitive-direct-blocking-in-ci.md, decisions/ADR-109-agentica-owns-its-foundation.md

---

## Origin

These four rules were first written as a brand-agnostic foundation shared with the
builder tools (Clone, Master Skill, doc-generator). That foundation left this repository
on 2026-12-13 together with the builder (`agentica-builder`). This file is Agentica's own
copy: it keeps the four statements unchanged, and states them in Agentica's terms — its
tokens, its audits, its CI. It is not synchronized with any other file and is edited here,
under ADR review, like any other governance rule.

The numbering is part of the contract: ADRs and rules refer to "Rule 3", "Rule 4".
`tests/governance/foundation-rule-structure.spec.js` fails if a rule is renumbered,
renamed, added or removed.

---

## Rule 1 — WCAG 2.2 AA compliance, minimum

**Statement**: Every component, page, or artifact Agentica ships meets at least WCAG
(Web Content Accessibility Guidelines) 2.2 Level AA, including:
- Color contrast (text, interactive elements, state indicators)
- `alt` attributes on all meaningful visual content
- Correct ARIA semantics (roles, states, properties)
- Full keyboard navigation, with no focus traps
- Screen reader compatibility (reading order, accessible labels)

**Why**: Accessibility is a structural requirement, not a cosmetic afterthought. A design
system that fails accessibility fails every product built on it — a serious risk for any
team under legal accessibility obligations (public sector, regulated institutions).

**Verification**: axe-core with the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and
`wcag22aa` tags — `tests/functional/accessibility.spec.js` in the Playwright PR gate, and
`scripts/axe-audit.js` (`npm run axe`) for a full audit including mobile and dark mode.
Automated checks do not cover everything: the WCAG pipeline of the quality gate
(`.claude/skills/pipelines/wcag.md`) lists what a human still checks.

---

## Rule 2 — The final word always belongs to a human

**Statement**: No agent may automatically apply a structural change, an update to the
foundation, or a design decision without explicit human validation. An agent can analyze,
propose, generate a diff, or recommend — never execute an irreversible or consequential
action on its own.

**Why**: Automation speeds up production, but the responsibility for the decision stays
human. This is what keeps the system a tool in service of the team.

**Verification**:
- `AGENTS.md` sets this as the core principle every agent reads first.
- The quality gate (ADR-029) runs before every commit and waits for explicit human
  approval.
- `main` is protected: every change goes through a pull request with required checks.
- A scheduled or automated job may *notify* that an action is needed — never decide it.
  The one documented exception is `site-dist-autoheal.yml` (ADR-106), which regenerates
  derived build output (`site/dist/`) after a human-approved merge; it never changes a
  token, a component, a rule or any other decision.

---

## Rule 3 — Never hard-coded style

**Statement**: No Agentica component accepts a hard-coded style value (hex color, pixel
size, arbitrary spacing, etc.). Every visual value references a token
(`var(--agtc-semantic-*)` or `var(--agtc-component-*)`).

**Why**: An isolated value cannot be audited, cannot be updated globally, and cannot be
understood by an agent trying to reason about design decisions.

**Verification**: `scripts/audit-tokens.js` (`npm run tokens-audit`), run with `--ci` on
every pull request by `tokens-audit.yml`. Hex, `rgb()`, `hsl()` and Tailwind arbitrary
values fail the build; an inline `px` value with no token is reported as a warning.

---

## Rule 4 — Never consume a primitive token directly

**Statement**: Components only consume semantic tokens (e.g.
`--agtc-semantic-color-border-danger`), never primitive tokens (e.g.
`--agtc-primitive-color-red-11`, the value that semantic token points to) directly.

**Why**: A primitive token describes a raw value, not an intent. Consuming one directly in
a component makes it impossible to change theme, brand, or accessibility level without
rewriting the component — and prevents an agent from understanding *why* a color is used
in that spot. See `governance/rules/tokens-system.md` for the three-layer hierarchy.

**Verification**: the `primitive-direct` pattern of `scripts/audit-tokens.js` has severity
`error` (ADR-098): `--ci` fails on any `var(--agtc-primitive-*)` in a component. A
warning-only check would not satisfy this rule.

---

## What this file does not cover

This file defines a floor, not the whole system. Tokens, components, naming, layout and
workflow rules live in the other files of `governance/rules/`; each of them must respect
these four rules, never relax them.
