# Versioning and support policy

> What you can rely on when you use `@agentica-ds/tokens` and `@agentica-ds/components`.
> **Type:** instruction
> **Logical path:** VERSIONING.md
> **Read before:** upgrading a package, or changing anything listed under "Public API"
> **Relations:** decisions/ADR-110-versioning-and-support-policy.md, decisions/ADR-072-npm-package-architecture.md

## Version numbers

Both packages follow [Semantic Versioning](https://semver.org/) and are versioned
independently: their numbers do not need to match.

| Release | What it can contain | What you have to do |
|---|---|---|
| **Major** (`2.0.0`) | Removals, renames, changed behaviour of the public API | Read the changelog and adapt your code |
| **Minor** (`1.2.0`) | New tokens, components, properties, events; deprecations | Nothing |
| **Patch** (`1.1.3`) | Bug and accessibility fixes, value adjustments that keep a token's intent, documentation | Nothing; check your visual tests |

Changelogs: [tokens](packages/tokens/CHANGELOG.md) · [components](packages/components/CHANGELOG.md).

## Public API

A breaking change to any of these needs a major release.

**Tokens**

- the names of the semantic and component custom properties (`--agtc-semantic-*`,
  `--agtc-component-*`) and the intent of each one;
- the package export paths (`/css`, `/css/dark`, `/js`, `/tailwind`) and the names of
  the JavaScript exports built from semantic and component tokens.

**Components**

- tag names, attributes and properties, and their default values;
- events and the shape of their `detail`;
- slots and CSS parts;
- export paths and the supported range of the `lit` peer dependency.

**Not covered:** primitive tokens (`--agtc-primitive-*`), shadow DOM internals, the raw
JSON under `tokens/`, and the exact rendering (a color or spacing value can change in a
patch or minor release as long as its intent does not).

## Deprecation

Nothing in the public API is removed without being deprecated first.

1. The token is marked `$deprecated` in the source, or the property `@deprecated` in the
   component's JSDoc.
2. The changelog names the replacement.
3. It keeps working for at least **90 days and one minor release**.
4. It is removed only in a major release.

**Exception:** if keeping a behaviour would keep an accessibility (WCAG 2.2 AA) or
security defect, it can be fixed without this delay. The changelog says so.

## Support

- **Supported version:** the latest major of each package. Fixes are released on its
  latest minor; older versions do not receive backports.
- **Level of support:** best effort, with no guaranteed response time. Agentica is
  maintained by one person.
- **Bugs and gaps:** open a
  [GitHub issue](https://github.com/gnegreiros-ux/agentica-design-system/issues) with the
  package versions, browser and a minimal example.
- **Accessibility:** WCAG 2.2 AA is the target. A conformance gap is treated as a bug.

## Compatibility

| | Supported | Verified automatically |
|---|---|---|
| Browsers | Last two versions of Chrome, Edge, Firefox and Safari | Current Playwright builds of Chromium, Firefox and WebKit |
| `lit` | 3.x | Yes |
| Frameworks | Any that renders custom elements | Vite (plain JavaScript) and Angular 21 and 22, see [`framework-examples/`](framework-examples/README.md) |
| Server-side rendering | Not supported | No |

The components are not form-associated yet
([issue 315](https://github.com/gnegreiros-ux/agentica-design-system/issues/315)).
