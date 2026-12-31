# Component: Select — Full Contract

> Version: 1.0.0
> Owner: design-system-team
> Last updated: 2026-12-29
> Any modification requires Principal Designer approval.
> **Type:** contract
> **Logical path:** guidelines/components/select.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/tokens-system.md
> **Relations:** guidelines/components/input.md, guidelines/components/radio.md, guidelines/components/segmented.md, tokens/component.json, decisions/ADR-094-control-min-max-width.md, decisions/ADR-111-form-associated-components.md, decisions/ADR-115-overridable-component-strings.md, decisions/ADR-116-component-focus-method.md, decisions/ADR-122-agtc-select-implementation.md

---

## Intent

**Why this component exists:**
Let the user choose one value from a list that is too long for radio buttons: a country, a
role, a time zone. It is a fully styled list: the open list is drawn by Agentica, not by the
operating system. It belongs to the field family of `agtc-input` and shares its tokens, its
label, help and error anatomy, and its form association.

**This component is not:**
- A choice between two options (use `<agtc-radio-group>`: Carbon advises radio buttons for two)
- A choice between two and five short options with an immediate effect (use `<agtc-segmented>`)
- A multiple selection (not supported: use checkboxes)
- A list of actions (a menu, not yet available)
- A search field: the list does not filter (typing jumps to a match; see Keyboard)

---

## Properties

| Attribute | Type | Default | Description |
|----------|------|--------|-------------|
| `label` | String | — | **Required** — accessible label (WCAG 1.3.1) |
| `options` | Array | `[]` | The choices (a property, not an HTML attribute). See Data |
| `name` | String | — | Field name for forms |
| `value` | String | `''` | Value of the chosen option |
| `placeholder` | String | — | Text shown while nothing is chosen — never used alone as a label, never carries information |
| `helper-text` | String | — | Contextual help below the field. Gives way to the error text while there is one |
| `error-message` | String | — | Error message (visible when `invalid`) |
| `invalid` | Boolean | `false` | Error state — red border + role=alert |
| `disabled` | Boolean | `false` | Disabled — subtle background, not focusable |
| `readonly` | Boolean | `false` | Read-only — focusable and submitted, never opens |
| `required` | Boolean | `false` | Required — `*` marker + aria-required |
| `required-message` | String | `Choose an option.` | Message of the native form check when nothing is chosen (ADR-115) |

## Events

| Event | Detail | Trigger |
|-----------|--------|---------------|
| `agtc-change` | `{ value, name }` | When the user chooses a different option |

Choosing the option that is already chosen fires nothing.

## Method

| Method | Description |
|--------|-------------|
| `focus(options?)` | Moves the focus to the field (ADR-116) |

---

## Data

```js
select.options = [
  'Apple',                                   // a text: value and label are the same
  { value: 'fr', label: 'France' },          // a value that differs from the label
  { value: 'xx', label: 'Atlantis', disabled: true },
];

// Groups: { label, options }. All or nothing: if one entry is a group, every entry should be.
select.options = [
  { label: 'Fruit',      options: ['Apple', 'Banana'] },
  { label: 'Vegetables', options: ['Carrot'] },
];
```

`<option>` children are not read in this version. Set `options` from script, or from a framework
binding (`[options]="…"` in Angular, `.options=${…}` in Lit).

---

## Keyboard

The component follows the WAI-ARIA Authoring Practices "select-only combobox".

| Key | Closed | Open |
|-----|--------|------|
| `↓` | Opens | Next option (stops at the last) |
| `↑` | Opens on the first option | Previous option (stops at the first) |
| `Enter`, `Space` | Opens | Chooses the highlighted option and closes |
| `Alt+↓` | Opens | — |
| `Alt+↑` | — | Chooses and closes |
| `Home`, `End` | Opens on the first, last | First, last |
| `PageUp`, `PageDown` | — | Ten options up, down |
| `Esc` | — | Closes **without** changing the value |
| `Tab` | Moves on | **Chooses** the highlighted option, then moves on |
| A character | Opens on the first match | Jumps to the next option starting with it |

Typing quickly builds a string (`ap` finds "Apple"); repeating one letter cycles through the
options that start with it; a pause of half a second starts over. Disabled options are skipped.
The arrows never change the value without opening the list: this differs from the native
`<select>`, which changes the value on each arrow.

