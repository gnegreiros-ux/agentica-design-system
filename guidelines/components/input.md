# Component: Input — Full Contract

> Version: 1.0.0
> Owner: design-system-team
> Last updated: 2026-09-05
> Any modification requires Principal Designer approval.
> **Type:** contract
> **Logical path:** guidelines/components/input.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/tokens-system.md
> **Relations:** tokens/component.json, DESIGN.md

---

## Intent

**Why this component exists:**
Allow the user to enter textual or structured data in a form.

**This component is not:**
- A selector (use `<agtc-select>`)
- A long text area (use `<agtc-textarea>`)
- A button (use `<agtc-button>`)

---

## Supported types

| Type | Usage |
|------|-------|
| `text` | Free-form input (default) |
| `email` | Email address with native validation |
| `password` | Password with built-in show/hide toggle |
| `number` | Numeric value (native spinners removed) |
| `search` | Search field |
| `tel` | Phone number |
| `url` | URL with native validation |

---

## Properties

| Attribute | Type | Default | Description |
|----------|------|--------|-------------|
| `label` | String | — | **Required** — accessible label (WCAG 1.3.1) |
| `hide-label` | Boolean | `false` | Visually hides the label (kept in the DOM, still accessible) — exception for icon-clarified search fields only, see UX Patterns Reference |
| `type` | String | `text` | HTML input type |
| `name` | String | — | Field name for forms |
| `value` | String | `''` | Current value |
| `placeholder` | String | — | Hint text — never used alone as a label |
| `helper-text` | String | — | Contextual help below the field |
| `error-message` | String | — | Error message (visible when `invalid`) |
| `invalid` | Boolean | `false` | Error state — red border + role=alert |
| `disabled` | Boolean | `false` | Disabled — subtle background, non-interactive |
| `readonly` | Boolean | `false` | Read-only — transparent background |
| `required` | Boolean | `false` | Required — `*` marker + aria-required |
| `icon` | String | — | Lucide icon as prefix |
| `icon-suffix` | String | — | Lucide icon as suffix |
| `maxlength` | Number | — | Maximum length |
| `autocomplete` | String | — | HTML autocomplete hint |
| `show-password-label` | String | `Show password` | Accessible name of the button that reveals the password (ADR-115) |
| `hide-password-label` | String | `Hide password` | Accessible name of the button that hides the password (ADR-115) |

---

## Events

| Event | Detail | Trigger |
|-----------|--------|---------------|
| `agtc-input` | `{ value, name }` | On every keystroke |
| `agtc-change` | `{ value, name }` | On blur |

---

## Tokens used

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
| Max-width | `semantic.size.control.max-width` (480px) |

---

## Width contract (ADR-094)

`.control` is bounded, not open-ended:

| Bound | Value | Purpose |
|-------|-------|---------|
| `min-width` | 64px (`semantic.size.control.min-width`) | Floor only — stops the field collapsing to an unreadable sliver in a tight flex/grid parent (~7ch, common CSS baseline). Never a target width. |
| `max-width` | 480px (`semantic.size.control.max-width`) | Ceiling only — a single-line field stretched wider than this reads as a mistake, not a design choice (Baymard/NN.g: field width is a content-length affordance). |

```
✅ Let width come from the container (percentage, FILL, grid column) — the min/max just clamp it
✅ Use an intentional, narrower explicit width for short-answer fields (postal code, OTP, quantity)
❌ Rely on max-width as a target width for every field regardless of expected content
❌ Derive a custom min-width from a viewport calculation — 64px is a squeeze-floor, not "mobile full width"
```

> A future `agtc-textarea` has a **reserved** (not yet consumed) ceiling —
> `semantic.size.control.max-width-multiline` (640px, ≈70 characters at `typography.body`) — sized
> from WCAG 1.4.8's 80-character hard limit and the 45–75-character readability sweet spot
> (Baymard, UXPin). See ADR-094 for the full research trail before building that component.

---

## Forms (ADR-111)

- Submits `name=value` with the surrounding `<form>`; Enter submits the form.
- `required` and the native type checks (`email`, `number`...) block submission.
  They never turn the field red: `invalid` and `error-message` stay yours to set.
- While the field is `invalid` and the browser also refuses it, the browser announces your
  `error-message` instead of its own wording. It never blocks a value the browser accepts.
- A form reset restores the initial value. A disabled field or `<fieldset>` submits nothing.

---

## Accessibility — non-negotiable

| Rule | Value |
|-------|--------|
| Label required | WCAG 1.3.1 — never placeholder alone |
| Visually-hidden label | `hide-label` keeps a real `<label>` in the DOM (`.visually-hidden`, never `display:none`) — requires `icon` (W3C ARIA14 condition) |
| Text contrast | 4.5:1 minimum (WCAG AA) |
| Visible focus | `outline` on the `.control` wrapper |
| Invalid state | `aria-invalid="true"`; the message sits inside a `role="alert"` region, not on it, so VoiceOver reads it with the field |
| Required field | `aria-required="true"` + visual `*` marker |
| Password toggle | Dynamic `aria-label` (show/hide) |
| Linked descriptions | `aria-describedby` on helper-text and error-message |

---

## Behaviors and states

| State | Behavior |
|------|-------------|
| Default | Default border, surface background |
| Focus | Teal border + outline (border-focus) |
| Invalid | Red border, error message with role=alert |
| Disabled | Subtle background, pointer-events none |
| Readonly | Transparent background, not editable |
| Password | Built-in show/hide button, dynamic aria-label |

---

## Anti-patterns

