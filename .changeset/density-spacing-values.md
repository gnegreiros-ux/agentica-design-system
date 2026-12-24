---
"@agentica-ds/tokens": patch
---

The ten `semantic.space.compact.*` and `semantic.space.comfortable.*` spacings now have their documented value (ADR-025).
They were published as `floor()` and `ceil()` formulas, which CSS does not have: browsers ignored them and the spacing was
`0`. The JavaScript exports held the formula as text.

| Spacing | Compact | Comfortable |
|---|---|---|
| `control.padding-x` | 12px | 20px |
| `control.padding-y` | 4px | 12px |
| `control.gap` | 4px | 12px |
| `layout.section` | 24px | 40px |
| `layout.component` | 12px | 28px |

If you use one of them, the layout will change: check your visual tests, and remove any spacing you added to compensate.
