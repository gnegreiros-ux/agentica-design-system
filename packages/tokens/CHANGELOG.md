# @agentica-ds/tokens

## 1.4.1

### Patch Changes

- 4467c54: `semantic.size.control.max-width-multiline` is no longer reserved: its intent and usage metadata now say it is consumed by `agtc-textarea` (ADR-121). The value (640px) is unchanged.

## 1.4.0

### Minor Changes

- 5774946: Two new semantic tokens: `semantic.space.component.padding-none` (0px) and `semantic.size.indicator.width` (2px). `card.padding-none`, `top-nav.tab.indicator-width` and `top-nav.cta.gap` now cite a semantic token instead of a raw size (ADR-120). Their values do not change.

### Patch Changes

- e4013e7: `top-nav.tab.padding-x` goes from 14px to 16px, a step of the spacing scale (ADR-120). Each link in `agtc-top-nav` is 4px wider, so check a menu that has little room left.

## 1.3.0

### Minor Changes

- 84cb90b: Closed scales (ADR-120): every semantic token cites a primitive, with no raw value or calculation. No semantic or component token is renamed or removed. These values change:

  - Corners: `radius.control` 6px → 4px, `radius.control-inner` 4px → 2px, `radius.card` 10px → 8px, checkbox 6px → 2px. `radius.pill` goes from 9999px to 10000px and looks the same.
  - Shadows: `shadow.card` is one layer, `0 2px 4px`; `shadow.header` goes from 12% to 10% black in light mode.
  - Page widths: `layout.container.default` 1180px → 1200px, `layout.container.intro` 700px → 720px.

  `space.density.factor.*` is deprecated: nothing uses it any more. Cite `space.compact.*`, `space.control.*`, `space.layout.*` or `space.comfortable.*`.

  If you read the raw JSON: a shadow is now a DTCG object, and `primitive.space.120`, `primitive.space.160` and `primitive.density.grid-unit` are gone.

- 4550874: 28 new tokens. No existing token changes.

  - Marketing typography (ADR-117): `semantic.marketing.typography.family` (Special Gothic) and
    `semantic.marketing.typography.hero` (page title, 104px at most), with the two primitives behind them.
    Load Special Gothic yourself: the package does not include the font. The README shows how, for both contexts.
  - Illustration colors (ADR-118): five materials under `semantic.color.illustration.volume-*`, each with
    `top`, `left`, `right` and `edge`, plus `icon` and `icon-on-brand`. All 22 have a dark value.

- e7d32dc: Section titles of marketing pages go from bold to regular (ADR-117):
  `semantic.marketing.typography.display.weight` now cites `primitive.fontWeight.regular`, like the page
  title. Its name, size and line height stay the same.

## 1.2.1

### Patch Changes

- 0613b8e: The ten `semantic.space.compact.*` and `semantic.space.comfortable.*` spacings now have their documented value (ADR-025).
  They were published as `floor()` and `ceil()` formulas, which CSS does not have: browsers ignored them and the spacing was
  `0`. The JavaScript exports held the formula as text.

  | Spacing             | Compact | Comfortable |
  | ------------------- | ------- | ----------- |
  | `control.padding-x` | 12px    | 20px        |
  | `control.padding-y` | 4px     | 12px        |
  | `control.gap`       | 4px     | 12px        |
  | `layout.section`    | 24px    | 40px        |
  | `layout.component`  | 12px    | 28px        |

  If you use one of them, the layout will change: check your visual tests, and remove any spacing you added to compensate.

## 1.2.0

### Minor Changes

- 8ae09d6: Every color now comes from Radix Colors, unmodified, in light and dark (ADR-114). No semantic or component token is renamed
  or removed; many values change:

  - **Accent:** Radix Crimson (`brand.accent*`). **Secondary:** Radix Bronze (`brand.secondary*`).
  - **Warning:** Radix Amber instead of Orange. For text, use `feedback.warning-text`, not `feedback.warning`.
  - **Grays:** Radix Slate, in both themes. Dark surfaces are neutral, no longer tinted blue.
  - **Info in dark mode:** blue, as in light mode, instead of the brand teal.
  - **Danger and warning borders** now have their own dark value.
  - **`text.disabled`** is lighter in light mode (3.78:1 on white). Use it only on disabled controls.

  Primitives are not public API, but if you use them anyway: the `accent` and `secondary` scales and `neutral` 50, 500, 900 and
  950 are gone, and `white.1` to `white.12` now go from the most transparent to the most opaque, like Radix `whiteA`.

  `semantic.dark.json` now cites the Radix dark scales by name. They ship in the package as `tokens/primitives.dark.json`.

  Check your visual tests.

