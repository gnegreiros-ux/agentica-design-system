import { test, expect } from '@playwright/test';
import { drawEverything } from './draw-everything.js';

test.describe('Home — visual regressions', () => {
  for (const theme of ['light', 'dark']) {
    test.describe(theme, () => {
      test.beforeEach(async ({ page }) => {
        // Set before the page loads: the drawings read their colors when they are built.
        await page.addInitScript(t => localStorage.setItem('agtc-theme', t), theme);
        await page.goto('/');
        await page.waitForLoadState('networkidle');
      });

      test('full page', async ({ page }) => {
        await drawEverything(page);
        await expect(page).toHaveScreenshot(`home-${theme}.png`, { fullPage: true });
      });

      test('hero above the fold', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await expect(page).toHaveScreenshot(`home-hero-${theme}.png`, {
          clip: { x: 0, y: 0, width: 1440, height: 900 },
        });
      });

      test('mobile 375px', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 });
        await drawEverything(page);
        await expect(page).toHaveScreenshot(`home-mobile-${theme}.png`, { fullPage: true });
      });
    });
  }
});
