import { test, expect } from '@playwright/test';

// The lists of the documentation (governance/rules/layout-pattern.md): the pages of a section
// on the side, the parts of a long page on the side, or the pages of a section above a page
// that needs the width. One list at most on a page.
const LISTS = '.sidebar, .contents, .sub-nav';

const PAGES = [
  // page, its list, the entry of the open page
  ['/components/button.html', '.sidebar', 'Button'],
  ['/pipelines/quality-gate.html', '.sidebar', 'Quality orchestrator'],
  ['/decisions/adr-047.html', '.contents'],
  ['/changelog.html', '.contents'],
  ['/foundations/index.html', '.sub-nav'], // the overview is the entry of the main menu
  ['/foundations/color.html', '.sub-nav', 'Color'],
];

test.describe('Documentation lists — functional tests', () => {
  for (const [url, list, current] of PAGES) {
    test(`${url} — one list${current ? ', and it marks the open page' : ''}`, async ({ page }) => {
      await page.goto(url);
      await expect(page.locator(LISTS)).toHaveCount(1);
      await expect(page.locator(list)).toBeVisible();
      const marked = page.locator(`${list} [aria-current="page"]`);
      await expect(marked).toHaveCount(current ? 1 : 0);
      if (current) await expect(marked).toHaveText(current, { useInnerText: true });
    });
  }

  test('no list on the marketing pages, nor on the lists of components and decisions', async ({ page }) => {
    for (const url of ['/', '/documentation.html', '/components/index.html', '/decisions/index.html']) {
      await page.goto(url);
      await expect(page.locator(LISTS), url).toHaveCount(0);
    }
  });

  // --- Landmarks ---

  test('the list is a named navigation, outside <main>', async ({ page }) => {
    for (const [url, list] of PAGES) {
      await page.goto(url);
      await expect(page.locator(`main ${list}`), url).toHaveCount(0);
      const [tag, name] = await page.locator(list).evaluate(element =>
        [element.tagName, document.getElementById(element.getAttribute('aria-labelledby'))?.textContent.trim()]);
      expect(tag, url).toBe('NAV');
      expect(name, url).toBeTruthy();
    }
  });

  // --- Navigation ---

  test('the side list opens another component', async ({ page }) => {
    await page.goto('/components/button.html');
    await page.locator('.sidebar a[href*="badge"]').click();
    await expect(page).toHaveURL(/components\/badge/);
    await expect(page.locator('.sidebar [aria-current="page"]')).toHaveText('Badge', { useInnerText: true });
  });

  test('the list above the page opens another foundation', async ({ page }) => {
    await page.goto('/foundations/index.html');
    await page.locator('.sub-nav a[href*="spacing"]').click();
    await expect(page).toHaveURL(/foundations\/spacing/);
  });

  test('every part named in the side list exists on the page', async ({ page }) => {
    for (const url of ['/decisions/adr-047.html', '/decisions/adr-120.html', '/changelog.html', '/ai-brief.html', '/privacy.html', '/audit.html', '/continuite.html']) {
      await page.goto(url);
      const parts = await page.locator('.contents a').evaluateAll(links => links.map(link => link.getAttribute('href')));
      expect(parts.length, url).toBeGreaterThan(0);
      // The oldest versions of the changelog are on a second page.
      for (const [target, id] of parts.map(part => part.split('#'))) {
        if (target) await page.goto(`/${target}`);
        await expect(page.locator(`[id="${id}"]`), `${url} → ${target}#${id}`).toHaveCount(1);
      }
    }
  });

  // --- Layout ---

  test('the content is beside the side list on a wide screen', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    for (const [url, list] of [['/components/button.html', '.sidebar'], ['/decisions/adr-047.html', '.contents']]) {
      await page.goto(url);
      const side = await page.locator(list).boundingBox();
      const content = await page.locator('main.content').boundingBox();
      expect(content.x, url).toBeGreaterThanOrEqual(side.x + side.width);
    }
  });

  test.describe('on a phone', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto('/components/button.html');
    });

    test('the list opens from its button and takes the focus', async ({ page }) => {
      const button = page.locator('.sidebar-toggle');
      await expect(page.locator('.sidebar')).toBeHidden();
      await button.click();
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('.sidebar')).toBeVisible();
      await expect(page.locator('.sidebar [aria-current="page"]')).toBeFocused();
    });

    test('Escape closes it and gives the focus back to the button', async ({ page }) => {
      await page.locator('.sidebar-toggle').click();
      await expect(page.locator('.sidebar [aria-current="page"]')).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(page.locator('.sidebar')).toBeHidden();
      await expect(page.locator('.sidebar-toggle')).toBeFocused();
    });

    // A very short transition is still one: Safari and Firefox then refuse the focus. Chromium does not show the defect.
    test('with reduced motion, nothing is in transition', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const selector of ['main p', '.sidebar', '.sidebar a']) {
        await expect(page.locator(selector).first()).toHaveCSS('transition-duration', '0s');
      }
    });

    test('it closes when the focus leaves it', async ({ page }) => {
      await page.locator('.sidebar-toggle').click();
      await page.locator('.sidebar a').last().focus();
      await page.keyboard.press('Tab');
      await expect(page.locator('.sidebar')).toBeHidden();
    });
  });
});
