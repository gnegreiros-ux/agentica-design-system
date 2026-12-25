---
"@agentica-ds/components": minor
---

`focus()` now works on eight components (ADR-116). It did nothing before.

| Component                                                                | What takes the focus                            |
| ------------------------------------------------------------------------ | ----------------------------------------------- |
| `agtc-button`, `agtc-link`, `agtc-input`, `agtc-checkbox`, `agtc-toggle` | The inner control                               |
| `agtc-radio-group`                                                       | The selected option, else the first enabled one |
| `agtc-segmented`, `agtc-tabs`                                            | The selected item, else the first one           |

A disabled component does not take the focus, and focusing never changes a selection.
