# Component: Textarea — Full Contract

> Version: 1.0.0
> Owner: design-system-team
> Last updated: 2026-12-28
> Any modification requires Principal Designer approval.
> **Type:** contract
> **Logical path:** guidelines/components/textarea.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/tokens-system.md
> **Relations:** guidelines/components/input.md, tokens/component.json, decisions/ADR-094-control-min-max-width.md, decisions/ADR-111-form-associated-components.md, decisions/ADR-115-overridable-component-strings.md, decisions/ADR-121-agtc-textarea-implementation.md

---

## Intent

**Why this component exists:**
Allow the user to write text that runs over several lines: a description, a comment, a
message. It is the multi-line sibling of `agtc-input` and shares its tokens, its label,
help and error anatomy, and its form association.

**This component is not:**
- A single-line field (use `<agtc-input>`)
- A rich-text editor (no formatting, no toolbar)
- A selector (use `<agtc-select>` once it exists, ticket 408)

---

## Properties

| Attribute | Type | Default | Description |
|----------|------|--------|-------------|
| `label` | String | — | **Required** — accessible label (WCAG 1.3.1) |
| `name` | String | — | Field name for forms |
| `value` | String | `''` | Current value |
| `placeholder` | String | — | Hint text — never used alone as a label |
| `helper-text` | String | — | Contextual help below the field. Gives way to the error text while there is one |
| `error-message` | String | — | Error message (visible when `invalid`) |
| `invalid` | Boolean | `false` | Error state — red border + role=alert |
| `disabled` | Boolean | `false` | Disabled — subtle background, non-interactive |
| `readonly` | Boolean | `false` | Read-only — transparent background |
| `required` | Boolean | `false` | Required — `*` marker + aria-required |
| `rows` | Number | `4` | Initial height, in lines of text |
| `resizable` | Boolean | `false` | Shows a vertical resize handle. The width is never resizable |
| `maxlength` | Number | — | Length limit. Shows a counter. **Typing is not blocked**: past the limit the field is invalid |
| `remaining-label` | String | `{count} characters remaining` | Counter sentence under the limit, read by screen readers (ADR-115) |
| `over-label` | String | `{count} characters over the limit` | Counter sentence over the limit, shown as the error and read by screen readers (ADR-115) |
| `autocomplete` | String | — | HTML autocomplete hint |

`{count}` is replaced by the number of characters left, or too many.

---

## Events

| Event | Detail | Trigger |
|-----------|--------|---------------|
| `agtc-input` | `{ value, name }` | On every keystroke |
| `agtc-change` | `{ value, name }` | On blur |

---

## Length limit

One attribute, `maxlength`, and no second switch:

| Situation | Behavior |
|-----------|----------|
| No `maxlength` | No limit, no counter |
| `maxlength` set, under the limit | Counter `120 / 500` under the field, right-aligned with the control |
| Over the limit | Typing and pasting still work. The border and the counter turn red, the error text says how many characters are too many, and the form refuses to submit |

Why the limit does not block typing: a long paste is then never silently cut, and the person
can shorten it with the text in front of them (GOV.UK, Atlassian). The native `maxlength`
attribute is deliberately not passed to the inner `<textarea>`.

Length counts UTF-16 code units, the same unit as the native attribute and as most server-side
checks. An emoji or a combined character can count as more than one.

---

## Tokens used

The textarea belongs to the field family and reuses the input's component tokens: one
change to the family's look changes both.

| Property | Component token |
|-----------|-----------------|
| Background | `component.input.default.background` |
| Border | `component.input.default.border` |
| Border focus | `component.input.default.border-focus` |
| Border error | `component.input.default.border-error` |
| Text | `component.input.default.text` |
| Placeholder | `component.input.default.placeholder` |
| Radius | `component.input.default.radius` |
| Padding X | `component.input.default.padding-x` |
| Padding Y | `component.input.default.padding-y` |
| Min-width | `semantic.size.control.min-width` (64px) |
| Max-width | `semantic.size.control.max-width-multiline` (640px) |

---

## Width contract (ADR-094)

