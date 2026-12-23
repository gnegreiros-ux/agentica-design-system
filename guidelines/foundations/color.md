# Foundation — Color

> Color foundation of the design system — token rules and levels.
> **Type:** guideline
> **Logical path:** guidelines/foundations/color.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/tokens-system.md
> **Relations:** tokens/primitives.json, tokens/primitives.dark.json, tokens/semantic.json, tokens/semantic.dark.json, guidelines/overview.md, decisions/ADR-114-all-colors-from-radix.md

Rule: always semantic tokens, never primitives.

Levels:
1. Primitives: teal.11 (primitives.json, primitives.dark.json)
2. Semantics: color.action.primary (semantic.json)
3. Components: button.primary.background (component.json)

Dark mode: only semantics are remapped.

## Where colors come from (ADR-114)

Every color is a step of [Radix Colors](https://www.radix-ui.com/colors), unmodified. Never
create a color and never adjust one. The only exceptions are pure white (`neutral.0`) and the
two logo colors (`brand.black`, `brand.gray`).

Each role uses one Radix family, the same in light and dark:

| Role | Family | Semantic tokens |
|------|--------|-----------------|
| Action, focus, brand | Teal | `action.*`, `border.focus`, `brand.primary*` |
| Accent | Crimson | `brand.accent*` |
| Secondary | Bronze | `brand.secondary*` |
| Success | Grass | `feedback.success*` |
| Danger | Red | `feedback.danger*`, `border.danger` |
| Warning | Amber | `feedback.warning*` |
| Information | Blue | `feedback.info*` |
| Text, borders, surfaces, icons | Slate | `text.*`, `border.*`, `background.*`, `icon.*` |
| Overlays, text and borders on dark | blackA, whiteA | `overlay.*`, `text.on-dark*`, `border.on-dark` |

## Colors that are not for text

| Token | Use instead for text |
|-------|----------------------|
| `action.primary` | `action.primary-text` |
| `feedback.warning` | `feedback.warning-text` |
| `feedback.success-solid` | `feedback.success` |
| `text.disabled` (3.78:1 on white) | `text.secondary`, unless the control is disabled |
