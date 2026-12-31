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
| Safari on iOS cuts a text at each `<wbr>`: a token name becomes one stop per word. Read from its accessibility tree on a simulated iPhone, not heard | `data-whole` on the element that holds the name; `site.js` adds `role="text"` in Safari only, the role not being valid ARIA | `tests/functional/screen-reader.spec.js` |
| Safari + VoiceOver on macOS read `aria-current` when the cursor reaches a segment, and say nothing when it moves to another one (heard on 2026-12-26) | A `role="status"` region says the chosen label, once (heard on 2026-12-26) | `tests/functional/components/segmented.spec.js` |
| Safari + VoiceOver on macOS read `aria-pressed` when the cursor reaches a button, and say nothing when it changes (heard on 2026-12-26) | The region `#site-status` says the change, once (heard on 2026-12-26) | `tests/functional/screen-reader.spec.js` |
| Safari + VoiceOver on macOS say that `aria-expanded` changed: "condensed", then "expanded" (heard on 2026-12-26) | No region for a button that opens something | — |
| A focused button that takes a new name is read again, before the status region. The name of the other language, then "Page in English", sounded reversed (heard on 2026-12-26) | The name says where the button leads: "Read in English" (heard on 2026-12-26) | `tests/functional/screen-reader.spec.js` |
| An `agtc-icon` with neither `label` nor `decorative` is named after its file, such as "trash-2" | `decorative` when a text stands next to it | `tests/functional/components/strings.spec.js` |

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

## Scope of the second run

2026-12-26, macOS 15.8, Safari 27.2, VoiceOver in French, on the pages of the new site: `agtc-segmented`, the theme and
language buttons, the documentation search, a button that opens a detail, `agtc-button` with an icon. Each fix was heard
again. Two traps cost a round each:

- Safari kept the previous version of the test page. Serve it with `Cache-Control: no-store`, on a port not used before.
- A test page written in one language made a correct announcement sound wrong. Write it in every language it can switch to.

The color, gray and decision buttons use the same region as the theme button, but were not heard themselves. The iPhone,
NVDA and JAWS were not tried.

## Component text

Every built-in string has an English default and an attribute that replaces it (ADR-115).
On a test page in another language, set those attributes; otherwise the English default is
read, which is expected.

The confirmation request of a `critical` button (`role="status"`, guarded by
`tests/functional/components/strings.spec.js`) was confirmed by ear on 2026-12-23 with
VoiceOver and a French page. The other translated strings have not been listened to.

## Still to hear: `agtc-textarea` (ticket 407)

Not verified by a person yet. Automated tests cover the structure (the label, the description
that carries the count, the live region that updates once typing pauses, `aria-invalid` over the
limit), but not what VoiceOver says. To do before the release: with VoiceOver in Safari, focus the
field and check that the count is read with the description; type past `maxlength`, stop, and
check that the count is announced once, not on each key; submit over the limit and check that the
refusal message is read.

## `agtc-select` (ticket 408): VoiceOver skipped, NVDA covered

The open list is a custom ARIA widget (the select-only combobox), the component most at risk.
Automated tests cover the structure (roles, `aria-expanded`, `aria-activedescendant`,
`aria-selected`, the keyboard table).

- **VoiceOver:** the human listening was **skipped by the maintainer's decision**. It was not done
  and nothing here says it was. If it is done later, start with `aria-selected`: it marks the chosen
  value here, not the highlighted option as in the APG example. If VoiceOver reads the highlighted
  option as "not selected" in a confusing way, that choice is to be revisited.
- **NVDA:** covered by the real checks in `screen-reader/` (`nvda.spec.js`, run by hand with the
  `screen-reader.yml` workflow). The select is read correctly. One point stays open: when the list
  opens, NVDA says only "Fruit, list" and does not read the highlighted option.
