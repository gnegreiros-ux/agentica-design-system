# Pipeline: tokens-audit

> Verifies token system consistency after any modification.
> **Status:** ✅ Active — **also** CI-enforced (`.github/workflows/tokens-audit.yml`,
> runs on every push/PR), independent of which tool or human is committing.
> **Trigger:** any change in `tokens/`, `site/build.js`, `components/`, `guidelines/`

---

## Triggers

| Modified file | Pipeline triggered |
|----------------|-------------------|
| `tokens/primitives.json` | Yes — full verification |
| `tokens/semantic.json` | Yes — full verification |
| `tokens/component.json` | Yes — Principal Designer approval required |
| `site/build.js` | Yes — hardcoded value check |
| `components/*.js` | Yes — component token check |

---

## Checks

### 1. Forbidden hardcoded values

Search the modified files:

```bash
# Hex colors
grep -rn '#[0-9a-fA-F]\{3,6\}' components/ site/build.js --include="*.js" --include="*.css"

# CSS px sizes (excluding border and outline)
grep -rn 'font-size:\s*[0-9]' site/build.js

# Hardcoded font-family
grep -rn "font-family:\s*['\"]" site/build.js | grep -v "var(--sda"

# Hardcoded padding/margin in components
grep -rn 'padding:\s*[0-9]' components/
```

**Zero tolerance**: every violation = commit blocked.

### 2. Phantom references

Verify that every token referenced in `semantic.json` exists in `primitives.json`:
- Every `{primitive.X.Y}` → matching entry in `primitives.json`
- Every `{primitive.color-dark.X.Y}` → matching entry in `primitives.dark.json`

Verify that every color comes from Radix (ADR-114):
- Every token of `semantic.json` and `semantic.dark.json` cites a primitive by name, with no
  raw value and no calculation (`scripts/audit-tokens.js` check 7, blocking in `--ci`, extended
  to every type by ADR-120)
- Every color primitive equals its step in `@radix-ui/colors`
  (`tests/governance/tokens-radix-exact-values.spec.js`, blocking in the PR gate).
  Exceptions listed in that spec: `neutral.0` (white), `brand.black` and `brand.gray` (logo)

Verify that every token referenced in `component.json` exists in `semantic.json`:
- Every `var(--agtc-semantic-X)` → token in `semantic.json`

Verify that every custom property a component consumes ships with the token package
(`scripts/audit-tokens.js` check 5, blocking in `--ci`, issue #208):
- Every `var(--agtc-*)` in `components/agtc-*.js` (stories excluded) → a primitive,
  semantic or component token, **or** a `var()` fallback. A variable the site defines
  for itself (e.g. `--agtc-shadow-md`) does not count: the component ships without the
  site's CSS.

Verify that the site defines every token its components read
(`tests/governance/site-component-tokens.spec.js`, blocking in the PR gate):
- Every semantic or component token in `components/agtc-*.js` → defined in
  `site/dist/tokens.css`, with the reference written in `tokens/component.json`.
  `site/build.js` generates them: never add one there by hand.
- Every row of a component page's token table → a token that exists, with the reference
  written in `tokens/component.json`. `componentTokenRows()` generates the rows: list only
  the token names.
- No primitive token named on a component page or in `guidelines/components/`. In another
  table, read the reference with `componentToken()` instead of typing it.

### 3. Orphan tokens

Verify that every token in `primitives.json` is referenced at least once by `semantic.json`.
Flag orphans — they don't block the commit but must be documented.

### 4. Closed scales on the 4px grid (ADR-020, ADR-120)

Spacing, radius and width primitives may only take these values
(`scripts/audit-tokens.js` check 8, blocking in `--ci`):
```
space:  0, 2, 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64, 80, 96, 120px
radius: 2, 4, 8, 10000px
width:  480, 600, 640, 720, 960, 1200, 1280px
```
A `space-6: 6px` token is a violation. So is 36px: a multiple of 4 that is not listed needs a
new ADR.

### 5. Minor Third scale (ADR-023)

`fontSize` tokens may only take these rem values:
```
xs: 0.75rem | sm: 0.875rem | base: 1rem | lg: 1.25rem | xl: 1.5rem
2xl: 1.75rem | 3xl: 2rem | 4xl: 2.5rem | 5xl: 3rem
6xl: 3.75rem (ADR-057) | 9xl: 6.5rem (ADR-117), marketing titles only
```
Any other value is a violation.

### 6. Component token governance

If `tokens/component.json` is modified:
- ⛔ Blocked — explicit Principal Designer approval required before any commit
- Open a documented TCR (Token Change Request)

---

## Automated audit command

```bash
node scripts/audit-tokens.js --ci
# exit 1 on critical violations
# exit 0 if clean (warnings tolerated)
```

---

## Partial report (example)

```
### 1. Token consistency
- [x] No hardcoded hex value in site/build.js (✓ clean grep)
- [x] No hardcoded font-size px
- [x] All {primitive.X} resolved
- [ ] ⚠️ Orphan token detected: primitive.color.rose.12 — not referenced by semantic.json
- [x] 4px grid respected
- [x] Minor Third scale respected
```