Leaving the field with the mouse (a click elsewhere) closes the list **without** choosing.
Only `Tab` chooses, as in the APG.

---

## Behavior of the list

| Aspect | Behavior |
|--------|----------|
| Placement | Below the field. Above it when there is no room below. Computed in JavaScript from the field's position, because CSS anchor positioning is not available in Firefox |
| Width | At least the field's width. Wider if an option needs it, up to 480px (the control ceiling) and never past the viewport |
| Height | About six options, the last one cut in half so it is clear the list scrolls (Carbon, GOV.UK). The highlighted option is always scrolled into view, which zoom users need |
| Highlight and chosen value | Two different things. The highlighted option has a background and an inset ring; the chosen value has a checkmark and `aria-selected` |
| Disabled options | Shown, greyed, `aria-disabled`, skipped by the keyboard, not clickable. Never removed |
| Long text | One line per option, cut with an ellipsis. Write short options |
| Touch | The same list, with rows tall enough for a finger. No native list and no bottom sheet in this version |
| Reduced motion | The list opens without any animation |

---

## Tokens used

The select belongs to the field family and reuses the input's component tokens: one change to
the family's look changes both. The list uses existing semantic tokens; no new token.

| Property | Token |
|-----------|-------|
| Field background, border, focus, error | `component.input.default.*` (as `agtc-input`) |
| Text, placeholder, radius, padding | `component.input.default.text`, `.placeholder`, `.radius`, `.padding-x`, `.padding-y` |
| List background | `semantic.color.background.surface-raised` |
| List border | `semantic.color.border.default` |
| List shadow | `semantic.shadow.raised` |
| Highlighted option | `semantic.color.background.subtle` + ring `semantic.color.border.focus` |
| Chosen-value checkmark | `semantic.color.action.primary-text` |
| Disabled option text | `semantic.color.text.disabled` |
| Group label | `semantic.color.text.secondary` |
| Min-width / max-width | `semantic.size.control.min-width` (64px) / `semantic.size.control.max-width` (480px) |

---

## Width contract (ADR-094)

The field is bounded like `agtc-input`: 64px to 480px. For a narrower field, set the width on
the container. The open list is never narrower than the field.

---

## Forms (ADR-111)

- Submits `name=value` with the surrounding `<form>`. A disabled field or `<fieldset>` submits nothing.
- `required` blocks a submission with nothing chosen, with the message `required-message`. It
  never turns the field red: `invalid` and `error-message` stay yours to set.
- A form reset restores the initial value.
- Validate on blur and on submit, as for `agtc-input`: the component does not decide when to
  show the error, you do.

---

## Accessibility — non-negotiable

| Rule | Value |
|-------|--------|
| Model | WAI-ARIA APG select-only combobox: a `role="combobox"` field that keeps the focus, a `role="listbox"` list, `aria-activedescendant` for the highlighted option |
| Label required | WCAG 1.3.1 — the label names the combobox (`aria-labelledby`) and the list. It stays visible while the list is open |
| Text contrast | 4.5:1 minimum (WCAG AA) |
| Visible focus | `outline` on the control wrapper; a ring on the highlighted option (`Highlight` in forced-colors mode) |
| Open state | `aria-expanded`, `aria-controls` |
| Chosen value | `aria-selected="true"` on the chosen option. The APG sets it on the highlighted one; here it marks the value, so the highlight is never mistaken for the choice (an observed difficulty in the GOV.UK research) |
| Disabled options | `aria-disabled="true"` |
| Groups | `role="group"` labelled by its title |
| Invalid state | `aria-invalid="true"`; the message sits inside a `role="alert"` region, not on it |
| Required field | `aria-required="true"` + visual `*` marker |
| Not colour alone | Chosen value: a checkmark. Highlight: a background and a ring. Error: the text, besides the red border |
| Target size | Rows are at least 24 × 24 CSS pixels (WCAG 2.5.8) |
| **Screen reader** | NVDA checked in `screen-reader/`; VoiceOver listening skipped by decision: see `governance/instructions/screen-reader-verification.md` |

---

## Behaviors and states

