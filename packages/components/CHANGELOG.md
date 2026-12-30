# @agentica-ds/components

## 1.7.0

### Minor Changes

- 0fd0530: New component `agtc-select`: a single-choice list whose open list is fully styled by Agentica, of the same family as `agtc-input` (same tokens, label, helper and error text, form association). It follows the WAI-ARIA select-only combobox model with the full keyboard table, type-ahead, disabled options, groups, a highlight distinct from the chosen value, and a list that opens below the field or above it when there is no room. The options come from an `options` property. Choosing fires `agtc-change`. A screen-reader check by a person is still due.

## 1.6.0

### Minor Changes

- 4467c54: New component `agtc-textarea`: a multi-line text field of the same family as `agtc-input`, form-associated, with `rows`, an opt-in vertical `resizable` handle and a `maxlength` limit that shows a counter and never blocks typing (past the limit the field is invalid and the form refuses to submit). The counter sentences are overridable with `remaining-label` and `over-label`. The agent skill and its references describe it.

## 1.5.1

### Patch Changes

- cb7e0e7: Agent skill: add layout and spacing guidance (the spacing and container tokens to use between components), the font installation and the `font-family` to set on the body, the declaration needed for the stylesheet imports under strict TypeScript, and a note that array-valued properties are set as JavaScript properties.

## 1.5.0

### Minor Changes

- 5013bf0: Ship an agent skill: `SKILL.md` and a `references/` folder (one file per element, with its attributes, events, slots and CSS parts). The catalogue and the references are generated from `custom-elements.json`; the rules, installation, forms and dark-mode guidance are written by hand.

### Patch Changes

- d03da26: Remove internal state from the `attributes` list of `custom-elements.json`. Fields such as `_hasHeader` or `_showPassword` were already hidden from the members but still listed as attributes, so editors and tools saw attributes that do not exist.

## 1.4.2

### Patch Changes

- cb1b684: List `agtc-image` in the package README.

  The descriptions of `agtc-input`, `agtc-checkbox`, `agtc-toggle` and `agtc-radio-group` now
  say that they take part in a native `<form>`. They still said the opposite. No behavior
  change.

## 1.4.1

### Patch Changes

- 9e2a24e: `agtc-button`: the icon next to a text (`icon`, `icon-suffix`) is now decorative. Screen readers said its internal name first,
  such as "trash-2 Delete" (WCAG 4.1.2, 2.5.3). An `icon-only` button is still named by `label`.
- 9e2a24e: `agtc-segmented`: the chosen segment is announced to screen readers. VoiceOver read `aria-current` on arrival, and said nothing
  when the choice changed (WCAG 4.1.3). A value set by the page is not announced.
- b86aaab: `agtc-tabs`: the Tab key now always reaches a tab. When no tab was active (every tab is a link, or `selected` matches no tab),
  it skipped them all (WCAG 2.1.1). The first tab now takes the focus.

## 1.4.0

### Minor Changes

- a1e07b4: `focus()` now works on eight components (ADR-116). It did nothing before.

  | Component                                                                | What takes the focus                            |
  | ------------------------------------------------------------------------ | ----------------------------------------------- |
  | `agtc-button`, `agtc-link`, `agtc-input`, `agtc-checkbox`, `agtc-toggle` | The inner control                               |
  | `agtc-radio-group`                                                       | The selected option, else the first enabled one |
  | `agtc-segmented`, `agtc-tabs`                                            | The selected item, else the first one           |

  A disabled component does not take the focus, and focusing never changes a selection.

### Patch Changes

- bb95e55: `agtc-button`, `agtc-input`, `agtc-checkbox` and `agtc-toggle` work again once `disabled` is set back to `false` from code.
  Since 1.2.0, the inner control stayed blocked. Removing the attribute, or enabling the surrounding `<fieldset>`, was not affected.

  A disabled `required` checkbox no longer raises a `setValidity` error.

## 1.3.0

### Minor Changes

- 3f6d92d: Every built-in string can now be translated (ADR-115). Defaults are unchanged.

  | Component          | New attributes                               |
  | ------------------ | -------------------------------------------- |
  | `agtc-input`       | `show-password-label`, `hide-password-label` |
  | `agtc-radio-group` | `required-message`                           |
  | `agtc-banner`      | `close-label`, `severity-label`              |
  | `agtc-button`      | `confirm-label`                              |
  | `agtc-link`        | `new-tab-label`                              |
  | `agtc-image`       | `unavailable-label`                          |

### Patch Changes

- f95fe05: `agtc-button`: the confirmation request of a `critical` button is now announced to screen
  readers, and is part of the accessible name of a button that has `label`.

## 1.2.1

### Patch Changes

- 8ae09d6: Every color now comes from Radix Colors, unmodified, in light and dark (ADR-114). No semantic or component token is renamed
  or removed; many values change:

  - **Accent:** Radix Crimson (`brand.accent*`). **Secondary:** Radix Bronze (`brand.secondary*`).
  - **Warning:** Radix Amber instead of Orange. For text, use `feedback.warning-text`, not `feedback.warning`.
  - **Grays:** Radix Slate, in both themes. Dark surfaces are neutral, no longer tinted blue.
  - **Info in dark mode:** blue, as in light mode, instead of the brand teal.
  - **Danger and warning borders** now have their own dark value.
  - **`text.disabled`** is lighter in light mode (3.78:1 on white). Use it only on disabled controls.

  Primitives are not public API, but if you use them anyway: the `accent` and `secondary` scales and `neutral` 50, 500, 900 and
  950 are gone, and `white.1` to `white.12` now go from the most transparent to the most opaque, like Radix `whiteA`.

  `semantic.dark.json` now cites the Radix dark scales by name. They ship in the package as `tokens/primitives.dark.json`.

  Check your visual tests.

