# Agentica framework examples

Small apps that show how to consume `@agentica-ds/tokens` and `@agentica-ds/components`
from the npm registry, one per framework. Every app renders the same three pages and
imports the same Playwright assertions, so the frameworks stay comparable.

| Page | What it exercises |
|---|---|
| `/kitchen-sink` | Every `agtc-*` component rendered once; each custom element must be defined and upgraded |
| `/forms` | A realistic form: values read from component events, validation-free submit, reset, a disabled control |
| `/events` | Component events (`agtc-input`, `agtc-change`, `agtc-click`, `change`) logged as they fire |

## Apps

| App | Stack | Status |
|---|---|---|
| [`vanilla-vite/`](vanilla-vite) | Plain HTML, JavaScript and Vite 8 | Available |
| [`angular-app/`](angular-app) | Angular standalone, zoneless, strict templates, signals, no Angular Material. Also holds the measured friction notes | Available (Angular 21 and 22 in CI) |

Each app depends on the **published** packages (`^1.0.1` and `^1.1.0`), not on workspace
links: what works here is what works for a product team. Copy an app folder as a
starting point; it needs nothing else from this repository.

## Run an app

```bash
cd framework-examples/vanilla-vite
npm install
npm run dev        # development server
npm test           # builds, serves the production build, runs the shared assertions
```

Node 20 or newer is required (Vite 8 and Playwright; Angular 22 needs Node 22.22.3+). The first `npm test` may need
`npx playwright install chromium`.

## Shared tests

`shared-tests/` holds the assertions every app imports; they know nothing about the
framework. They rely on:

- the routes `/kitchen-sink`, `/forms` and `/events` (no trailing slash);
- accessible names (`Full name`, `Email`, `I accept the terms`, `Monthly`,
  `Email notifications`, `Locked option`, `Submit`, `Reset`, `Search`, `Dark mode`,
  `Click me`, tab `Tokens`);
- `data-testid="submitted-values"` and `data-testid="event-log"` for the two read-outs.

`shared-tests/tags.js` lists the 18 components of the package. Adding a component to the
package means adding its tag there: every example then fails until it renders it.

## Notes from building the first example

- The components are **not form-associated yet**: values are read from their events, not
  from a native `<form>`. Whether and how this changes is tracked in the "formulaires"
  decision ticket.
- Checkbox, radio and toggle draw their own box, dot or track on top of a visually hidden
  native input; Playwright's actionability check reports the visible part as
  "intercepting pointer events", so the shared tests use `check({ force: true })`.
- Array-valued properties (`options`, `tabs`, `columns`, `rows`, `items`) cannot be set
  from HTML attributes and have to be assigned in JavaScript.
- `/kitchen-sink` and friends are served without a trailing slash by a small Vite plugin
  (`vite.config.js`); a production static host needs the equivalent rewrite rule.