| State | Behavior |
|------|-------------|
| Default | Default border, surface background, chevron |
| Focus | Teal border + outline (border-focus) |
| Open | Chevron turned, list below or above |
| Invalid | Red border, error message with role=alert, replaces the helper text |
| Disabled | Subtle background, not focusable, never opens |
| Readonly | Transparent background, focusable, never opens, value submitted |

---

## When to use a select

A select hides its choices until it is opened, and long lists are hard to scan (NN/g, GOV.UK).
Use the right control for the number of options:

| Options | Use |
|---------|-----|
| Two | `<agtc-radio-group>` |
| Two to five, short, immediate effect | `<agtc-segmented>` |
| Up to about seven, answered in a form | `<agtc-radio-group>` (everything visible at once) |
| More | `<agtc-select>` |
| Very long, or free text allowed | Not covered yet: a searchable list is out of this version |
| Highly familiar data (a birth date) | A text field: typing is faster than scrolling |

Ordering the options is the team's job. The sources disagree (Carbon advises alphabetical,
Atlassian advises against it because it does not translate): choose a logical order, and
check it in every language you ship.

---

## Anti-patterns

| Avoid | Reason |
|----------|--------|
| Select without a `label` | Inaccessible (WCAG 1.3.1) |
| Placeholder as the only label, or as a place for important information | It disappears once a value is chosen |
| A select for two options | A radio group shows both and takes one click |
| A pre-chosen value on a question | It nudges the answer (GOV.UK). Keep it for settings |
| A fake empty option such as "Select…" inside `options` | It becomes a real value. Use `placeholder` |
| Removing unavailable options | The list changes shape and people cannot tell why. Disable them |
| Mixing groups and loose options | Group titles are ignored by some assistive technology (Atlassian). All or none |
| Groups of one option | Noise |
| Two selects where the second one changes the first one's options | Hard to follow (NN/g) |
| `invalid` without an `error-message` | Error flagged without explanation |
| Inline style on the field | Bypasses component tokens |

---

## UX Patterns Reference

> Patterns approved by the Design System Lead via the `ux-pattern-review` workflow
> on 2026-12-29 (ticket 408). Decision: **all fifteen approved**, with the three recommended
> answers: Tab chooses, the same styled list on touch screens, long text cut with an ellipsis.

