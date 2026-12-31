# Agentica Angular example

Angular standalone app (zoneless, strict templates, signals, **no Angular Material**) consuming
`@agentica-ds/tokens` and `@agentica-ds/components` from the npm registry. Same three pages and
same shared tests as every other example; see [`../README.md`](../README.md).

```bash
npm install
npm start          # ng serve
npm test           # builds, serves the production build, runs the shared and forms tests
```

Needs Node 20.19+ (Angular 21). The CI also runs Angular 22 on Node 24: see
[`../matrix.json`](../matrix.json).

## Wiring

| What | Where |
|---|---|
| Tokens (light and dark) | `angular.json` → `styles`: `node_modules/@agentica-ds/tokens/css/all.css` and `.../css/dark.css` |
| Components | `src/main.ts`: `import '@agentica-ds/components'` (side effect, registers the `agtc-*` elements) |
| Custom elements in templates | `schemas: [CUSTOM_ELEMENTS_SCHEMA]` on each component that uses them |
| Light / dark switch | `data-theme` attribute on `<html>` (`src/app/app.ts`) |

## Measured friction

Measured on this app with components 1.0.1 and tokens 1.1.0; the forms section reflects
components 1.2.0, the bundle sizes have not been measured again. These
numbers feed the forms decision and the question of whether Angular wrappers are worth it.

### Forms (`/forms-spike`, `tests/forms-spike.spec.ts`)

Angular's `ngModel` and reactive forms need a `ControlValueAccessor`. Without one, the template
fails with "No value accessor". With `ngDefaultControl`, Angular attaches its
`DefaultValueAccessor` (listens to the native `input` event, writes the `value` property):

| Component | View → model | Model → view |
|---|---|---|
| `agtc-input` | works (`ngModel` and `formControl`) | works |
| `agtc-radio-group` | **no** (emits `agtc-change`, not `input`) | works (`value` property) |
| `agtc-checkbox`, `agtc-toggle` | **no** | **no** (they use `checked`, not `value`) |

So only the text input can use Angular's built-in forms as is. Form association (components
1.2.0) does not change this: it serves native `<form>` elements, not `ngModel`. The `/forms`
page uses it, with a native form and `FormData`, without `@angular/forms`; for `ngModel` or
reactive forms, use the value accessors below.

### Value accessors (`src/app/agentica-forms.ts`, `/forms-accessors`)

Four small directives connect the controls to `ngModel`, `formControl` and `formControlName`:
text field, checkbox and toggle, radio group, select. Import `AGENTICA_FORMS` next to `FormsModule` or
`ReactiveFormsModule`; no `ngDefaultControl`, no manual binding. Validators, `dirty`, `touched`,
reset and disabled state work (`tests/forms-accessors.spec.ts`).

- They are not published: copy the file (and `detail.ts`) into the product.
- Invalid state is not shown automatically: bind `[attr.invalid]` or `[invalid]` yourself.

### Template typing

- `CUSTOM_ELEMENTS_SCHEMA` turns off checking for **every** unknown element and property in the
  component: a typo such as `[valeu]` compiles silently.
- Custom events reach the template as a plain `Event`; the payload is read with a cast
  (`src/app/detail.ts`). `$event.detail` does not type-check otherwise.
- The package ships `.d.ts` files and `custom-elements.json`, but Angular templates do not use
  them to type custom elements.
- Array-valued properties (`options`, `tabs`, `columns`, `rows`, `items`) are bound with
  `[prop]="..."`; they cannot be HTML attributes.

### Bundle size and tree-shaking

Production build, Angular 21, raw / gzip:

| Components registered | Main bundle |
|---|---|
| none | 257 kB / 68 kB |
| one, via `@agentica-ds/components/agtc-button` | 282 kB / 75 kB |
| all 20, via `@agentica-ds/components` | 855 kB / 174 kB (this app) |

The barrel import is a side effect and is not tree-shaken. The package already exposes one entry
per component (`exports: "./*": "./*.js"`), so an app using a few components should import them
one by one. The package has no `sideEffects` field.

### Other

- Events: hyphenated names work as is (`(agtc-change)="..."`, `(agtc-click)="..."`); events bubble
  and are composed, so a listener on a parent catches them (`/events`).
- Zoneless change detection and signals work with property bindings; no `zone.js` needed.
- Angular 22 needs Node 22.22.3+ and TypeScript 6; Angular 21 runs on Node 20.19+.
- Angular Material is not used or needed: the tokens are plain CSS custom properties.
