import { test, expect } from '@playwright/test';
import { drawEverything } from '../draw-everything.js';

test.describe('Button component — visual regressions', () => {
  for (const theme of ['light', 'dark']) {
    test(`page button — ${theme}`, async ({ page }) => {
      // Set before the page loads: the drawings read their colors when they are built.
      await page.addInitScript(t => localStorage.setItem('agtc-theme', t), theme);
      await page.goto('/components/button.html');
      await page.waitForLoadState('networkidle');
      await drawEverything(page);
      await expect(page).toHaveScreenshot(`button-page-${theme}.png`, { fullPage: true });
    });
  }
});