| Avoid | Reason |
|----------|--------|
| Input without a `label` | Inaccessible (WCAG 1.3.1) |
| Placeholder as the only label | Disappears on input, fails WCAG |
| `invalid` value without an `error-message` | Error flagged without explanation |
| Inline style on the field | Bypasses component tokens |
| Unsupported type | Undefined behavior |
| `hide-label` without `icon` | Purpose no longer visually unambiguous (fails ARIA14's condition) |
| `hide-label` with `display:none` instead of `.visually-hidden` | Removes the accessible name entirely, not just the visual text |

---

## Focus from code (ADR-116)

- `focus()` moves the focus to the text field, never to the "show password" button. Use it
  to send the user to the first field in error. A disabled field does not take the focus.
- It works right after the component is added to the page or changed, and accepts
  `{ preventScroll: true }`.

---

## UX Patterns Reference

> Patterns approved by the Design System Lead via the `ux-pattern-review` workflow
> (see `governance/rules/ux-patterns-sources.md` and ADR-036). Decision: **all approved**.

| Pattern | Source | Applied | Justification |
|---------|--------|----------|---------------|
| Visible label always present (never placeholder alone) | [NN/g](https://www.nngroup.com/articles/design-pattern-guidelines/) | ✅ | WCAG 1.3.1 — `label` required |
| **Validation on blur (`onBlur`)** by default | [NN/g — Forms](https://www.nngroup.com/articles/design-pattern-guidelines/) · [IxDF](https://ixdf.org/literature/topics/ui-design-patterns) | ✅ | Don't flag an error during the initial keystrokes |
| **Re-validation on keystroke once a field is in error** | [NN/g — How to Report Errors in Forms](https://www.nngroup.com/articles/design-pattern-guidelines/) | ✅ | Reward the correction immediately |
| Inline error under the field + `role="alert"` | [NN/g — Error-Message Guidelines](https://www.nngroup.com/articles/design-pattern-guidelines/) | ✅ | Localized error, announced to AT |
| Constructive error message (states what to fix) | [NN/g — Error-Message Guidelines](https://www.nngroup.com/articles/design-pattern-guidelines/) | ✅ | `error-message` writing rule |
| Persistent help text, distinct from the error, `aria-describedby` | [NN/g](https://www.nngroup.com/articles/design-pattern-guidelines/) | ✅ | `helper-text` linked via `aria-describedby` |
| Required marker `*` + `aria-required` | [NN/g — Forms](https://www.nngroup.com/articles/design-pattern-guidelines/) | ✅ | Required field flagged visually and to AT |
| Forgiving format (tolerate spaces/formats: `tel`, `number`) | [IxDF — forgiving formats](https://ixdf.org/literature/topics/ui-design-patterns) | ✅ | Reduces input errors |
| Avoid hostile patterns (no aggressive blocking, no clearing an errored field) | [NN/g — Hostile Patterns in Error Messages](https://www.nngroup.com/articles/design-pattern-guidelines/) | ✅ | Anti-dark-pattern |
| **Exception** — visually-hidden label for icon-clarified search fields (`hide-label`, requires `icon`) | [W3C WAI — Labelling Controls](https://www.w3.org/WAI/tutorials/forms/labels/) · [W3C ARIA14](https://www.w3.org/TR/WCAG20-TECHS/ARIA14.html) · [NN/g — The Magnifying-Glass Icon](https://www.nngroup.com/articles/magnifying-glass-icon/) | ✅ (2026-09-05) | Real `<label>` kept in the DOM (`.visually-hidden`), never `display:none` or placeholder-only — WCAG 1.3.1 still satisfied. Applies only when icon + placeholder make the field's purpose unambiguous (ARIA14's stated condition). NN/g still requires an open visible text-entry field (icon-only search discouraged outside small screens) — this exception hides only the floating label text, never the field itself. |

**Validation contract (synthesis of patterns 2 + 3):** validate on `onBlur`, then re-validate on
every keystroke while the field is in an error state. Never validate on the first keystroke.

---

## Design System Benchmark

| Concern | Source consulted (link) | Convention observed | Adopted ✅ / Diverged ❌ | Justification |
|---------|-------------------------|---------------------|-------------------------|---------------|
| Focus from code | [Web Awesome](https://github.com/shoelace-style/webawesome/blob/HEAD/packages/webawesome/src/components/input/input.ts) | `focus(options)` method | ✅ | Same name and options as the native method |
| Focus from code | [Carbon](https://github.com/carbon-design-system/carbon/blob/HEAD/packages/web-components/src/components/text-input/text-input.ts) | `delegatesFocus` | ❌ | The helper text and the error message could no longer be selected (ADR-116) |

---

## Implementation

### Web Component (Lit)
```html
<!-- Basic text field -->
<agtc-input label="Full name" name="fullname"></agtc-input>

<!-- With contextual help -->
<agtc-input
  label="Email address"
  type="email"
  name="email"
  helper-text="Used for notifications only"
></agtc-input>

<!-- Error state -->
<agtc-input
  label="Username"
  invalid
  error-message="This username doesn't exist"
></agtc-input>

<!-- Password with built-in toggle -->
<agtc-input
  label="Password"
  type="password"
  name="password"
  required
></agtc-input>

<!-- With prefix icon -->
<agtc-input
  label="Search"
  type="search"
  icon="search"
  placeholder="Search for a component…"
></agtc-input>

<!-- Search with a visually-hidden label (exception — icon required) -->
<agtc-input
  label="Search"
  hide-label
  type="search"
  icon="search"
  placeholder="Search for a component…"
></agtc-input>

<!-- Disabled -->
<agtc-input label="Postal code" disabled value="75001"></agtc-input>
```

---

## Governance

| Action | Approval required |
|--------|-------------------|
| Adding a new type | Principal Designer + Tech Lead |
| Modifying a component token | Principal Designer |
| Changing validation behavior | Design system team |
| Accessibility bug fix | Design system team review |
