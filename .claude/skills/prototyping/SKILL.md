---
name: prototyping
description: Rules for building a functional prototype (HTML/CSS/JS) with Agentica to test behavior with users — component/token discipline, WCAG, isolation (prototypes/<slug>/, proto/<slug> branch, never merged to main), fictional data only, and how to turn a validated gap into a GitHub Projects ticket. Use when asked to build, scaffold, or iterate on a prototype, mockup-in-code, or user-test harness with Agentica components.
---

# Skill: prototyping

> Guardrails for functional prototypes built to test behavior with users.
> Loaded only when a prototype is being created or worked on — not part of the
> always-read governance set, since prototyping is occasional.
> **Type:** skill
> **Logical path:** .claude/skills/prototyping/SKILL.md
> **Read before:** AGENTS.md, governance/rules/foundation.md, governance/rules/prototyping.md
> **Relations:** governance/rules/prototyping.md, governance/rules/tokens-system.md, governance/rules/git-workflow.md, decisions/ADR-107-prototyping-rule-triggered-skill.md

---

## When to run this skill

- Starting a new functional prototype (user testing, flow validation, exploring a
  gap in the system).
- Resuming work on an existing `prototypes/<slug>/` folder.
- **Not necessary** for production component work, Storybook stories, or the
  public site — those follow the normal component/`post-change-pipeline` flow.

## What to do

Read `governance/rules/prototyping.md` in full before writing any prototype code
or creating its branch/folder. It covers:

- The non-negotiable criteria (Agentica components only, semantic/component
  tokens only, no hard-coded style, WCAG 2.2 AA, human has the final word) —
  not relaxed for a prototype.
- Isolation: `prototypes/<slug>/`, branch `proto/<slug>`, never merged to `main`,
  a `README.md` per prototype.
- Data and hosting: fictional data only, local by default, external hosting
  requires prior human approval (Law 25).
- The definition of "done" and how to log a gap (`gap:missing-component`,
  `gap:missing-variant`, `gap:token`, `gap:contract`, `gap:a11y`).
- The gated process for turning a gap into a GitHub Projects ticket — propose
  the full list to the human, no creation before explicit approval.

> **The human always has the final word.** This skill and the rule it loads
> propose; they never create a ticket, host externally, or delete a prototype
> on their own.
