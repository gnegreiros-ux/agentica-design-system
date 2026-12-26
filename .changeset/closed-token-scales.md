---
"@agentica-ds/tokens": minor
---

Closed scales (ADR-120): every semantic token cites a primitive, with no raw value or calculation. No semantic or component token is renamed or removed. These values change:

- Corners: `radius.control` 6px → 4px, `radius.control-inner` 4px → 2px, `radius.card` 10px → 8px, checkbox 6px → 2px. `radius.pill` goes from 9999px to 10000px and looks the same.
- Shadows: `shadow.card` is one layer, `0 2px 4px`; `shadow.header` goes from 12% to 10% black in light mode.
- Page widths: `layout.container.default` 1180px → 1200px, `layout.container.intro` 700px → 720px.

`space.density.factor.*` is deprecated: nothing uses it any more. Cite `space.compact.*`, `space.control.*`, `space.layout.*` or `space.comfortable.*`.

If you read the raw JSON: a shadow is now a DTCG object, and `primitive.space.120`, `primitive.space.160` and `primitive.density.grid-unit` are gone.
