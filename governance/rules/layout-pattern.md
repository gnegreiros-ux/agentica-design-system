# Rule: layout-pattern

> A single layout pattern for every page on the site. Non-negotiable.
> **Type:** rule
> **Logical path:** governance/rules/layout-pattern.md
> **Read before:** AGENTS.md, DESIGN.md, governance/rules/project-overview.md
> **Relations:** governance/rules/code-style.md, governance/rules/development.md, site/build.js (layout function)

---

## Absolute rule

> **Every page on the site uses the `layout()` function from `site/build.js`.**
> There is only one layout pattern with a side list. No other grid or flex container
> should be invented to position one.

---

## Architecture — single source of truth

```
layout()
  ├── <header>                      ← the menu, on every page
  ├── <nav class="sub-nav">         ← optional: the pages of a section, above a wide page
  ├── <div class="layout">          ← for a page with a side list
  │     ├── <nav class="sidebar">   ← the pages of the section
  │     │   or <nav class="contents"> ← the parts of this page
  │     └── <main class="content">
  │   or, without a side list: <main> alone, wide
  └── <footer>                      ← on every page
```

### Which list for which page

| Page | `layout()` parameter | What it shows |
|---|---|---|
| Component, pipeline | `sidebar` | The other pages of the section |
| Decision, changelog, AI brief, privacy, audit, continuity | `contents` | The parts of this page |
| Foundations, tokens | `subNav` | The other pages of the section, above a page that needs the width |
| List (components, decisions, pipelines), marketing page | none | The page takes the full width |

A page of the documentation does not call `layout()` itself: `page()` in `site/docs/pages.js` turns its
lists of `[page, name]` into links and marks the open page. The blocks shared by these pages (sections,
tables, folded parts, next link) are in the same file.

### Header, menu and footer

`layout()` writes them on every page, from two lists in `site/build.js`: `MENU` and `FOOTER`.
Their styles and those of the lists are in one block, `frameCSS()`. On a phone, `sidebar` opens
from a button and `contents` is not shown.

```
✅ Add a page to the menu or the footer in MENU or FOOTER, in both languages
✅ The menu entry of a page is marked at build time, from the path of the page
✅ Side margins come from --site-gutter: header, content and footer stay aligned
❌ Never restyle the header, the side list or the footer from the styles of a page
```

---

## Absolute rules

```
✅ Pass sidebar, contents or subNav as a parameter — never in the HTML body
✅ One of the three at most: a page never shows two lists
✅ layout() is the ONLY function that emits these three lists
✅ They are ALWAYS outside <main> (WCAG landmarks), and each one has a name

❌ Never create a .with-sidebar, .sidebar-layout, or equivalent container in the body
❌ Never put one of these lists inside <main>
❌ Never write CSS rules like .new-class .sidebar — use the generic rules
❌ Never create a new layout without modifying layout() itself
```

---

## Light and dark (ADR-119)

```
✅ Every page works in light and in dark, home included
✅ layout() sets the theme in <head>, before the first paint: the visitor's choice, else the device
✅ The theme button is in the common header, on every page
❌ No page forces a theme, no section keeps the other theme
```

---

## Why the lists are outside `<main>` (WCAG 1.3.1 + 2.4.1)

Landmark regions let a screen reader go straight to a part of the page:
- `<main>` = the content of this page
- `<nav>` = a list of links. A page has several, so each one has its own name

A list placed inside `<main>` comes back every time a visitor asks for the content.

---

## Adding a page to the documentation

```js
// In the file of its section, in site/docs/
page({
  file: 'components/my-component.html',
  title: 'My component',        // the tab title, in English
  sidebar,                      // or contents, or subNav: { name, items: [[page, name], …] }
  body: () => `<h1>…</h1>…`,    // <main> content only, every text through t(french, english)
});
```

A marketing page is added in `site/marketing/pages.js` (ADR-057, ADR-117).

---

## Rules for agents

```
✅ Use page() for every new page of the documentation
✅ Add its address to buildRobotsAndSitemap() in site/build.js
✅ Run tests/functional/sidebar.spec.js: one list at most, named, outside <main>
❌ Create an intermediate container to position the sidebar
❌ Duplicate the layout CSS in a .my-new-class .sidebar block
❌ Modify layout()'s structure without updating this rule and the Playwright tests
```
