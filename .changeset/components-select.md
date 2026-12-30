---
'@agentica-ds/components': minor
---

New component `agtc-select`: a single-choice list whose open list is fully styled by Agentica, of the same family as `agtc-input` (same tokens, label, helper and error text, form association). It follows the WAI-ARIA select-only combobox model with the full keyboard table, type-ahead, disabled options, groups, a highlight distinct from the chosen value, and a list that opens below the field or above it when there is no room. The options come from an `options` property. Choosing fires `agtc-change`. A screen-reader check by a person is still due.
