---
name: agentica
description: Build user interfaces with Agentica, the design system published as @agentica-ds/components and @agentica-ds/tokens. Use it to pick an Agentica component, set its attributes, listen to its events, wire a form, switch to dark mode, or check that nothing in the interface is invented.
---

# Agentica: consuming the design system

Agentica is a set of web components (`agtc-*` custom elements, built on Lit) and design
tokens (CSS custom properties). A product team consumes it as it is; it does not restyle it.
This file and the `references/` folder next to it are generated from the package itself, so
they describe the version that is installed.

## Rules

1. **Use only what exists.** The elements listed below are the whole set of this version.
   Never invent a tag, a variant, an attribute or a token name. If the manifest or a
   reference file does not list it, it does not exist.
2. **No style of your own on top of a component.** No hex color, no pixel value for spacing,
   no hard-coded font. In your own CSS, use `var(--agtc-semantic-*)` or
   `var(--agtc-component-*)` tokens. Never use `--agtc-primitive-*` directly.
3. **A missing need is a gap, not a workaround.** If no component covers what the interface
   needs (see "Not available"), stop and tell the human. Do not build a look-alike by hand
   and do not restyle another component to fake it.
4. **Follow the accessibility notes of each reference.** The target is WCAG 2.2 AA. For
   example, an icon-only button needs a `label`, an image needs `width`, `height` and `alt`,
   and an input always has a visible label.

## Install and set up

```bash
npm install @agentica-ds/tokens @agentica-ds/components lit
```

In your entry file (bundler), load the tokens first, then the components:

```js
import '@agentica-ds/tokens/css';
import '@agentica-ds/tokens/css/dark';
import '@agentica-ds/components'; // registers every agtc-* element
```

To load a single element, import it by name without an extension, for example
`import '@agentica-ds/components/agtc-button';`.

Fonts are installed separately from `@fontsource`: follow the get-started page of the
documentation site (Atkinson Hyperlegible for product screens, Special Gothic for marketing).

TypeScript types ship with the package (`index.d.ts`, one `.d.ts` per element, and
`custom-elements.json` for editors).

## Choose a component

{{CATALOGUE}}

Close calls:

- **`agtc-button` or `agtc-link`.** A button does something (submit, open, confirm); a link
  goes somewhere (`href`).
- **`agtc-badge` or `agtc-banner`.** A badge is a short status label and is not interactive.
  A banner is a message with a severity, and it can be dismissed.
- **`agtc-tabs` or `agtc-top-nav` or `agtc-segmented`.** Tabs switch panels inside a page.
  The top navigation moves between pages and never controls a panel. A segmented control
  picks one of two to five short options with an immediate effect; it is not a form field.
- **`agtc-radio-group`, `agtc-checkbox` or `agtc-toggle`.** Radios pick one option out of
  several inside a form; a checkbox is a yes/no answer submitted with the form; a toggle is
  a switch.
- **`agtc-card` or `agtc-feature-card`.** A card groups arbitrary content; a feature card
  pairs an icon with a short title and description.

## Not available in this version

There is no element for: select or dropdown, multi-line text area, date picker, modal or
dialog, tooltip, menu, pagination, accordion, progress or spinner, avatar, breadcrumb.
Treat each as a gap (rule 3).

## Forms

`agtc-input`, `agtc-checkbox`, `agtc-toggle`, `agtc-radio-group` and `agtc-button` are
form-associated: put them in a plain `<form>` and the browser does the rest.

- The form submits `name=value`. A checkbox or toggle submits only when checked or on;
  a radio group only when an option is selected. A disabled control submits nothing.
- `type="submit"` and `type="reset"` on `agtc-button` act on the surrounding form.
  `preventDefault()` on `agtc-click` or `click` cancels it.
- `required` and the native type checks block submission (`checkValidity()`,
  `reportValidity()`). Validation never turns a field red by itself: set `invalid` and
  `error-message` yourself, usually on blur.
- Always give a control a `name`, or it is not submitted.
- Read values with `new FormData(form)`, or without a form from the events below.
- `agtc-radio` only works inside an `agtc-radio-group`.

## Events

Events are `CustomEvent`s; the payload is in `event.detail`. Their names and `detail`
shapes are in each reference file. In short:

- Most events are prefixed `agtc-` (`agtc-click`, `agtc-input`, `agtc-change`). The banner
  fires `dismiss`; `agtc-segmented` and `agtc-tabs` fire `change`.
- Listen with `addEventListener` on the element. In Angular, add `CUSTOM_ELEMENTS_SCHEMA`
  to the component and bind with `(agtc-change)="..."`; the handler receives a plain
  `Event`, so narrow it with `(event as CustomEvent<...>).detail`.
- `ngModel` and reactive forms do not work on these elements by themselves. The Angular
  example in the repository (`framework-examples/angular-app`, file `agentica-forms.ts`)
  has directives that connect them; they are meant to be copied and are not part of the
  published packages. Otherwise use a native `<form>` or the events.

## Dark mode

Load `@agentica-ds/tokens/css/dark` after `@agentica-ds/tokens/css`, then set
`data-theme="dark"` on the `<html>` element to switch, and remove it to go back. Set it on
`<html>`: do not rely on a nested element. Use no colour of your own, so nothing else
has to change.

## Text and language

Fixed strings inside a component (a close button name, a loading message, a copy button
label) are attributes with an English default, listed in the references (`close-label`,
`loading-label`, `copy-label`...). In a page that is not in English, set them to the page
language.

## Report a gap

When the interface needs something this version does not offer (a component, a variant, a
token), open an issue at <https://github.com/gnegreiros-ux/agentica-design-system/issues>
with the package versions and what the screen needs. Do not work around it in the product.

## References

One file per element, in `references/`: attributes with type and default, events with their
`detail`, slots and CSS parts.

{{REFERENCES}}
