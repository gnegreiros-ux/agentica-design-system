# @agentica-ds/components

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
