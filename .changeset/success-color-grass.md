---
'@agentica-ds/tokens': minor
---

The success color moves from Radix Green to Radix Grass, so that it no longer looks like the brand teal (ADR-112).
`semantic.color.feedback.success`, `success-subtle` and `success-border` keep their names and meaning; only their values
change, in light and dark. `success-border` now has its own dark value.

New token: `semantic.color.feedback.success-solid`, for filled icons and status dots. Do not use it for text.

Check your visual tests. In light mode, do not place success text on `background.subtle`: the contrast is 4.44:1.
