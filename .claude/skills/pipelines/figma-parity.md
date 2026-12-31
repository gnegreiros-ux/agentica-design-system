# Pipeline: figma-parity

> Verifies that the Figma file still matches the repository after tokens, components or
> packages changed. The repository is the source of truth (`governance/rules/figma-library-governance.md`).
> **Status:** ✅ Active — **manual** (Figma cannot be reached from CI, so no workflow enforces it).
> **Trigger:** any change in `tokens/`, a new or changed component in `components/`, or a
> published package version (`@agentica-ds/tokens`, `@agentica-ds/components`).

---

## Checks

### 1. Variables ↔ tokens

```bash
node scripts/figma/token-parity.js
```

Paste the printed script into `use_figma` on the design-system file (read-only). It returns,
for the `semantic` and `component` collections, the tokens missing from Figma (`repoOnly`) and
the Figma variables the repository no longer has (`figmaOnly`), and the primitive counts.

Pass: both lists empty. A `repoOnly` entry is either a variable to create in Figma (needs the
human's approval: any write to Figma does) or a deliberate exemption, recorded with its reason in
`governance/rules/figma-library-governance.md`. Never leave it unexplained.

### 2. Text and effect styles

Compare `tokens/figma-text-styles.json` and the shadow tokens (`semantic/shadow/*`) with the
file's local text and effect styles. Same pass rule.

### 3. Index pages

If a component was added, check that these three places list it:
- `❖ COMPONENTS`: a `card-<Name>` in the shipped grid,
- `❖ GETTING STARTED`: the sentence that lists the components,
- `❖ VARIABLES & STYLES`: the variables and styles listed there, when 1 or 2 found a change.

### 4. Component page

A new component has a `↳ <name>` page built to `governance/instructions/figma-component-page-method.md`
(3 frames, bound tokens, page background `#535353`, cover page untouched).

---

## When to report

At the end of the work, state the result of 1–3 in the quality-gate report (pass, or the exact
lists). Do not mark the work done while `repoOnly` is non-empty without the human's decision.
