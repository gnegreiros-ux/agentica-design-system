# Agentica™ — Agentic Design System

Copyright © 2026 Guilherme Negreiros

> A design system structured to be read by humans **and** AI agents.
> Based on work presented at the AI Design Systems Conference 2026 (Into Design Systems).
> **Type:** instruction
> **Logical path:** README.md
> **Read before:** (entry point — read first)
> **Relations:** AGENTS.md, DESIGN.md, How-to-designers.md, How-to-devs.md

**Author:** Guilherme Negreiros
**Documentation site:** https://agentica.design

---

## Core principle

**The human always has the final word.**
Agents propose, detect, and execute.
Strategic decisions, exceptions, and values belong to the teams.

---

## Use Agentica in your product

Agentica is published on npm as two packages: design tokens and Lit Web Components
(`agtc-*`) that work in any framework.

```bash
npm install @agentica-ds/tokens @agentica-ds/components lit
npm install @fontsource/atkinson-hyperlegible @fontsource/atkinson-hyperlegible-mono @fontsource/special-gothic
```

```js
// Fonts: the tokens reference them, the packages do not ship them
// Product
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import '@fontsource/atkinson-hyperlegible-mono/400.css';
import '@fontsource/atkinson-hyperlegible-mono/700.css';
// Marketing
import '@fontsource/special-gothic/400.css';
import '@fontsource/special-gothic/500.css';
import '@fontsource/special-gothic/700.css';

import '@agentica-ds/tokens/css';
import '@agentica-ds/tokens/css/dark'; // optional, enabled by [data-theme="dark"]
import '@agentica-ds/components';
```

```css
/* The components inherit the typeface of the page */
body { font-family: var(--agtc-semantic-typography-fontFamily); }
body[data-context="marketing"] { font-family: var(--agtc-semantic-marketing-typography-family); }
```

```html
<agtc-button variant="primary">Save</agtc-button>
```

- Step-by-step guides: [designers, in Figma](https://agentica.design/get-started.html#designers) and [developers, with npm](https://agentica.design/get-started.html#developers)
- Ready-to-copy apps (Vite, Angular): [`framework-examples/`](framework-examples/README.md)
- Package references: [tokens](packages/tokens/README.md) · [components](packages/components/README.md)
- [Versioning and support policy](VERSIONING.md)

**Forms:** since components 1.2.0, `agtc-input`, `agtc-checkbox`, `agtc-toggle` and
`agtc-radio-group` take part in a native `<form>`: submit, reset and validation. An
`agtc-button` with `type="submit"` or `type="reset"` acts on that form
([ADR-111](decisions/ADR-111-form-associated-components.md)). Angular `ngModel` and reactive
forms also need value accessors, which the package does not ship: copy them from the
[Angular example](framework-examples/angular-app/README.md#value-accessors-srcappagentica-formsts-forms-accessors).

---

## Repository structure

```
agentica-design-system/
├── DESIGN.md              ← portable brand contract
├── AGENTS.md              ← AI agent router (single source of truth for governance)
├── CLAUDE.md, GEMINI.md   ← thin adapters that import AGENTS.md
├── How-to-designers.md    ← design system team guide (designers)
├── How-to-devs.md         ← design system team guide (developers)
├── tokens/                ← primitive, semantic and component tokens (DTCG JSON)
├── components/            ← Lit Web Components (source) and their stories
├── packages/              ← what is published to npm
├── framework-examples/    ← apps that consume the published packages
├── guidelines/            ← foundations and component contracts
├── decisions/             ← architectural decision records (ADR)
├── governance/            ← rules and instructions, readable by any AI tool
├── style-dictionary/      ← token compilation
├── scripts/               ← audits and checks
├── tests/                 ← Playwright and governance tests
├── site/                  ← documentation site (agentica.design)
├── .claude/skills/        ← Claude Code skills (source of truth)
└── .agents/, .gemini/     ← ports for Codex, Copilot and Gemini CLI
```

---

## Work on the design system

```bash
npm install
npm run tokens         # compile the tokens (CSS, JS, Tailwind, Angular, iOS, Android)
npm run storybook      # component workshop
node site/build.js     # documentation site
npm test               # smoke, language, contracts, tokens and accessibility checks
```

The full workflow is in [How-to-devs.md](How-to-devs.md).

---

## Token architecture

```
Primitive tokens    →   Semantic tokens   →   Component tokens
(raw values)             (UX intent)            (UI contracts)
primitives.json          semantic.json          component.json
```

**Absolute rule:** primitives are never used directly in components.
Always go through the semantic layer.

---

## Credits

Agentica was designed and developed by **Guilherme Negreiros**, drawing on the work and teachings of the following people and resources:

- *The Design System Guide* — Romina Kavcic
- *Into Design Systems* — AI Design Systems Conference 2026
- Jan Six — GitHub / Tokens Studio (IDS 2026)
- Cristian Morales Achiardi — Enara Health (IDS 2026)
- George William Amalan — *Your Design System Is a Suggestion Box*, Design Systems Collective, May 2026
