import { test, expect } from '@playwright/test';
import { drawEverything } from './draw-everything.js';

// The marketing pages other than the home page (home.spec.js) and the documentation page
// (documentation.spec.js).
const PAGES = ['pourquoi', 'architecture', 'qualite', 'ia', 'get-started', 'resources', 'agents/index'];

test.describe('Marketing pages — visual regressions', () => {
  for (const name of PAGES) {
    for (const theme of ['light', 'dark']) {
      test(`${name} — ${theme}`, async ({ page }) => {
        await page.addInitScript(t => localStorage.setItem('agtc-theme', t), theme);
        await page.goto(`/${name}.html`);
        await page.waitForLoadState('networkidle');
        await drawEverything(page);
        await expect(page).toHaveScreenshot(`${name.replace('/', '-')}-${theme}.png`, { fullPage: true });
      });
    }
  }
});
