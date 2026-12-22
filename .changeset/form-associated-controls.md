---
'@agentica-ds/components': minor
---

Form controls now take part in native `<form>` elements (ADR-111): `agtc-input`,
`agtc-checkbox`, `agtc-toggle` and `agtc-radio-group` submit, reset, validate and follow a
disabled `<fieldset>`. `agtc-button` with `type="submit"` or `type="reset"` now acts on the
form. `agtc-radio-group` gains `required`.

Check before upgrading: remove hidden inputs that mirrored these values, and any manual
`requestSubmit()` on a submit button, or the form is sent twice.
