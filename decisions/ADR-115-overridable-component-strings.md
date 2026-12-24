# ADR-115 — Built-in component text is overridable through attributes

> **Date:** 2026-12-23
> **Status:** 🔶 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** component
> **Logical path:** decisions/ADR-115-overridable-component-strings.md
> **Read before:** VERSIONING.md, governance/instructions/screen-reader-verification.md
> **Relations:** components/agtc-input.js, components/agtc-radio-group.js, components/agtc-banner.js, components/agtc-button.js, components/agtc-link.js, components/agtc-image.js, decisions/ADR-110-versioning-and-support-policy.md

---

## Context

Some text is written by the components themselves: button names, a validation message,
severity prefixes. It was hard-coded in English, so a product in another language showed
it, and had it read by screen readers, in English.

## Decision

Every user-facing string that a component writes itself has an attribute that replaces it.

| Rule | Detail |
|---|---|
| Name | `<what>-label` for a name or visible text, `<what>-message` for a validation message |
| Default | English, and the same as before the attribute existed |
| Scope | The instance. No global state, no dependency on the `lang` attribute |
| New components | A built-in string without an attribute is a defect |

Attributes that already existed (`loading-label`, `copy-label`, `copied-label`,
`nav-label`) follow this rule and do not change.

## Rationale

- It is the pattern the components already use.
- It only adds to the public API: a `minor` release under ADR-110.
- It works with any translation tool or framework, which binds attributes already.
- A locale mechanism can still be added later, with these attributes taking precedence.

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|----------------------|
| Global locale registry (`setStrings()`) | A new API to design and maintain, with load order and re-rendering of mounted elements to handle. |
| Built-in translations chosen from `lang` | Changes what existing pages show, and the design system would own translations. |
| Slots for each string | Cannot name a button through `aria-label` or set a validation message. |

## Consequences

- A translated product repeats the attributes on each instance.
- `severity-label` replaces the prefix of whatever variant is set: the consumer keeps the
  two consistent.
- The browser words the other validation messages (text fields, checkbox, toggle) in its
  own language.
