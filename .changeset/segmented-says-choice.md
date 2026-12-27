---
"@agentica-ds/components": patch
---

`agtc-segmented`: the chosen segment is announced to screen readers. VoiceOver read `aria-current` on arrival, and said nothing
when the choice changed (WCAG 4.1.3). A value set by the page is not announced.
