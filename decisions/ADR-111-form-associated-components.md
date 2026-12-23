# ADR-111 — Form controls are form-associated custom elements

> **Date:** 2026-12-22
> **Status:** ✅ Active
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** component
> **Logical path:** decisions/ADR-111-form-associated-components.md
> **Read before:** guidelines/components/input.md, VERSIONING.md
> **Relations:** components/agtc-input.js, components/agtc-checkbox.js, components/agtc-toggle.js, components/agtc-radio-group.js, decisions/ADR-110-versioning-and-support-policy.md, framework-examples/angular-app/README.md, issue 315

---

## Context

The native `<input>` of each control lives in shadow DOM, so a surrounding `<form>` does
not see it: nothing is submitted, reset or validated. Values only come out as events.
In the Angular example, built-in forms work with `agtc-input` alone.

## Decision

`agtc-input`, `agtc-checkbox`, `agtc-toggle` and `agtc-radio-group` become
form-associated (`static formAssociated`, `ElementInternals`). They behave like the native
control they stand for:

| Behaviour | Rule |
|---|---|
| Submitted value | `name=value`. Checkbox and toggle submit only when checked (default value `on`); a radio group only when an option is selected; an indeterminate checkbox follows `checked` |
| Disabled | A disabled control submits nothing, including when disabled by a `<fieldset>` |
| Reset | Restores the value or checked state the element had when first connected |
| Enter in a text field | Submits the form |
| Constraint validation | `required`, and for text fields the native type, pattern and length checks, are reported to the form (`checkValidity`, `reportValidity`) |
| Error display | Unchanged: `invalid` and `error-message` stay controlled by the consumer. Validation never turns a field red by itself |
| Validation wording | While `agtc-input` is `invalid` and the native checks also refuse it, `error-message` is the validation message |

`agtc-button` is form-associated too, so that `type="submit"` and `type="reset"` act on the
surrounding form (they had no effect). `preventDefault()` on `agtc-click` or `click` cancels
it. As with a native button, the form is acted on once the click has finished propagating, and
a handler that already submitted the form is not doubled.

`agtc-radio-group` gains a `required` property. `agtc-radio` is only supported inside a
group. Existing events and properties do not change.

`agtc-segmented` is excluded: its contract says it is not a form field (immediate effect).

## Rationale

- It is the browser's own mechanism: it works with a plain `<form>` and every framework.
- It adds behaviour without removing any: a `minor` release under ADR-110.
- Keeping error display with the consumer preserves the "validate on blur" pattern of the
  input guideline.

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|----------------------|
| Manual binding only (`[value]` + `agtc-change`) | No native submission and no validation; every product rewrites the wiring. |
| Angular `ControlValueAccessor` directives only | Helps Angular alone. Still planned as a second step, since this ADR does not connect `ngModel` or reactive forms. |
| Accessors generated from the manifest | A generator to maintain for four controls. |
| Put the `<input>` in light DOM | Breaks style encapsulation and the existing contracts. |

## Consequences

- A product that already mirrors these values into hidden inputs would submit them twice:
  the release note must say so. So would a product that submits by hand after an `await`,
  or with `form.submit()`, from a `type="submit"` button: neither can be detected.
- Browser autofill and password managers remain limited by shadow DOM; this decision does
  not change that.
- Each control needs tests in a real form on Chromium, Firefox and WebKit, an
  accessibility review, and the framework examples updated to use native submission.
- The implementation is tracked separately from the decision.
