---
"@agentica-ds/components": patch
---

`agtc-tabs`: the Tab key now always reaches a tab. When no tab was active (every tab is a link, or `selected` matches no tab),
it skipped them all (WCAG 2.1.1). The first tab now takes the focus.
