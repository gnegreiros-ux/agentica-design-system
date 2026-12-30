import { test, expect } from '@playwright/test';
import { drawEverything } from '../draw-everything.js';

// Visual regressions for every component page (except button.html, already covered)
const PAGES = [
  'badge', 'banner', 'card', 'checkbox', 'code-block',
  'icon', 'input', 'textarea', 'select', 'link', 'radio', 'segmented',
  'table', 'tabs', 'toggle',
];

for (const name of PAGES) {
  test.describe(`${name} — visual regressions`, () => {
    for (const theme of ['light', 'dark']) {
      test(`page ${name} — ${theme}`, async ({ page }) => {
        // Set before the page loads: the drawings read their colors when they are built.
        await page.addInitScript(t => localStorage.setItem('agtc-theme', t), theme);
        await page.goto(`/components/${name}.html`);
        await page.waitForLoadState('networkidle');
        await drawEverything(page);
        await expect(page).toHaveScreenshot(`${name}-${theme}.png`, { fullPage: true });
      });
    }
  });
}
