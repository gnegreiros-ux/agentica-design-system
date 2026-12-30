# ADR-122 — `agtc-select`: a fully styled single-choice list on the select-only combobox model

> **Date:** 2026-12-29
> **Status:** 🟡 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** component
> **Logical path:** decisions/ADR-122-agtc-select-implementation.md
> **Read before:** AGENTS.md, DESIGN.md, guidelines/components/select.md
> **Relations:** components/agtc-select.js, guidelines/components/select.md, guidelines/components/input.md, decisions/ADR-033-agtc-input-implementation.md, decisions/ADR-036-ux-pattern-review-pre-composant.md, decisions/ADR-094-control-min-max-width.md, decisions/ADR-111-form-associated-components.md, decisions/ADR-115-overridable-component-strings.md, decisions/ADR-116-component-focus-method.md, decisions/ADR-121-agtc-textarea-implementation.md

---

## Context

A product team could not build a form with a long list of choices: there was no select. The
gap showed in the runs of the agent skill (ticket 321) and is ticket 408, part of 404. The
maintainer decided on 2026-12-28 that the open list must not follow the operating system: it
must be fully styled by Agentica.

Most of the design systems read for the review keep a native `<select>` (GOV.UK, NYSDS, and
Carbon's Select), for reliability and for mobile. Choosing a custom list is a deliberate cost:
a full ARIA widget to build and to verify.

## Decision

Add `agtc-select`, the single-choice sibling of `agtc-input`, form-associated (ADR-111), with
a public `focus()` (ADR-116) and an overridable string (ADR-115).

| Part | Decision |
|---|---|
| Model | WAI-ARIA APG select-only combobox: a `role="combobox"` field that keeps the focus, a `role="listbox"` list, `aria-activedescendant` |
| Highlight and value | Distinct. The highlight has a background and a ring; the chosen value has a checkmark and `aria-selected` (the APG puts `aria-selected` on the highlighted option) |
| Keyboard | The APG table. The arrows never change the value without opening. `Tab` chooses the highlighted option; a click elsewhere closes without choosing |
| Data | `options` array: texts, `{ value, label?, disabled? }`, or groups `{ label, options }`. No slotted `<option>` in this version |
| Placement | JavaScript, from the field's position: below, above when there is no room. About six rows high, the last cut in half. The Popover API provides the top layer |
| Touch | The same styled list, no native list, no bottom sheet |
| Text too long | One line per option, ellipsis. The list widens up to the control ceiling |
| Field | `label`, `helper-text`, `error-message`, `invalid`, `required`, `disabled`, `readonly`, `placeholder`, as `agtc-input` |
| Event | `agtc-change` with `{ value, name }`, only when the value changes |
| String | `required-message`, default `Choose an option.` |
| Tokens | The input's component tokens; existing semantic tokens for the list. No new token |

## Rationale

The patterns come from the UX pattern review of 2026-12-29, with the design-systems
benchmark. All fifteen proposed rows were approved, with the three recommended answers.

- **Model, keyboard, type-ahead:** [W3C APG select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/).
  Carbon's button with `aria-haspopup` was not followed.
- **Highlight distinct from the value:** [GOV.UK](https://design-system.service.gov.uk/components/select/) reports people confusing the focused item with the selected one.
- **Disabled options stay, label stays visible, long lists avoided:** [NN/g](https://www.nngroup.com/articles/drop-down-menus/), [Material 3](https://m3.material.io/components/menus/guidelines).
- **Groups all or nothing, labels over placeholders:** [Atlassian](https://atlassian.design/components/select/usage).
- **Height, placeholder, radio for two options:** [Carbon](https://carbondesignsystem.com/components/dropdown/usage/).
- **Placement in script:** the Popover API is available in the three engines, but CSS anchor
  positioning is not available in Firefox, so the list is placed by measuring the field.

Divergences from the benchmark, each justified in the guideline: a custom list instead of a
native select (the maintainer's decision), `helper-text` / `error-message` instead of
`description` / `errorMessage` + `showError`, `aria-selected` on the chosen value rather than
the highlighted one, and a click elsewhere closing without choosing (the APG also chooses on blur).

## Consequences

- The skill and its references describe the component without a manual edit: they are generated.
- **A screen-reader check by a person is due before release** (VoiceOver at least): the
  structure is tested, what is read aloud is not. The `aria-selected` choice above is the first
  thing to hear.
- Firefox and WebKit run the specification in CI only; the local run covers Chromium.
- Not read in the benchmark: Spectrum (a 404), Polaris (a redirect to an API index), Material's
  select field, Carbon's Specifications tab. No option-count threshold exists in the sources.
- A searchable list, multiple selection and slotted `<option>` are out of this version.
- The Figma component and an Angular `ngModel` accessor are follow-ups: no Figma file was touched.
