import { test, expect } from '@playwright/test';
import { drawEverything } from './draw-everything.js';

test.describe('Documentation — visual regressions', () => {
  // Set before the page loads: the drawings and the color steps read the theme when they are built.
  for (const theme of ['light', 'dark']) {
    test(`page documentation — ${theme}`, async ({ page }) => {
      await page.addInitScript(t => localStorage.setItem('agtc-theme', t), theme);
      await page.goto('/documentation.html');
      await page.waitForLoadState('networkidle');
      await drawEverything(page);
      await expect(page).toHaveScreenshot(`documentation-${theme}.png`, { fullPage: true });
    });

    test(`foundations/color — ${theme}`, async ({ page }) => {
      await page.addInitScript(t => localStorage.setItem('agtc-theme', t), theme);
      await page.goto('/foundations/color.html');
      await page.waitForLoadState('networkidle');
      await drawEverything(page);
      await expect(page).toHaveScreenshot(`foundations-color-${theme}.png`, { fullPage: true });
    });

    test(`foundations/typography — ${theme}`, async ({ page }) => {
      await page.addInitScript(t => localStorage.setItem('agtc-theme', t), theme);
      await page.goto('/foundations/typography.html');
      await page.waitForLoadState('networkidle');
      await drawEverything(page);
      await expect(page).toHaveScreenshot(`foundations-typography-${theme}.png`, { fullPage: true });
    });

    test(`foundations/spacing — ${theme}`, async ({ page }) => {
      await page.addInitScript(t => localStorage.setItem('agtc-theme', t), theme);
      await page.goto('/foundations/spacing.html');
      await page.waitForLoadState('networkidle');
      await drawEverything(page);
      await expect(page).toHaveScreenshot(`foundations-spacing-${theme}.png`, { fullPage: true });
    });
  }
});