- b1975ed: `agtc-button`: a double-click on a `critical` button no longer confirms the action. A double-click, a burst of taps or a
  held Enter key now counts as one activation: it asks for confirmation, and only a second activation after a 500 ms pause
  confirms. Automated tests that click twice in a row must wait between the two clicks.
- 8ae09d6: Teal now uses the exact Radix Colors values, in light and dark (ADR-113). `action.primary` and `border.focus` move from
  `#007a68` to `#008573` in light mode, and from `#34d3bb` to `#0bd8b6` in dark mode.

  New token: `semantic.color.action.primary-text`, for links, secondary buttons and active tabs. **If you use
  `action.primary` as a text color, switch to it**: in light mode, `action.primary` is 4.44:1 on the page background.

  `agtc-link`: the underline gets thicker on hover. `agtc-feature-card`: no more hard-coded fallback colors.

## 1.2.0

### Minor Changes

- 24bbded: Form controls now take part in native `<form>` elements (ADR-111): `agtc-input`,
  `agtc-checkbox`, `agtc-toggle` and `agtc-radio-group` submit, reset, validate and follow a
  disabled `<fieldset>`. `agtc-button` with `type="submit"` or `type="reset"` now acts on the
  form. `agtc-radio-group` gains `required`. When the browser refuses an `agtc-input` marked
  `invalid`, it announces the field's `error-message`.

  Check before upgrading: remove hidden inputs that mirrored these values, or they are sent
  twice. A click handler that already calls `requestSubmit()` does not submit twice, but a
  call made after an `await`, or to `form.submit()`, still does.

  `agtc-input`: Safari with VoiceOver now reads the error message when the field has focus.

## 1.1.2

### Patch Changes

- af07493: Link the versioning and support policy from the package READMEs.

## 1.1.1

### Patch Changes

- d32ed84: Document that Atkinson Hyperlegible fonts are not shipped and how to load them.

## 1.1.0

### Minor Changes

- 4d49bbc: Ship a Custom Elements Manifest and TypeScript declarations (#314).

  - New `custom-elements.json` (exported as `@agentica-ds/components/custom-elements.json`, referenced by the
    `customElements` field): every element with its attributes, properties, events (with the `detail` type),
    slots and CSS parts.
  - New `.d.ts` files: each `agtc-*` element is typed in `HTMLElementTagNameMap`, with typed `addEventListener`
    overloads per element. `package.json` gains a `types` entry and `types` conditions in `exports`.
  - JSDoc added to the 18 components (descriptions only, no behaviour change).
  - README: the barrel and per-component imports are extension-less (`@agentica-ds/components/agtc-button`);
    the documented `agtc-button.js` form did not resolve through the package `exports`.

## 1.0.1

### Patch Changes

- 6f946ce: `agtc-top-nav`: directory-style hrefs (`'../tokens/'`, `'/tokens/'` — the form the component
  guideline documents) are now marked active (`aria-current="page"` + indicator) on their section's
  pages. Previously the last segment was read as a file name, so no link was ever active with that
  form. Hrefs ending in `section/index.html` behave as before; a non-section `dir/index.html` href is
  now active only on that directory instead of on any `index.html` page.
- b4e9e0e: `agtc-top-nav`: the mobile menu panel's shadow now uses the `semantic.shadow.raised`
  token (`--agtc-semantic-shadow-raised`). It consumed `--agtc-shadow-md`, a variable
  defined only by the documentation site's CSS — so in any app using the package, the
  mobile menu had no shadow at all. It now renders the same shadow as other raised
  menus, wherever the component is used.
- 086088a: `agtc-top-nav`: the mobile menu panel background uses the new
  `background.surface-raised` token, so in dark mode the panel reads as raised above the
  page instead of blending into it. No change in light mode.

## 1.0.0

### Major Changes

- Switch this package's license from MIT to Apache License 2.0, in line with the main
  repository (ADR-095). `package.json`'s `license` field, `LICENSE`, `README.md`, and
  `NOTICE` all updated to reflect the change. Already-published MIT versions are
  unaffected — only this and later versions are Apache-2.0.

### Patch Changes

- 9ef26b6: Add a `NOTICE` file to each package attributing the third-party components it
  incorporates or depends on (Radix UI Colors + Atkinson Hyperlegible for
  `tokens`; Lit + Lucide for `components`), and include it in the published
  tarball via `files`. Informational only — does not change either package's
  own license.

## 0.1.3

### Patch Changes

- Add keywords to package.json for npm search discoverability.

## 0.1.2

### Patch Changes

- Add repository, homepage, and bugs metadata to package.json.

## 0.1.1

### Patch Changes

- Add README.md to each package (install and usage docs).
