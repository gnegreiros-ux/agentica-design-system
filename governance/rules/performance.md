---
paths:
  - "site/**"
---

# Rule: performance

> Web performance standards for the Agentica site and all design system consumers.
> Sourced from the 2026-06-22 audit (home page: 1,453 KB → 65 KB, 95% reduction).
> **Type:** rule
> **Logical path:** governance/rules/performance.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/project-overview.md
> **Relations:** site/build.js, governance/rules/development.md, governance/rules/code-style.md

---

## Absolute rule

> **No page may exceed 150 KB of initial HTML (excluding lazily loaded assets).**
> Above-the-fold content must render in under 1.5s on a 4G connection (10 Mbps).

---

## Reference audit — 2026-06-22

| Metric | Before | After | Method |
|---------|-------|-------|---------|
| `index.html` | 1,453 KB | **65 KB** | SVG lazy-load |
| Home inline SVG | 1,390 KB | **0 KB** | Extraction + fetch |
| Google Fonts cascade | 3 round trips | **1 round trip** | `@import` → `<link>` |
| Illustration CLS | uncontrolled | **0** | CSS `aspect-ratio` |

---

## Standard 1 — Drawings: never in the HTML

A drawing or an SVG illustration **over 10 KB** never goes into the HTML: it would weigh on every
visit before the text appears.

The drawings of the site are built by a script in the page (ADR-118). An `<img>` would not work: it
is an isolated document, so the colors would not follow the tokens or the theme.

```
✅ One script for all drawings, site/marketing/drawings.js, loaded with defer, only on pages that have a drawing
✅ The container is empty in the HTML, with aria-hidden="true"
✅ The container has an aspect-ratio that matches the drawing, so nothing moves when it appears
✅ The page is complete without JavaScript: the drawing is decorative
❌ No drawing written into the HTML
```

Reference: the nine drawings weigh 17 KB compressed. The images they replaced weighed 4.9 MB.

---

## Standard 2 — Web fonts: `<link>` in `<head>`, never `@import`

### ❌ FORBIDDEN — creates a cascade of 3 network round trips

```css
/* In site.css */
@import url('https://fonts.googleapis.com/css2?...');
```

Blocking sequence:
1. Download `site.css`
2. Parse → find `@import`
3. Round trip to `fonts.googleapis.com`
4. Receive CSS → find the `.woff2` URLs
5. Download the font files

### ✅ REQUIRED — in the HTML `<head>`, after the `preconnect` tags

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=Atkinson+Hyperlegible+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap">
```

**Additional rules:**
- Special Gothic (marketing pages, ADR-117) joins this same `<link>`: `&family=Special+Gothic:wght@400..700`.
  Browsers download it only on pages that use it
- Always include `&display=swap` — shows text in the fallback font while loading (avoids FOIT)
- Always include both `preconnect` tags — cuts DNS+TLS latency by ~150 ms
- Don't remove `preconnect` tags during CSS audits (documented ADR-059 pattern)

---

## Standard 3 — Images: lazy loading and format

### `loading="lazy"` mandatory on every below-the-fold image

```html
<!-- ✅ -->
<img src="img/schema.png" loading="lazy" width="800" height="420" alt="…">

<!-- ❌ -->
<img src="img/schema.png" alt="…">
```

### `fetchpriority="high"` on the LCP image (hero)

```html
<img src="img/hero.webp" fetchpriority="high" width="1200" height="630" alt="…">
```

### WebP format mandatory for any raster image > 100 KB

```html
<picture>
  <source srcset="img/photo.webp" type="image/webp">
  <img src="img/photo.png" loading="lazy" width="800" height="500" alt="…">
</picture>
```

Expected gain: **–75 to –80%** compared to the original PNG.

---

## Standard 4 — JavaScript: minification and scope

### The `agtc.js` bundle is already minified by esbuild (`--minify`)

```js
// site/build.js — bundleComponents()
execSync(`"${esbuildBin}" "${entry}" --bundle --format=iife --outfile="${out}" --minify`, ...);
```

Don't remove the `--minify` flag. Don't add unminified JS alongside it.

### Don't load unnecessary JS on pure-content pages

ADR pages, plain text foundation pages, and pure documentation pages don't need the demo
components (tabs, button, interactive code-block). If `agtc.js` is split up in the future,
content pages should only load the `nav` bundle (~80 KB estimated).

---

## Standard 5 — HTML: avoid excessive duplicate content

The bilingual FR/EN system doubles up visible text (`<span class="lang-fr">` +
`<span class="lang-en">`). This is acceptable for running text. However:

```
❌ FORBIDDEN: duplicating SVG blocks or entire components for each language
✅ REQUIRED: bilingual text lives in the spans, the asset (SVG, image) is unique
```

---

## Checklist quality gate — before every commit touching the site

```
✅ index.html < 150 KB (verifiable: wc -c site/dist/index.html)
✅ No SVG > 10 KB inlined in the HTML
✅ Google Fonts loaded via <link>, not @import
✅ Every image has loading="lazy" (except the hero LCP image)
✅ Every image has explicit width + height (anti-CLS)
✅ validateCssVars(): 0 phantom variables
✅ node site/build.js: 0 errors
```

---

## Rules for agents

```
✅ Always build a drawing with site/marketing/drawings.js, never in the HTML
✅ Always check the page size after modifying site/marketing/pages.js
✅ Keep the <link rel="preconnect"> and <link rel="stylesheet"> tags for Google Fonts
❌ Never add @import in site.css
❌ Never inline an illustration SVG directly in an HTML template
❌ Never remove the --minify flag from bundleComponents()
❌ Never add an image without width, height, and loading="lazy"
```
