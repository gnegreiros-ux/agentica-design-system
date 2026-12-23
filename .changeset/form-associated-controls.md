---
'@agentica-ds/components': minor
---

Form controls now take part in native `<form>` elements (ADR-111): `agtc-input`,
`agtc-checkbox`, `agtc-toggle` and `agtc-radio-group` submit, reset, validate and follow a
disabled `<fieldset>`. `agtc-button` with `type="submit"` or `type="reset"` now acts on the
form. `agtc-radio-group` gains `required`. When the browser refuses an `agtc-input` marked
`invalid`, it announces the field's `error-message`.

Check before upgrading: remove hidden inputs that mirrored these values, or they are sent
twice. A click handler that already calls `requestSubmit()` does not submit twice, but a
call made after an `await`, or to `form.submit()`, still does.

`agtc-input`: Safari with VoiceOver now reads the error message when the field has focus.