The control is bounded like `agtc-input`, with the multi-line ceiling that ADR-094 reserved:
640px, about 70 characters at the body size, inside the 45–75 characters comfortable for
reading. The counter lines up with the control's right edge, not the container's. For a
narrower field, set the width on the container.

---

## Forms (ADR-111)

- Submits `name=value` with the surrounding `<form>`, line breaks included. Enter adds a
  line; it does not submit the form.
- `required` blocks an empty submission. It never turns the field red: `invalid` and
  `error-message` stay yours to set. Going over `maxlength` is the one exception, because the
  component itself knows the value is too long.
- Over the limit, the browser announces the over-limit sentence as its refusal message.
- A form reset restores the initial value. A disabled field or `<fieldset>` submits nothing.

---

## Accessibility — non-negotiable

| Rule | Value |
|-------|--------|
| Label required | WCAG 1.3.1 — never placeholder alone |
| Text contrast | 4.5:1 minimum (WCAG AA) |
| Visible focus | `outline` on the `.control` wrapper |
| Invalid state | `aria-invalid="true"`, also when over the limit; the message sits inside a `role="alert"` region, not on it |
| Required field | `aria-required="true"` + visual `*` marker |
| Linked descriptions | `aria-describedby` on the helper text (when shown), the error text and the counter sentence, so focus reads the current count |
| Counter | The visible `120 / 500` is hidden from screen readers (a bare pair of numbers says nothing). They get the sentence instead |
| Live announcement | A polite live region updates once typing pauses (1 s), never on each key |
| Not colour alone | Over the limit, the error text says it, besides the red border and counter |
| Resize handle | Native: pointer drag. Keyboard users change the height with `rows` |

---

## Behaviors and states

| State | Behavior |
|------|-------------|
| Default | Default border, surface background |
| Focus | Teal border + outline (border-focus) |
| Invalid | Red border, error message with role=alert, replaces the helper text |
| Over the limit | Same as invalid, from the count itself |
| Disabled | Subtle background, pointer-events none |
| Readonly | Transparent background, not editable |

---

## Anti-patterns

| Avoid | Reason |
|----------|--------|
| Textarea without a `label` | Inaccessible (WCAG 1.3.1) |
| Placeholder as the only label | Disappears on input, fails WCAG |
| A very large `maxlength` "just in case" | A counter for a limit nobody reaches is noise. Leave `maxlength` off when there is no real limit |
| `maxlength` shorter than the question needs | A narrow limit makes people cut what they meant (GOV.UK advises testing without a limit first) |
| `invalid` without an `error-message` | Error flagged without explanation |
| Making the field resizable in a tight layout | A tall field pushes the content below it. Keep `resizable` off unless people write long answers |
| Inline style on the field | Bypasses component tokens |

---

## UX Patterns Reference

> Patterns approved by the Design System Lead via the `ux-pattern-review` workflow
> on 2026-12-28 (ticket 407). Decision: **all nine approved**, the limit does not
> block typing.

