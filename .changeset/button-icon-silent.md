---
"@agentica-ds/components": patch
---

`agtc-button`: the icon next to a text (`icon`, `icon-suffix`) is now decorative. Screen readers said its internal name first,
such as "trash-2 Delete" (WCAG 4.1.2, 2.5.3). An `icon-only` button is still named by `label`.