| Pattern | Source | Applied | Justification |
|---------|--------|----------|---------------|
| Select-only combobox model: `combobox` + `listbox`, `aria-activedescendant` | [W3C APG — select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) | ✅ | The reference model. Carbon uses a button with `aria-haspopup`; not followed |
| Closed keyboard: arrows open and never change the value | [W3C APG](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) | ✅ | Differs from the native `<select>`, documented above |
| Open keyboard: arrows, Home/End, PageUp/PageDown, Enter, Space, Esc, Alt+↑ | [W3C APG](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) | ✅ | Full table in this guideline |
| Tab chooses the highlighted option | [W3C APG](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) | ✅ | One reference model, easier to verify. Carbon closes without choosing; not followed. A click elsewhere closes without choosing, which narrows the APG (it also chooses on blur), to avoid an accidental change |
| Type-ahead | [W3C APG](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) · [NN/g — Dropdowns](https://www.nngroup.com/articles/drop-down-menus/) | ✅ | The list does not filter (out of this version) |
| Highlight distinct from the chosen value | [GOV.UK — Select](https://design-system.service.gov.uk/components/select/) | ✅ | The research shows people confuse the focused item with the selected one |
| Label above and visible while open | [NN/g — Dropdowns](https://www.nngroup.com/articles/drop-down-menus/) · [Atlassian — Select](https://atlassian.design/components/select/usage) · [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) | ✅ | Same as `agtc-input` |
| Placeholder optional, never informative | [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) · [Atlassian](https://atlassian.design/components/select/usage) · [GOV.UK](https://design-system.service.gov.uk/components/select/) | ✅ | No fake empty option, no default chosen value |
| Helper and error as `agtc-input`; error replaces helper | [GOV.UK — Select](https://design-system.service.gov.uk/components/select/) | ✅ | The layout does not jump |
| Disabled options stay visible | [NN/g](https://www.nngroup.com/articles/drop-down-menus/) · [Material 3 — Menus](https://m3.material.io/components/menus/guidelines) | ✅ | Spatial consistency |
| Groups, all or nothing | [Atlassian — Select](https://atlassian.design/components/select/usage) | ✅ | Group titles are ignored when mixed with loose options |
| Maximum height of about six rows, last row cut in half | [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) · [GOV.UK](https://design-system.service.gov.uk/components/select/) | ✅ | The scroll must be noticeable. The highlighted option stays in view (APG) |
| Single choice only | [GOV.UK](https://design-system.service.gov.uk/components/select/) · [NYSDS](https://designsystem.ny.gov/components/select/) · [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) | ✅ | Use checkboxes for several |
| Radio for two options, segmented for few | [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) · [GOV.UK](https://design-system.service.gov.uk/components/select/) | ✅ | Rule of the "When to use" section |
| Order is the team's choice | [Atlassian](https://atlassian.design/components/select/usage) · [Carbon](https://carbondesignsystem.com/components/dropdown/usage/) | ✅ | The sources contradict each other |
| Options in an array, no slotted `<option>` | Ticket 408 · [NYSDS](https://designsystem.ny.gov/components/select/) takes native options | ✅ | Slotted options need constant DOM observation |

**Not found in the sources read:** Spectrum (a 404) and Polaris (a redirect to an API index)
could not be read. Material's page covers menus in general, not its select field. Carbon's
Specifications tab was not read. NN/g gives no option-count threshold.

---

## Design System Benchmark

| Concern | Source consulted (link) | Convention observed | Adopted ✅ / Diverged ❌ | Justification |
|---------|-------------------------|---------------------|-------------------------|---------------|
| Native or custom list | [GOV.UK](https://design-system.service.gov.uk/components/select/) · [NYSDS](https://designsystem.ny.gov/components/select/) · [Carbon (Select)](https://carbondesignsystem.com/components/dropdown/usage/) | Native `<select>`, for reliability and mobile | ❌ | Decision of the maintainer (2026-12-28): the open list follows Agentica. The cost is a full ARIA widget and a screen-reader check by a person |
| Data | [Atlassian](https://atlassian.design/components/select/usage) · [NYSDS](https://designsystem.ny.gov/components/select/) | `options` array (Atlassian) or native `<option>` children (NYSDS) | ✅ | An `options` array, as `agtc-segmented` and `agtc-tabs` |
| Helper and error naming | [NYSDS](https://designsystem.ny.gov/components/select/) | `description`, `errorMessage` + `showError` | ❌ | `helper-text` and `error-message`, as on `agtc-input` |
| Change event | [NYSDS](https://designsystem.ny.gov/components/select/) | `nys-change` with `detail.value` | ✅ | `agtc-change` with `detail.value`, as the other fields |
| Focus from code | [Web Awesome](https://github.com/shoelace-style/webawesome/blob/HEAD/packages/webawesome/src/components/input/input.ts) | `focus(options)` method | ✅ | Same as `agtc-input` (ADR-116) |
| Positioning | [Material 3 — Menus](https://m3.material.io/components/menus/guidelines) | Opens down, flips near an edge | ✅ | Script-based, because CSS anchor positioning is missing in Firefox |

---

## Implementation

### Web Component (Lit)
```html
<!-- The options come from script -->
<agtc-select id="country" label="Country" name="country"
  placeholder="Choose a country" helper-text="Where you live" required></agtc-select>

<script>
  document.querySelector('#country').options = [
    { value: 'fr', label: 'France' },
    { value: 'ca', label: 'Canada' },
    { value: 'br', label: 'Brazil' },
  ];
  document.querySelector('#country').addEventListener('agtc-change', (e) => console.log(e.detail.value));
</script>

<!-- Groups, and a disabled option -->
<!-- select.options = [{ label: 'Americas', options: ['Canada', { value: 'x', label: 'Atlantis', disabled: true }] }] -->

<!-- Error state -->
<agtc-select label="Plan" invalid error-message="Choose a plan to continue"></agtc-select>

<!-- The message of the native form check, in your own words (ADR-115) -->
<agtc-select label="Pays" required required-message="Choisissez un pays."></agtc-select>
```

---

## Governance

| Action | Approval required |
|--------|-------------------|
| Adding a property or a state | Principal Designer + Tech Lead |
| Modifying a component token | Principal Designer |
| Changing the keyboard model or the ARIA structure | Design system team, and a new screen-reader check |
| Accessibility bug fix | Design system team review |