| Pattern | Source | Applied | Justification |
|---------|--------|----------|---------------|
| The limit does not block typing; error at submission | [GOV.UK — Character count](https://design-system.service.gov.uk/components/character-count/) · [Atlassian — Form, character counter](https://atlassian.design/components/form/examples) | ✅ | A long paste is never lost. Carbon and NYSDS block instead; not followed |
| Counter only when a limit exists | [Material 3 — Text fields](https://m3.material.io/components/text-fields/guidelines) | ✅ | One attribute, `maxlength`, switches the counter on |
| Count announced when typing pauses, linked by `aria-describedby` | [GOV.UK — Character count](https://design-system.service.gov.uk/components/character-count/) · [USWDS — Character count](https://designsystem.digital.gov/components/character-count/) | ✅ | Announcing every key is noise. USWDS notes the overrun can go unnoticed, so it is also the error text |
| Vertical-only, opt-in resize | [NYSDS — Textarea](https://designsystem.ny.gov/components/textarea/) · [Web Awesome — Textarea](https://webawesome.com/docs/components/textarea/) · [Carbon — Text input](https://carbondesignsystem.com/building-blocks/core/components/text-input) | ✅ | Height only, so the width stays under the container's control |
| Initial height of 4 rows | [NYSDS — Textarea](https://designsystem.ny.gov/components/textarea/) · [Web Awesome — Textarea](https://webawesome.com/docs/components/textarea/) | ✅ | The two documented defaults agree |
| Error text replaces helper text | [Material 3 — Text fields](https://m3.material.io/components/text-fields/guidelines) · [Atlassian — Text area](https://atlassian.design/components/textarea/examples) | ✅ | The layout does not jump |
| Validate on blur and on submit; the counter is live | [Smashing — Inline validation](https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux/) · [NN/g — Errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/) | ✅ | Same contract as `agtc-input`. The counter is the documented real-time exception |
| Required marker `*` + `aria-required` | [Material 3 — Text fields](https://m3.material.io/components/text-fields/guidelines) · [NN/g — Errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/) | ✅ | Same as `agtc-input` |
| Width ceiling for readability | [Material 3 — Text fields](https://m3.material.io/components/text-fields/guidelines) | ✅ | 640px, reserved by ADR-094 |

**Not found in the sources read:** NN/g, IxDF and Smashing say nothing about counters or
resizing. Polaris and Spectrum could not be read (a redirect to an API index; a 404). Material's
Specs and Accessibility tabs were not read.

---

## Design System Benchmark

| Concern | Source consulted (link) | Convention observed | Adopted ✅ / Diverged ❌ | Justification |
|---------|-------------------------|---------------------|-------------------------|---------------|
| Rows and limit names | [NYSDS](https://designsystem.ny.gov/components/textarea/) · [Web Awesome](https://webawesome.com/docs/components/textarea/) | `rows`, `maxlength` | ✅ | Same names as the native attributes |
| Resize | [Atlassian](https://atlassian.design/components/textarea/examples) · [NYSDS](https://designsystem.ny.gov/components/textarea/) · [Web Awesome](https://webawesome.com/docs/components/textarea/) | An enum, `resize` (`none`, `vertical`, `horizontal`, `both`, `auto`) | ❌ | A boolean `resizable`: only the vertical handle is allowed, so there is nothing else to choose |
| Counter | [Web Awesome](https://webawesome.com/docs/components/textarea/) | A separate `with-count` switch | ❌ | `maxlength` alone switches the counter on: one idea, one attribute |
| Helper and error naming | [Web Awesome](https://webawesome.com/docs/components/textarea/) · [NYSDS](https://designsystem.ny.gov/components/textarea/) | `hint` / `description` | ❌ | `helper-text` and `error-message`, as on `agtc-input` |
| Focus from code | [Web Awesome](https://github.com/shoelace-style/webawesome/blob/HEAD/packages/webawesome/src/components/input/input.ts) | `focus(options)` method | ✅ | Same as `agtc-input` (ADR-116) |

---

## Implementation

### Web Component (Lit)
```html
<!-- Basic multi-line field -->
<agtc-textarea label="About you" name="bio"></agtc-textarea>

<!-- With help, and a taller start -->
<agtc-textarea
  label="Describe the problem"
  name="problem"
  rows="8"
  helper-text="What did you expect, and what happened instead?"
  required
></agtc-textarea>

<!-- With a limit: counter, no blocking -->
<agtc-textarea label="Short bio" name="bio" maxlength="280"></agtc-textarea>

<!-- Resizable -->
<agtc-textarea label="Notes" name="notes" resizable></agtc-textarea>

<!-- Error state -->
<agtc-textarea
  label="Comment"
  invalid
  error-message="We could not save your comment. Try again."
></agtc-textarea>

<!-- Counter sentences in your own words or language (ADR-115) -->
<agtc-textarea
  label="Short bio"
  maxlength="280"
  remaining-label="{count} left"
  over-label="{count} too many"
></agtc-textarea>
```

---

## Governance

| Action | Approval required |
|--------|-------------------|
| Adding a property or a state | Principal Designer + Tech Lead |
| Modifying a component token | Principal Designer |
| Changing the limit or validation behavior | Design system team |
| Accessibility bug fix | Design system team review |
