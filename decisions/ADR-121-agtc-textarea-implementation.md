# ADR-121 — `agtc-textarea`: a multi-line field whose limit never blocks typing

> **Date:** 2026-12-28
> **Status:** 🟡 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** component
> **Logical path:** decisions/ADR-121-agtc-textarea-implementation.md
> **Read before:** AGENTS.md, DESIGN.md, guidelines/components/textarea.md
> **Relations:** components/agtc-textarea.js, guidelines/components/textarea.md, guidelines/components/input.md, decisions/ADR-033-agtc-input-implementation.md, decisions/ADR-036-ux-pattern-review-pre-composant.md, decisions/ADR-094-control-min-max-width.md, decisions/ADR-111-form-associated-components.md, decisions/ADR-115-overridable-component-strings.md, decisions/ADR-116-component-focus-method.md

---

## Context

A product team could not build an ordinary profile or comment form: there was no
multi-line field. The gap showed in two independent runs of the agent skill (#320), and
ADR-033 had left `agtc-textarea` out of the first version of `agtc-input`. ADR-094 had
already reserved a width ceiling for it. The work is ticket #407, part of #404.

## Decision

Add `agtc-textarea`, the multi-line sibling of `agtc-input`, form-associated (ADR-111), with
a public `focus()` (ADR-116) and overridable strings (ADR-115).

| Part | Decision |
|---|---|
| Size | `rows` (default 4). `resizable` (boolean, default off) shows a **vertical** handle only |
| Limit | One attribute, `maxlength`. Absent: no limit, no counter. Present: a counter `120 / 500` |
| Over the limit | **Typing is not blocked.** The field turns red, the error text says how many characters are too many, and the form refuses to submit (`tooLong`) |
| Native `maxlength` | Not passed to the inner `<textarea>`: it would cut a long paste in silence |
| Counter for screen readers | The visible pair of numbers is hidden from them. A sentence is linked by `aria-describedby` and announced by a polite live region once typing pauses (1 s) |
| Strings | `remaining-label`, `over-label`, with a `{count}` placeholder; English defaults |
| Tokens | The input's component tokens, and `semantic.size.control.max-width-multiline` (reserved by ADR-094, now consumed). No new token |

## Rationale

The patterns come from the UX pattern review of 2026-12-28, with the design-systems
benchmark. All nine proposed rows were approved.

- **Limit that does not block:** [GOV.UK character count](https://design-system.service.gov.uk/components/character-count/)
  and [Atlassian](https://atlassian.design/components/form/examples) allow the overrun so a paste is never lost.
  [Carbon](https://carbondesignsystem.com/building-blocks/core/components/text-input) blocks instead; not followed.
- **Announcement when typing pauses:** GOV.UK and [USWDS](https://designsystem.digital.gov/components/character-count/).
  USWDS notes that people struggle to notice the overrun, so the over-limit sentence is also the error text.
- **Resize and rows:** [NYSDS](https://designsystem.ny.gov/components/textarea/) and
  [Web Awesome](https://webawesome.com/docs/components/textarea/): vertical by default, 4 rows.
- **Counter only with a limit, error replacing the helper text:** [Material 3](https://m3.material.io/components/text-fields/guidelines).
- **Validation on blur and on submit, live counter as the exception:** [Smashing](https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux/), [NN/g](https://www.nngroup.com/articles/errors-forms-design-guidelines/).

Divergences from the benchmark, each justified in the guideline: a boolean `resizable`
instead of a `resize` enum (only the vertical handle is allowed), `maxlength` alone
switching the counter on instead of a `with-count` switch, and `helper-text` /
`error-message` instead of `hint` / `description`, to stay consistent with `agtc-input`.

## Consequences

- The skill and its references describe the component without a manual edit: they are generated.
- Length counts UTF-16 code units, like the native attribute; an emoji can count as two.
  Documented in the guideline.
- Not read in the benchmark: Polaris and Spectrum (no usable page), Material's Specs and
  Accessibility tabs. A screen-reader check by a person (VoiceOver at least) is still due before release.
- The Figma component is a follow-up: no Figma file was touched.
