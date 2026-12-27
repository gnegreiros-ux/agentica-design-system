# Checklist — Site update

> Run in order before every commit touching `site/`, `tokens/`, `guidelines/`, or `decisions/`.
> **Type:** instruction
> **Logical path:** governance/instructions/site-checklist.md
> **Author:** Guilherme Negreiros
> **Relations:** site/build.js, governance/instructions/session-spec.md, decisions/ADR-069-migration-suivi-projet-github-projects.md

---

## 1. Tokens

- [ ] Every new primitive value has `$value`, `$type`, `$description`
- [ ] Semantic tokens reference primitives via `{primitive.X.Y}` — never a hardcoded value
- [ ] No `--ds-` prefix — only `--agtc-`
- [ ] An ADR created if the decision is architectural (new font, new library, new system)

---

## 2. Site build

```bash
cd site && node build.js
```

- [ ] The build completes without error
- [ ] The page counter in the console output grew by the number of pages added
- [ ] Verify the actual count: `find site/dist -name "*.html" | wc -l`

---

## 3. New pages or sections

For every new page of the documentation (`site/docs/`, see `governance/rules/layout-pattern.md`):

- [ ] Component: added to `COMPONENT_PAGES` in `site/build.js`, its texts and examples in `components-data.js`,
      its French reference in `components-reference.json` (a missing one stops the build)
- [ ] Pipeline: its rule in `.claude/skills/pipelines/`, its summary in `pipelines-data.js`
- [ ] Decision: a short title, in French and in English, in `site/shared/decision-titles.json`
- [ ] Any other page: written with `page()`, its address added to `buildRobotsAndSitemap()`
- [ ] Every text goes through `t(french, english)`

---

## 4. Content

- [ ] No UI emoji — only Lucide icons via `icon('name', size)`
- [ ] No mention of "Inter" — the font is Atkinson Hyperlegible
- [ ] Values, counts and token names are read from the system, never typed

---

## 5. Links

Test at least one page per depth level:

- [ ] Root page (`index.html`) — links without `../`
- [ ] Foundation page (`foundations/*.html`) — links above the page with `../`
- [ ] Component page (`components/*.html`) — sidebar links with `../`
- [ ] Decision page (`decisions/*.html`) — links to the linked decisions

Sign of broken links: a doubled path like `foundations/foundations/color.html`.

---

## 6. Project tracking

- [ ] Undertaking reflected in GitHub Projects (status, domain) — see ADR-069, no log file in the repo

---

## 7. session-spec.md

Update if any of the following has changed:

- [ ] New semantic token → add to "Semantic tokens — quick reference"
- [ ] New component → add to "Component inventory"
- [ ] New ADR → add to "Active architectural decisions"
- [ ] Stack change → update "System identity"

---

## 8. Commit

```bash
git status          # check staged files
git add <files>
git commit -m "type(scope): description"
git push origin main
```

- [ ] Conventional Commits convention respected (`feat`, `fix`, `token`, `docs`, `ci`, `chore`...)
- [ ] No files from outside the repo accidentally included

---

## 9. CI

```bash
# Check via the GitHub API
curl -s "https://api.github.com/repos/gnegreiros-ux/agentica-design-system/actions/runs?per_page=1" \
  | python3 -c "import json,sys; r=json.load(sys.stdin)['workflow_runs'][0]; print(r['head_sha'][:7], r['status'], r['conclusion'] or 'in progress')"
```

- [ ] CI `completed success` on the right SHA
- [ ] If failed: check that `npm ci` is present in the workflow, check build errors

---

## 10. Deployed site

Check at least these URLs after deployment:

- [ ] `https://gnegreiros-ux.github.io/agentica-design-system/` — home page
- [ ] `https://gnegreiros-ux.github.io/agentica-design-system/foundations/color.html` — foundation
- [ ] `https://gnegreiros-ux.github.io/agentica-design-system/components/button.html` — component
- [ ] Any new page added in this session

Sign of success: sidebar shows 4 foundations, 3 components, no doubled-path links.
