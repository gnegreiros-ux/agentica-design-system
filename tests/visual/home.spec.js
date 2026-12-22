import { test, expect } from '@playwright/test';

// siteJS() forces the home page to dark: a light capture would freeze a state no visitor gets.
test.describe('Home — visual regressions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for lazy illustrations to potentially become visible
    await page.waitForLoadState('networkidle');
  });

  test('dark mode — full page', async ({ page }) => {
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    await expect(page).toHaveScreenshot('home-dark.png', { fullPage: true });
  });

  test('hero above-the-fold — dark', async ({ page }) => {
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page).toHaveScreenshot('home-hero-dark.png', {
      clip: { x: 0, y: 0, width: 1440, height: 900 },
    });
  });

  test('mobile 375px — dark', async ({ page }) => {
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(page).toHaveScreenshot('home-mobile-dark.png', { fullPage: true });
  });
});
