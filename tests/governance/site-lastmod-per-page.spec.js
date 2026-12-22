// Guards site/build.js: a page's sitemap lastmod depends on its own content only.
// The hash is taken before dateModified is stamped; if the date leaks back into
// the hash, every page is re-dated by any commit touching the site sources.
import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIST = path.join(ROOT, 'site', 'dist');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'sitemap-lastmod.json'), 'utf8'));
const DATE = /"dateModified":"(\d{4}-\d{2}-\d{2})"/g;

test('every tracked page carries its manifest date and is hashed without it', () => {
  const pages = Object.entries(manifest);
  expect(pages.length).toBeGreaterThan(100);
  const wrong = [];
  for (const [rel, { hash, lastmod }] of pages) {
    const html = fs.readFileSync(path.join(DIST, rel), 'utf8');
    const dates = [...html.matchAll(DATE)].map(m => m[1]);
    const unstamped = html.replace(DATE, '"dateModified":"__DATE_MODIFIED__"');
    const actual = crypto.createHash('sha256').update(unstamped).digest('hex').slice(0, 16);
    if (dates.length !== 1 || dates[0] !== lastmod || actual !== hash) {
      wrong.push({ rel, dates, lastmod, hashMatches: actual === hash });
    }
  }
  expect(wrong).toEqual([]);
});
