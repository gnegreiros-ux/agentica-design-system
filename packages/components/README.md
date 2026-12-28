# @agentica-ds/components

Agentica's Lit Web Components — `agtc-*` elements, one ESM entry point per component
(for tree-shaking) plus a barrel export.

Architecture decided in [ADR-072](https://github.com/gnegreiros-ux/agentica-design-system/blob/main/decisions/ADR-072-npm-package-architecture.md)
(npm scope corrected in [ADR-073](https://github.com/gnegreiros-ux/agentica-design-system/blob/main/decisions/ADR-073-npm-scope-correction.md)).

## Install

```bash
npm install @agentica-ds/components
```

`lit` is a peer dependency — install it alongside if your project doesn't already
depend on it:

```bash
npm install lit
```

Load [`@agentica-ds/tokens`](https://www.npmjs.com/package/@agentica-ds/tokens)'s
compiled CSS before mounting these components — they consume `--agtc-*` custom
properties by DOM inheritance, not by JS import.

The fonts are not shipped either: see
[Fonts](https://github.com/gnegreiros-ux/agentica-design-system/blob/main/packages/tokens/README.md#fonts)
in the tokens package.

## Usage

### Everything at once (barrel)

```js
import '@agentica-ds/components';
```

Registers every `agtc-*` custom element as a side effect.

### One component at a time (tree-shaking)

```js
import '@agentica-ds/components/agtc-button';
```

```html
<agtc-button variant="primary">Save</agtc-button>
```

## TypeScript and tooling

The package ships TypeScript declarations and a
[Custom Elements Manifest](https://github.com/webcomponents/custom-elements-manifest)
(`custom-elements.json`, referenced by the `customElements` field of `package.json` and
exported as `@agentica-ds/components/custom-elements.json`). Both are generated at publish
time from the component source and its JSDoc.

```ts
import '@agentica-ds/components';

const input = document.createElement('agtc-input'); // typed as the agtc-input element
input.addEventListener('agtc-change', (e) => e.detail.value); // detail: { value, name }
```

- Each element is declared in `HTMLElementTagNameMap`, with typed `addEventListener`
  overloads for its events. The component classes themselves are not exported.
- Array properties (`options`, `tabs`, `columns`, `rows`, `items`) are typed.
- Frameworks that need type information for custom elements (Angular without
  `CUSTOM_ELEMENTS_SCHEMA`, Vue, Lit-based tools, editors) can read the manifest.

## Skill for AI agents

The package also ships `SKILL.md` and a `references/` folder (one file per element) in the
open Agent Skills format. They tell an agent how to consume Agentica: the rules (no
invented component, no style of its own), installation, which component to choose, forms,
events and dark mode, with the attributes, events, slots and parts of each element. The
catalogue and the references are generated from `custom-elements.json`, so they match the
installed version. Copy or link `node_modules/@agentica-ds/components/SKILL.md` where
your agent tool loads skills.

## Components

| Element | | Element |
|---|---|---|
| `agtc-badge` | | `agtc-radio` |
| `agtc-banner` | | `agtc-radio-group` |
| `agtc-button` | | `agtc-segmented` |
| `agtc-card` | | `agtc-table` |
| `agtc-checkbox` | | `agtc-tabs` |
| `agtc-code-block` | | `agtc-toggle` |
| `agtc-feature-card` | | `agtc-top-nav` |
| `agtc-icon` | | |
| `agtc-image` | | |
| `agtc-input` | | |
| `agtc-link` | | |

Full component contracts (variants, states, accessibility rules) live in each
component's guideline document in the source repository's `guidelines/components/`.

## Versioning and support

See the [versioning and support policy](https://github.com/gnegreiros-ux/agentica-design-system/blob/main/VERSIONING.md).

## License

Apache License 2.0
