# ADR-107 — Prototyping rule, loaded via a triggered skill, not AGENTS.md's always-read list

> **Date:** 2026-12-09
> **Status:** ✅ Active
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** governance
> **Logical path:** decisions/ADR-107-prototyping-rule-triggered-skill.md
> **Read before:** AGENTS.md, GOVERNANCE.md
> **Relations:** governance/rules/prototyping.md, .claude/skills/prototyping/SKILL.md, CLAUDE.md, governance/ai-skills-reference.md, decisions/ADR-071-english-only-future-content.md, decisions/ADR-036-ux-pattern-review-pre-composant.md

---

## Context

Agentica had no documented rule for functional prototypes (HTML/CSS/JS built with
Agentica components to test behavior with users) — isolation, data/hosting rules,
or how a gap found during prototyping becomes a GitHub Projects ticket. A rule
document was supplied for this purpose, proposing the non-negotiable criteria
(Agentica components/tokens only, no hard-coded style, WCAG 2.2 AA, human has the
final word), the `prototypes/<slug>/` + `proto/<slug>` isolation model, fictional
data only, a gap taxonomy, and a gated GitHub Projects ticket process — content
this ADR does not re-litigate.

Two things in the supplied document needed a decision, not just a transcription:

1. **Where it lives.** The document proposed `rules/prototyping.md` at the repo
   root. No such root-level `rules/` folder exists; every agent-facing rule in this
   repo lives under `governance/rules/` (e.g. `git-workflow.md`,
   `post-change-pipeline.md`).
2. **How it's loaded.** The document assumed it would join `AGENTS.md`'s "Files to
   read before any action" list — the set read on **every** task, regardless of
   relevance.
3. **What language it's written in.** The document's own §8 prescribed French as
   the rule's working language. ADR-071 makes English the sole language for all
   new repository content, rules and skills included, with no exception besides
   `site/`.

## Decision

1. **Location: `governance/rules/prototyping.md`**, consistent with every other
   agent-facing rule file in this repository.
2. **Loading: a triggered Claude Code Skill (`.claude/skills/prototyping/SKILL.md`),
   not AGENTS.md's always-read list.** Prototyping is occasional — most sessions in
   this repo never touch a prototype — so paying its read cost on every task is
   wasted context. The skill's `description:` frontmatter is the trigger: it loads
   `governance/rules/prototyping.md` only when a prototype is actually being built
   or resumed. This mirrors the existing `ux-pattern-review` skill, which is gated
   the same way (ADR-036) rather than being part of the mandatory read set.
3. **Language: English**, with the supplied document's §8 (prescribing French)
   dropped. `governance/rules/prototyping.md` follows ADR-071 like every other rule
   and skill file; the public-facing artifacts it describes (GitHub tickets, the
   per-prototype `README.md`, conversations with the human) stay in whatever
   language the people doing that work actually use — this rule doesn't impose a
   language on them, since ADR-071 never required that either.
4. The skill is documented on the same three surfaces as every other skill:
   `.claude/skills/prototyping/SKILL.md` itself, `CLAUDE.md`'s "Key skills to know"
   list, and `governance/ai-skills-reference.md` (for non-Claude tools), where it is
   marked "not yet ported" like any skill without a working `.agents/skills/` port.

## Rejected alternatives

- **`rules/prototyping.md` at the repo root**, as originally proposed. Rejected:
  no other rule lives outside `governance/rules/`; a second root-level rules folder
  would fork the convention for no benefit.
- **Add it to AGENTS.md's "Files to read before any action."** Rejected: that list
  is read on every task; prototyping is occasional, so this would impose a
  standing context cost for a rule most sessions never need, with no corresponding
  benefit over a trigger.
- **Keep the supplied §8 and its French-language requirement, logging the conflict
  with ADR-071 as a gap instead of resolving it.** Rejected: the conflict was clear
  enough to resolve directly (English, like every other rule/skill file) rather
  than deferring a decision ADR-071 already made.

## Consequences

- A session doing unrelated work no longer reads prototyping rules at all; a
  session starting or resuming a prototype gets them via the `prototyping` skill
  trigger.
- `governance/rules/prototyping.md` and `.claude/skills/prototyping/SKILL.md` are
  English-only, consistent with every other rule and skill file post-ADR-071 —
  no French version is produced or maintained for them.
- If a non-Claude tool later needs this guardrail reproduced, `.agents/skills/` and
  `.gemini/hooks/` do not yet cover it; `governance/ai-skills-reference.md` records
  the gap descriptively, same as any skill without a working port.
