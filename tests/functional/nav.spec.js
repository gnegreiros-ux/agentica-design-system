import { test, expect } from '@playwright/test';

test.describe('Navigation — functional tests', () => {
  // --- Main menu ---

  test.describe('main menu', () => {
    for (const [url, entry, current] of [
      ['/pourquoi.html', 'Why', 'page'],
      ['/components/', 'Components', 'page'],
      ['/components/button.html', 'Components', 'true'],
      ['/decisions/adr-047.html', 'Decisions', 'true'],
    ]) {
      test(`${url} marks "${entry}"`, async ({ page }) => {
        await page.goto(url);
        const marked = page.locator('[data-main-nav] [aria-current]');
        await expect(marked).toHaveCount(1);
        await expect(marked).toHaveText(entry, { useInnerText: true });
        await expect(marked).toHaveAttribute('aria-current', current);
      });
    }
  });

  // --- Storybook and GitHub ---

  for (const url of ['/', '/get-started.html', '/components/button.html', '/decisions/']) {
    test(`${url} links to Storybook and GitHub from the header`, async ({ page }) => {
      await page.goto(url);
      const header = page.locator('.site-header');
      await expect(header.getByRole('link', { name: 'Storybook', exact: true })).toHaveAttribute('href', 'https://agentica.design/storybook/');
      await expect(header.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/gnegreiros-ux/agentica-design-system');
    });
  }

  // Getting started is an action: a button, never a tab (guidelines/components/top-nav.md).
  // The tools are not pages of the site: they stand further from it than the entries from each other.
  test('Get started is a button after the menu, and the tools stand apart', async ({ page }) => {
    await page.goto('/components/button.html');
    const nav = page.locator('[data-main-nav]');
    const start = nav.getByRole('link', { name: 'Get started', exact: true });
    await expect(start).toHaveAttribute('href', '../get-started.html');
    const colors = await start.evaluate(el => {
      const probe = document.createElement('i');
      probe.style.color = 'var(--agtc-component-top-nav-cta-background)';
      document.body.append(probe);
      return [getComputedStyle(el).backgroundColor, getComputedStyle(probe).color];
    });
    expect(colors[0]).toBe(colors[1]);
    const box = name => nav.getByRole('link', { name, exact: true }).boundingBox();
    const [last, button, tool] = [await box('Decisions'), await start.boundingBox(), await box('Storybook')];
    expect(button.x).toBeGreaterThan(last.x + last.width);
    expect(tool.x - (button.x + button.width)).toBeGreaterThanOrEqual(32);
  });

  test('the header fits on one line just above the width of the phone menu, in both languages', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 700 });
    for (const lang of ['fr', 'en']) {
      await page.goto(`/components/button.html?lang=${lang}`);
      const [brand, nav, theme] = await Promise.all(['.brand', '.site-nav', '.theme-toggle'].map(part => page.locator(`.site-header ${part}`).boundingBox()));
      expect(nav.x - (brand.x + brand.width)).toBeGreaterThanOrEqual(16);
      expect(theme.x + theme.width).toBeLessThanOrEqual(1024);
    }
  });

  // --- Mobile menu ---

  test.describe('mobile menu', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto('/');
    });

    test('closed by default, opens and closes with its button', async ({ page }) => {
      const button = page.locator('[data-menu-toggle]');
      const menu = page.locator('[data-main-nav]');
      await expect(menu).toBeHidden();

      await button.click();
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(menu).toBeVisible();

      await button.click();
      await expect(button).toHaveAttribute('aria-expanded', 'false');
      await expect(menu).toBeHidden();
    });

    test('Storybook and GitHub are written in full in the menu', async ({ page }) => {
      await page.locator('[data-menu-toggle]').click();
      for (const name of ['Storybook', 'GitHub']) {
        const box = await page.locator('[data-main-nav] .tool-name', { hasText: name }).boundingBox();
        expect(box.width).toBeGreaterThan(40);
      }
    });

    test('Escape closes it and gives the focus back to the button', async ({ page }) => {
      await page.locator('[data-menu-toggle]').click();
      await page.locator('[data-main-nav] a').first().focus();
      await page.keyboard.press('Escape');
      await expect(page.locator('[data-main-nav]')).toBeHidden();
      await expect(page.locator('[data-menu-toggle]')).toBeFocused();
    });

    test('the page behind is out of reach while it is open, even after a resize', async ({ page }) => {
      const behind = page.locator('main a').first();
      const reachable = () => behind.evaluate(link => !link.closest('[inert]'));
      await page.locator('[data-menu-toggle]').click();
      expect(await reachable()).toBe(false);

      await page.setViewportSize({ width: 1280, height: 800 });
      await expect.poll(reachable).toBe(true);
    });
  });

  // --- Theme (ADR-119) ---
  // Every page has the theme button, the home page included. The theme is set before
  // the first paint: a flash also made the contrast audit fail at random.

  test.describe('theme', () => {
    for (const url of ['/', '/documentation.html']) {
      for (const [source, chosen, device, expected] of [
        ['the choice of the visitor', 'light', 'dark', 'light'],
        ['the choice of the visitor', 'dark', 'light', 'dark'],
        ['the device', null, 'dark', 'dark'],
        ['the device', null, 'light', 'light'],
      ]) {
        test(`${url} is ${expected} from the first paint, from ${source}`, async ({ page }) => {
          await page.emulateMedia({ colorScheme: device });
          await page.addInitScript(theme => {
            if (theme) localStorage.setItem('agtc-theme', theme);
            window.painted = [];
            requestAnimationFrame(function note() {
              if (document.body) window.painted.push(document.documentElement.dataset.theme);
              requestAnimationFrame(note);
            });
          }, chosen);
          await page.goto(url);
          await expect(page.locator('html')).toHaveAttribute('data-theme', expected);
          await expect.poll(() => page.evaluate(() => window.painted.length)).toBeGreaterThan(0);
          expect(new Set(await page.evaluate(() => window.painted))).toEqual(new Set([expected]));
        });
      }
    }

    test('the button changes the theme and keeps it on the next page', async ({ page }) => {
      await page.goto('/');
      const button = page.locator('[data-theme-toggle]');
      await expect(button).toHaveAttribute('aria-pressed', 'false');

      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

      await page.goto('/documentation.html');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await page.locator('[data-theme-toggle]').click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    });
  });

  // --- Language ---

  test.describe('language', () => {
    test('the button leads to the other language and the next page keeps it', async ({ page }) => {
      await page.goto('/documentation.html');
      const button = page.locator('.lang-switch button');
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(button).toHaveText('Français'); // lang-audit-ignore: name of the language, in that language

      await button.click();
      await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
      await expect(button).toHaveText('English');
      await expect(button).toHaveAttribute('lang', 'en');
      expect(new URL(page.url()).searchParams.get('lang')).toBe('fr');

      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    });

    test('a link with ?lang=fr opens the page in French from the first paint', async ({ page }) => {
      await page.route('**/site.js', route => route.abort());
      await page.goto('/documentation?lang=fr'); // without .html: the test server redirects it and drops the query
      await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
      await expect(page.locator('[data-main-nav]')).toContainText('Pourquoi', { useInnerText: true });
    });
  });

  // --- Back-to-top button ---

  test.describe('back-to-top', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');
    });

    test('does not have the is-visible class at the top of the page', async ({ page }) => {
      // The JS handles visibility via .is-visible (threshold = innerHeight)
      const btn = page.locator('[data-back-to-top]');
      await expect(btn).not.toHaveClass(/is-visible/);
    });

    test('gets the is-visible class after scrolling (> innerHeight)', async ({ page }) => {
      await page.evaluate(() => window.scrollBy(0, window.innerHeight + 50));
      await page.waitForTimeout(400);
      await expect(page.locator('[data-back-to-top]')).toHaveClass(/is-visible/);
    });

    test('never covers a link of the footer', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await expect(page.locator('[data-back-to-top]')).toHaveClass(/is-visible/);
      // The page scrolls smoothly: wait for the end, then measure both at the same moment.
      await expect.poll(() => page.evaluate(() => Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight)).toBe(true);
      const [button, footer] = await page.evaluate(() => ['[data-back-to-top]', '.site-footer'].map(name => document.querySelector(name).getBoundingClientRect().toJSON()));
      expect(button.bottom).toBeLessThanOrEqual(footer.top);
    });
  });
});
