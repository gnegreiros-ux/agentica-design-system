# Instruction: screen-reader-verification

> How to check a component with a real screen reader, and what the first run of this
> method found.
> **Type:** instruction
> **Logical path:** governance/instructions/screen-reader-verification.md
> **Read before:** changing the markup or ARIA of a component
> **Relations:** .claude/skills/pipelines/wcag.md, governance/instructions/verification-standards.md, components/agtc-input.js, decisions/ADR-111-form-associated-components.md

---

## Why automated tests are not enough

axe, contract audits and Chromium's accessibility tree describe what a browser *exposes*.
They do not tell what a screen reader *says*. In December 2026 all of them passed while
Safari with VoiceOver never read the error message of `agtc-input`.

An agent cannot hear a screen reader. It prepares the pages; a human listens and reports.
Never report a screen reader result that nobody heard.

## Set up VoiceOver (macOS)

| Step | Why |
|---|---|
| `Cmd+F5` turns VoiceOver on and off | |
| VoiceOver Utility (`Ctrl+Option+F8`) → Speech: primary voice in the page language | Otherwise its hints are read with a foreign accent |
| Same panel: turn **Detect language** off for the session, turn it back on afterwards | With it on, French hints were read by an English voice |
| `Ctrl` stops speech; `Tab` skips disabled fields, `Ctrl+Option+Right` reads them | A disabled field skipped by `Tab` is not a defect |

The test page declares the tester's language (`<html lang="fr-CA">`, content in French).

## Method

1. **Serve a form with the components.** A page in `site/dist/` is served by any static
   server; delete it afterwards, it must not be committed.
2. **Compare with a native control.** Put the same field in plain HTML. If both behave the
   same way, it is the browser or the screen reader, not the component.
3. **When they differ, change one thing per field.** Write one field per hypothesis on a
   single page (light or shadow DOM, a given ARIA attribute, both) and listen to each.
4. **Fix, then listen again** on the real component.
5. **Guard the markup with a test.** It cannot hear, but it stops the fix from being undone.

Ask the tester for a screenshot of the VoiceOver caption panel: it shows the exact words.

## Findings

| Finding | Rule | Guard |
|---|---|---|
| Safari + VoiceOver do not read a field description whose element carries `role="alert"`. Shadow DOM is not the cause | Put `role="alert"` on a wrapper; `aria-describedby` points to an inner element without a role | `tests/functional/components/forms.spec.js` |
| On a blocked submission the browser announces its own validation message, not the one displayed | While a field is `invalid` and the browser refuses it, pass `error-message` to `setValidity` | same file |
| A required, empty checkbox or radio group is exposed as invalid from the start in Chromium | Same as native controls: not a defect | none |

The three-field page that isolated the first finding:

| Field | Markup | Error read |
|---|---|---|
| A | light DOM, `role="alert"` on the message | no |
| B | shadow DOM, no role on the message | yes |
| C | shadow DOM, `role="alert"` on the message | no |

## Scope of the first run

macOS 15.8, Safari 27.2, French (Canada) voice, `agtc-input`, `agtc-checkbox`,
`agtc-toggle`, `agtc-radio-group`, `agtc-button` in one form. The tester reported correct
navigation and, after the fix, the error message being read. Other announcements (mixed
checkbox, switch state, radio arrows, disabled fields) were not confirmed one by one.
NVDA, JAWS and mobile screen readers were not tried.

## Component text

Every built-in string has an English default and an attribute that replaces it (ADR-115).
On a test page in another language, set those attributes; otherwise the English default is
read, which is expected.

The confirmation request of a `critical` button (`role="status"`, guarded by
`tests/functional/components/strings.spec.js`) was confirmed by ear on 2026-12-23 with
VoiceOver and a French page. The other translated strings have not been listened to.
