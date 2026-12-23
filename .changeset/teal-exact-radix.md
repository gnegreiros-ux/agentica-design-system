---
'@agentica-ds/tokens': minor
'@agentica-ds/components': patch
---

Teal now uses the exact Radix Colors values, in light and dark (ADR-113). `action.primary` and `border.focus` move from
`#007a68` to `#008573` in light mode, and from `#34d3bb` to `#0bd8b6` in dark mode.

New token: `semantic.color.action.primary-text`, for links, secondary buttons and active tabs. **If you use
`action.primary` as a text color, switch to it**: in light mode, `action.primary` is 4.44:1 on the page background.

`agtc-link`: the underline gets thicker on hover. `agtc-feature-card`: no more hard-coded fallback colors.
