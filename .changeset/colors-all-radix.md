---
'@agentica-ds/tokens': minor
'@agentica-ds/components': patch
---

Every color now comes from Radix Colors, unmodified, in light and dark (ADR-114). No semantic or component token is renamed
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
