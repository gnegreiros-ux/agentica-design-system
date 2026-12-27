# ADR-119 — Every page in light and in dark, home included

> **Date:** 2026-12-25
> **Status:** ✅ Active
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** contract
> **Logical path:** decisions/ADR-119-every-page-light-and-dark.md
> **Read before:** DESIGN.md, governance/rules/contexts-utilisation.md, governance/rules/layout-pattern.md
> **Relations:** ADR-058-redesign-site-theme-sombre.md (amended: home page), ADR-064-v2-light-mode-implementation.md, ADR-103-dark-mode-elevation.md, ADR-114-all-colors-from-radix.md, ADR-117-marketing-typeface-special-gothic.md, ADR-118-illustrations-drawn-in-code.md, site/build.js, tests/functional/nav.spec.js, tests/visual/home.spec.js

This ADR changes no token. Approved by Guilherme Negreiros on 2026-12-25. In force on `main` since
the new pages of the site: every page follows it, the home page included.

---

## Context

ADR-058 gives the site a light and a dark theme, on marketing and product pages. The home page
does not follow it: since 2026-06-29 it is always dark and its theme button is hidden. No ADR
records this exception. It was added together with large images made for a dark background.

A visitor who prefers light opens a dark home page, then a light documentation. And the first
page of a design system hides that the system works in both themes.

With ADR-118, the drawings follow the theme. The reason for the exception is gone.

---

## Decision

- **Every page works in light and in dark**, the home page included. No page forces a theme.
- **On the first visit, the site follows the device** (`prefers-color-scheme`).
- **The theme button is on every page.** The choice is kept from one page to the next (`localStorage['agtc-theme']`, as in ADR-058).
- **The theme is set before the first paint**, on every page. The wrong theme never flashes.
- **A page is entirely in one theme.** The always-dark sections of the previous home page disappear. A component whose contract sets a fixed background keeps it.
- **Colors come only from semantic tokens**, so that both themes follow (`governance/rules/foundation.md`).
- **Both themes are checked**, on every page: contrast, and visual captures for the pages that have them.

---

## Rationale

- One rule without exception is easier to apply, for a person and for an agent.
- Some people read better in light, others in dark. The first page should not decide for them.
- The home page shows what the system promises: the same decisions, in both themes.

The private draft of the new site was checked this way before the decision: 133 pages, in both
languages, both themes and two widths. The automated audit found no accessibility defect. The new
pages were then tested in Chromium, Firefox and WebKit, and in Safari on a simulated iPhone. A real
phone is still to be tested.

---

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|----------------------|
| Keep the home page dark | The visitor's preference is ignored on the first page of the site. |
| Light by default for everyone | Same problem, the other way round. |
| Dark only, on the whole site | Agentica ships both themes. Its site must show them. |
| Separate light and dark sections inside a page | Two sets of colors on one page, and drawings that match only one. |

---

## Rollout

This decision shipped with the new pages. The home page stayed dark until then, because its images
needed it.

Updated with it:

- `site/build.js`: the home exception and the rule that hid the button are gone;
- `tests/functional/nav.spec.js`: the test that expected a dark home page is inverted;
- `tests/visual/home.spec.js`: three light captures are added;
- `governance/rules/illustrations-source.md`: it no longer says that the home page is always dark;
- `governance/rules/layout-pattern.md`: the theme button is part of the common header.

## Consequences

- A new page or drawing is not finished until it has been seen in both themes.
- Visitors who already chose a theme keep it, and now find it on the home page too.
- ADR-058 stays active. Only its application to the home page changes.
