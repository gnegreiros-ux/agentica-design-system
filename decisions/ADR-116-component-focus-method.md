# ADR-116 — `focus()` on a component focuses its inner control

> **Date:** 2026-12-24
> **Status:** 🔶 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** component
> **Logical path:** decisions/ADR-116-component-focus-method.md
> **Read before:** VERSIONING.md, governance/rules/design-systems-benchmark.md
> **Relations:** components/agtc-button.js, components/agtc-link.js, components/agtc-input.js, components/agtc-checkbox.js, components/agtc-toggle.js, components/agtc-radio-group.js, components/agtc-segmented.js, components/agtc-tabs.js, decisions/ADR-110-versioning-and-support-policy.md, decisions/ADR-111-form-associated-components.md

---

## Context

`element.focus()` did nothing on the `agtc-*` components: the control that takes the focus
is inside the shadow DOM. A product could not send the user to the first field in error, or
back to the button that opened a dialog, without reaching into the component. Nothing
signalled the failure, and test tools that focus before pressing a key sent it elsewhere.

## Decision

Eight components have a public `focus(options)` method.

| Component | What takes the focus |
|---|---|
| `agtc-button`, `agtc-link`, `agtc-checkbox`, `agtc-toggle` | The inner control |
| `agtc-input` | The text field, never the "show password" button |
| `agtc-radio-group` | The selected option, else the first enabled one |
| `agtc-segmented`, `agtc-tabs` | The selected item, else the first one |

- `options` is the native `FocusOptions`: `preventScroll` works.
- A disabled component does not take the focus, like a native control.
- Focusing never changes the selection.
- It works right after the component is added to the page, or right after a property changes.
- The components do not use `delegatesFocus`.

## Rationale

- `delegatesFocus` always picks the first focusable element. For tabs and radio groups, the
  [W3C tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) and
  [W3C radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) patterns expect the
  selected one.
- Measured in Chromium, `delegatesFocus` also breaks two things that work today: the helper
  text of a field can no longer be selected, and a click in a tab panel moves the focus to
  the first tab.
- It only adds to the public API: a `minor` release under ADR-110.

**Benchmark** (`governance/rules/design-systems-benchmark.md`, concern: API surface):

| Source | Convention observed | Decision |
|---|---|---|
| [Web Awesome](https://github.com/shoelace-style/webawesome/blob/HEAD/packages/webawesome/src/components/input/input.ts) | `focus(options)` method and `delegatesFocus` | Method adopted ✅, `delegatesFocus` diverged ❌ |
| [NYSDS](https://github.com/its-hcd/nysds/blob/HEAD/packages/nys-button/src/nys-button.ts) | Both on the button | Same |
| [Carbon](https://github.com/carbon-design-system/carbon/blob/HEAD/packages/web-components/src/components/text-input/text-input.ts) | `delegatesFocus` | Diverged ❌ |

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|----------------------|
| `delegatesFocus: true` alone | Wrong target in tabs and segmented, no effect on the radio group, and the two regressions above. |
| `delegatesFocus` and a method | The method fixes the target, not the two regressions. |
| Document how to reach the inner control | Makes products depend on shadow DOM internals, which `VERSIONING.md` does not cover. |

## Consequences

- A new component with a single main control has a `focus()` method.
- `agtc-banner`, `agtc-code-block`, `agtc-top-nav`, `agtc-card`, `agtc-table` and
  `agtc-feature-card` have none: no single control stands for the component.
- `agtc-radio` needs none: the element itself takes the focus.
- The `autofocus` attribute on a component still has no effect.