- 8ae09d6: The success color moves from Radix Green to Radix Grass, so that it no longer looks like the brand teal (ADR-112).
  `semantic.color.feedback.success`, `success-subtle` and `success-border` keep their names and meaning; only their values
  change, in light and dark. `success-border` now has its own dark value.

  New token: `semantic.color.feedback.success-solid`, for filled icons and status dots. Do not use it for text.

  Check your visual tests. In light mode, do not place success text on `background.subtle`: the contrast is 4.44:1.

- 8ae09d6: Teal now uses the exact Radix Colors values, in light and dark (ADR-113). `action.primary` and `border.focus` move from
  `#007a68` to `#008573` in light mode, and from `#34d3bb` to `#0bd8b6` in dark mode.

  New token: `semantic.color.action.primary-text`, for links, secondary buttons and active tabs. **If you use
  `action.primary` as a text color, switch to it**: in light mode, `action.primary` is 4.44:1 on the page background.

  `agtc-link`: the underline gets thicker on hover. `agtc-feature-card`: no more hard-coded fallback colors.

## 1.1.3

### Patch Changes

- af07493: Link the versioning and support policy from the package READMEs.

## 1.1.2

### Patch Changes

- d32ed84: Document that Atkinson Hyperlegible fonts are not shipped and how to load them.

## 1.1.1

### Patch Changes

- 63d3a4d: Deprecate 6 never-consumed semantic tokens (issue #206/#209; HM-11). Metadata only — no
  `$value` changes, `dist/tokens/**` is byte-identical.

  - `semantic.color.brand.primary-hover`, `brand.accent-hover`, `brand.secondary-hover` — brand
    color is identity, not interaction (ADR-048/050). Use `semantic.color.action.primary-hover`.
  - `semantic.color.overlay.dark` — `rd-bg-fade` now composes `background.inverse` with
    `overlay.subtle`/`overlay.medium` instead of this single stop. Use
    `semantic.color.background.inverse`.
  - `semantic.space.layout.page-gutter` — the site's own page-section gutter value, not a
    design-system API; its `$intent` cited the wrong ADR. No alternative — belongs in
    `site/build.js`.
  - `semantic.shadow.card-hover` — retrofits the `com.agentica.usage.alternative` field (added
    by ADR-103) to match the new `$deprecated` convention on the other 5.

  Each carries `$deprecated` (explanatory string, per DTCG) and, where one exists, a
  machine-readable `$extensions["com.agentica.usage"].alternative` (ADR-102). None are removed —
  they ship in `@agentica-ds/tokens` across 6 platforms; removal only at a major version.

## 1.1.0

### Minor Changes

- 086088a: Dark-mode elevation (ADR-103). New token `semantic.color.background.surface-raised`
  (`--agtc-semantic-color-background-surface-raised`) for dropdown menus, popovers and mobile
  nav panels — white like `surface` in light mode, one step lighter than `surface` in dark
  mode. `semantic.shadow.header`, `shadow.raised` and `shadow.card` now have dark variants in
  `dark.css` (same geometry, stronger opacity) so elevation stays visible on dark backgrounds.
  `semantic.shadow.card-hover` is deprecated (never consumed; use
  `component.card.elevated.shadow`); it is not removed.

### Patch Changes

- 66c7b28: Drop the `Generated on <date>` line from the header comment of the built CSS and JS
  files (`all.css`, `components.css`, `primitives.css`, `semantic.css`, `js/tokens.js`).
  It was stamped with the build clock, so two builds of the same commit produced
  different tarballs; the build is now byte-for-byte reproducible. No token name or
  value changes.

## 1.0.0

### Major Changes

- Switch this package's license from MIT to Apache License 2.0, in line with the main
  repository (ADR-095). `package.json`'s `license` field, `LICENSE`, `README.md`, and
  `NOTICE` all updated to reflect the change. Already-published MIT versions are
  unaffected — only this and later versions are Apache-2.0.

### Minor Changes

- 197c507: Add `semantic.layout.container` tokens (ADR-096): five page-container max-widths — `cta`
  (600px), `intro` (700px), `docs` (960px), `default` (1180px), `wide` (1280px). Closes a gap
  where no governed token existed for page/section container width, surfaced by an AI-tool
  interoperability test.

### Patch Changes

- 9ef26b6: Add a `NOTICE` file to each package attributing the third-party components it
  incorporates or depends on (Radix UI Colors + Atkinson Hyperlegible for
  `tokens`; Lit + Lucide for `components`), and include it in the published
  tarball via `files`. Informational only — does not change either package's
  own license.

## 0.1.3

### Patch Changes

- Add keywords to package.json for npm search discoverability.

## 0.1.2

### Patch Changes

- Add repository, homepage, and bugs metadata to package.json.

## 0.1.1

### Patch Changes

- Add README.md to each package (install and usage docs).
