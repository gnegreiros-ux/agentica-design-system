---
"@agentica-ds/components": patch
---

`agtc-button`, `agtc-input`, `agtc-checkbox` and `agtc-toggle` work again once `disabled` is set back to `false` from code.
Since 1.2.0, the inner control stayed blocked. Removing the attribute, or enabling the surrounding `<fieldset>`, was not affected.

A disabled `required` checkbox no longer raises a `setValidity` error.
