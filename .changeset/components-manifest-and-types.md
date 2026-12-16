---
"@agentica-ds/components": minor
---

Ship a Custom Elements Manifest and TypeScript declarations (#314).

- New `custom-elements.json` (exported as `@agentica-ds/components/custom-elements.json`, referenced by the
  `customElements` field): every element with its attributes, properties, events (with the `detail` type),
  slots and CSS parts.
- New `.d.ts` files: each `agtc-*` element is typed in `HTMLElementTagNameMap`, with typed `addEventListener`
  overloads per element. `package.json` gains a `types` entry and `types` conditions in `exports`.
- JSDoc added to the 18 components (descriptions only, no behaviour change).
- README: the barrel and per-component imports are extension-less (`@agentica-ds/components/agtc-button`);
  the documented `agtc-button.js` form did not resolve through the package `exports`.
