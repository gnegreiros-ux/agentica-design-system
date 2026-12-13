# Rule: prototyping

> Functional prototypes (HTML/CSS/JS) built with Agentica to test behavior with
> users. Not production code; never merged into `main`.
> **Type:** rule
> **Logical path:** governance/rules/prototyping.md
> **Read before:** AGENTS.md, governance/rules/foundation.md
> **Relations:** .claude/skills/prototyping/SKILL.md, governance/rules/tokens-system.md, governance/rules/git-workflow.md, decisions/ADR-107-prototyping-rule-triggered-skill.md

---

## 1. Purpose and scope

A functional prototype serves to:

1. **test behavior** with users (flows, validation, error states, accessibility);
2. **stress-test the system**: every prototype reveals gaps (components, variants,
   tokens, contracts) that feed the backlog.

A prototype is **never production code**. If validated, its implementation is
tracked as a separate ticket and rebuilt through the normal flow.

---

## 2. Non-negotiable criteria

These criteria come from Agentica's foundation (`governance/rules/foundation.md`). They are not relaxed
"because it's a prototype" — that is precisely what lets a prototype stress-test
the system.

| # | Criterion | Verification |
|---|-----------|--------------|
| C1 | **Agentica components only.** No component recreated in free-form HTML/CSS if a component already exists. | Review of markup used |
| C2 | **Semantic or component tokens only.** Never a primitive token consumed directly. | Token audit |
| C3 | **No hard-coded style** (color, spacing, typography, radius). | Hard-coded-style audit |
| C4 | **WCAG 2.2 AA**: contrast, text alternatives, ARIA, keyboard navigation, visible focus, screen readers. | axe-core + manual keyboard walkthrough |
| C5 | **Human has the final word**: no ticket creation, no external hosting, no deletion without approval. | 🛑 stop points |

**If a need cannot be met without breaking C1–C3** (missing component or token):
do not work around it. Use the closest existing component, log the gap (section 6),
and flag it.

---

## 3. Isolation

- **Folder:** `prototypes/<slug>/` (slug in English, kebab-case).
- **Branch:** `proto/<slug>`.
- **Never merged into `main`.** No PR from a prototype to `main`.
- Each prototype has a `README.md`: objective, test scenario, status, links to any
  tickets created.
- **Deletion or archiving**: only after a human decision. 🛑

---

## 4. Data and hosting

- **Fictional data only.** Never a real health insurance number, name, address,
  date of birth, or other real personal information.
- By default, the prototype runs **locally**.
- Any **external hosting** (remote user testing) requires prior human approval
  🛑: Quebec's Law 25 applies to the hosting and to data entered by participants.

---

## 5. Definition of "done"

A prototype is done when:

- [ ] it runs locally with no console error;
- [ ] C1–C3 are respected, or each exception is logged as a gap;
- [ ] axe-core reports no violation (or each violation is logged as a gap);
- [ ] a full keyboard walkthrough has been verified;
- [ ] the test scenario is documented in the `README.md`;
- [ ] the list of gaps is written and **proposed** to the human (section 7).

---

## 6. Gap types

| Type | Label | Example |
|------|-------|---------|
| Missing component | `gap:missing-component` | No "stepper" component for a multi-step form |
| Missing variant | `gap:missing-variant` | Button with no "destructive" variant |
| Missing or misnamed token | `gap:token` | No semantic token for a warning's background |
| Ambiguous contract | `gap:contract` | The field's contract doesn't specify blur-error behavior |
| Accessibility | `gap:a11y` | Incorrect focus order in the modal |

Every label also carries `source:prototype`.

---

## 7. Creating tickets in GitHub Projects

### 7.1 Ticket criterion

A gap becomes a ticket **only if it carries a defined action** (even conditional
or deferred). A plain observation with no action stays in the prototype's
`README.md`, outside the Project.

### 7.2 Process

1. **List** the gaps per the template in 7.3.
2. **Check for duplicates**: `gh issue list --search "<keywords>" --state all`. If
   a ticket already exists, propose a comment on it instead of a new ticket.
3. **Read the Project's configuration** instead of guessing it:
   `gh project list --owner <owner>` then `gh project field-list <number> --owner <owner>`.
4. **Propose the full list to the human** (titles, types, proposed fields,
   duplicates found). 🛑 **No creation before explicit approval.**
5. After approval: `gh issue create` (with labels), then `gh project item-add` to
   add it to the Project.
6. Update the prototype's `README.md` with the links to the tickets created.

### 7.3 Ticket template

```markdown
**Title:** [gap:<type>] <short description>

**Context**
Prototype: prototypes/<slug>/ (branch proto/<slug>)
Screen / step: <where the gap appears>

**Observation**
<what is missing or problematic, factual>

**Workaround used in the prototype**
<closest component or token used, or "none">

**Proposed action**
<what should be done — to be approved by the human>

**Governance**
- [ ] Requires a TCR (semantic token or component change)
- [ ] Requires an ADR (architecture or contract decision)
- [ ] Accessibility impact
```

### 7.4 Forbidden

- Never draft or submit a TCR or ADR yourself: only check the "Requires" box and
  let the human decide.
- Never modify an existing ticket without approval.
- Never move a ticket across Project columns (status): that is a human decision.
