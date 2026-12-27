import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// English-only content policy (ADR-070/071/075). scripts/audit-language.js catches
// French text left untranslated in source files, but it cannot catch a different bug
// class: a page that IS correctly bilingual by design, where one data cell (a table
// row, a nav link) is hardcoded as a single string instead of a lang-fr/lang-en pair
// — so it never toggles and stays visibly French even with data-lang="en". That bug
// is only visible by actually rendering the page (see the `ia.html` nav link and the
// get-started.html Framework Integration table, both fixed 2026-07-18 this way — a
// text-content scan alone would never have flagged them, since French prose is
// expected to exist somewhere on those pages).
//
// This spec renders every generated page with data-lang="en" and reads the VISIBLE
// text only (innerText, not textContent — innerText excludes anything hidden by the
// site's `html[data-lang="en"] .lang-fr{display:none}` CSS rule, textContent would not).

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../../site/dist');

// Same curated word list as scripts/audit-language.js — kept in sync by hand, see
// that file's comment for why these specific words (no plausible English collision).
const STOPWORD_RE = /\b(?:être|où|équipe|système|chemin|aucun|aucune|jamais|doivent|également|vérifier|toujours|avec|dans|sont|cette|ces)\b/;
const ACCENT_RE = /[àâäéèêëïîôöùûüçÀÂÄÉÈÊËÏÎÔÖÙÛÜÇœŒ]/;

function listPages(dir, base = '') {
  const pages = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      pages.push(...listPages(path.join(dir, entry.name), rel));
    } else if (entry.name.endsWith('.html')) {
      pages.push(rel);
    }
  }
  return pages;
}

const pages = fs.existsSync(DIST) ? listPages(DIST) : [];

// Content that IS French by design and correctly renders regardless of data-lang:
// a verbatim historical quote, a literal field-label/filename being documented, a
// bilingual inline code comment, a font glyph specimen. Narrow on purpose (page +
// distinguishing substring) so a real regression on the same page still gets caught.
// An HTML-comment marker (the source-file `lang-audit-ignore` convention used by
// scripts/audit-language.js) doesn't work here — comments never reach innerText.
const KNOWN_EXCEPTIONS = {
  'changelog.html': ['Domaine'], // quoting the literal GitHub Projects custom field name
  'changelog-archive.html': ['Domaine'],
  'decisions/adr-030.html': ['Densité'], // historical bug quote (the bug this ADR fixed)
  'decisions/adr-055.html': ['Copié', 'critères'], // quoting the site's bilingual UI strings
  'decisions/adr-071.html': ['Décideurs', 'Mon intention', 'francophones', 'seulement en anglais'], // literal field-label quote + verbatim human quote
  'decisions/adr-075.html': ['notre-demarche', 'synthèse', 'Synthèse'], // documenting the pre-rename French filenames (ADR-075)
  'foundations/typography.html': ['Æ Ç É'], // Atkinson Hyperlegible glyph specimen — intentional
  // The 9 entries below all quote the literal GitHub Projects Status field value
  // "Terminé" (ADR-069's Status options are French: Backlog/En cours/Terminé/etc.) —
  // each already has a `lang-audit-ignore` HTML comment for scripts/audit-language.js,
  // which doesn't help here since comments never reach innerText (see file header).
  'decisions/adr-081.html': ['Terminé'],
  'decisions/adr-082.html': ['Terminé'],
  'decisions/adr-083.html': ['Terminé'],
  'decisions/adr-084.html': ['Terminé'],
  'decisions/adr-085.html': ['Terminé'],
  'decisions/adr-086.html': ['Terminé'],
  'decisions/adr-087.html': ['Terminé'],
  'decisions/adr-088.html': ['Terminé'],
  'decisions/adr-089.html': ['Terminé'],
};

test.describe('Language — English rendering has no French leftovers', () => {
  test.skip(pages.length === 0, 'site/dist not built — run node site/build.js first');

  for (const pagePath of pages) {
    test(`${pagePath} — clean in English mode`, async ({ page }) => {
      await page.goto(`/${pagePath}?lang=en`);
      await page.waitForLoadState('networkidle');

      const visibleText = await page.evaluate(() => {
        // The language button is written in the language it leads to, by design.
        document.querySelector('.lang-switch').remove();
        return document.body.innerText;
      });
      const exceptions = KNOWN_EXCEPTIONS[pagePath] || [];
      const hits = [];
      visibleText.split('\n').forEach((line, idx) => {
        if (exceptions.some(ex => line.includes(ex))) return;
        const match = line.match(ACCENT_RE) || line.match(STOPWORD_RE);
        if (match) hits.push(`  line ${idx + 1}: "${match[0]}" in "${line.trim().slice(0, 100)}"`);
      });

      expect(hits, `French content visible in ${pagePath} with data-lang=en:\n${hits.join('\n')}`).toEqual([]);
    });
  }
});

test.describe('Language — the choice follows the visit', () => {
  // Addresses without .html: the test server drops ?lang= when it redirects.
  const language = page => page.evaluate(() => document.documentElement.lang);

  test('a shared French link keeps the next pages in French', async ({ page }) => {
    await page.goto('/?lang=fr');
    await page.locator('.site-nav a[href*="tokens"]').click();
    await expect(page).toHaveURL(/tokens/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  });

  test('without a choice, the site opens in English', async ({ page }) => {
    await page.goto('/?lang=xx');
    expect(await language(page)).toBe('en');
    await page.goto('/privacy');
    expect(await language(page)).toBe('en');
  });

  test('a French colon never starts a line', async ({ page }) => {
    for (const url of ['/changelog', '/foundations/color', '/components/button']) {
      await page.goto(`${url}?lang=fr`);
      expect(await language(page), url).toBe('fr');
      const loose = await page.evaluate(() => (document.querySelector('main').innerText.match(/.{0,20} [:;?!»](?=\s|$)/gm) || []));
      expect(loose, url).toEqual([]);
    }
  });
});
