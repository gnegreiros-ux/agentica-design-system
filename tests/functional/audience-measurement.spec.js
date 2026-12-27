// Opt-in audience measurement (site/analytics/README.md). The rules checked here are commitments made to
// visitors on privacy.html: nothing reaches Google before consent, declining is final.
//
// Measurement only runs on agentica.design, so the tests load that hostname and serve
// site/dist from disk. Google's script is replaced with an empty one: no test ever sends
// data to the real container.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIST = join(ROOT, 'site', 'dist');
const SITE = 'https://agentica.design';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };

async function serve(context) {
  const google = [];
  await context.route(`${SITE}/**`, route => {
    const { pathname } = new URL(route.request().url());
    const file = join(DIST, pathname.endsWith('/') ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ body: readFileSync(file), contentType: TYPES[extname(file)] || 'application/octet-stream' });
  });
  await context.route(/googletagmanager\.com|google-analytics\.com/, route => {
    google.push(route.request().url());
    return route.fulfill({ body: '', contentType: 'text/javascript' });
  });
  return google;
}

const bar = page => page.locator('.consent-bar');
const answer = (page, value) => bar(page).locator(`agtc-button[data-consent="${value}"]`).click();
const events = page => page.evaluate(() => (window.dataLayer || [])
  .filter(entry => entry.event)
  .map(({ event, event_params }) => ({ event, event_params })));
// Commands sent with gtag(), in order: [name, ...arguments].
const commands = page => page.evaluate(() => (window.dataLayer || []).filter(e => e.length !== undefined).map(e => Array.from(e)));

test.describe('Audience measurement — consent', () => {
  test('without an answer: the bar shows, nothing reaches Google, nothing is queued', async ({ page, context }) => {
    const google = await serve(context);
    await page.goto(`${SITE}/get-started.html`);
    await expect(bar(page)).toBeVisible();
    await page.locator('.theme-toggle').click();
    expect(google).toEqual([]);
    expect(await page.evaluate(() => window.dataLayer)).toBeUndefined();
  });

  test('accepting loads the container once, with advertising denied, and is remembered', async ({ page, context }) => {
    const google = await serve(context);
    await page.goto(`${SITE}/components/button.html?lang=fr&utm_source=test&email=a@b.co`);
    await answer(page, 'granted');
    await expect(bar(page)).toHaveCount(0);
    await expect.poll(() => google.length).toBe(1);
    expect(google[0]).toContain('id=GTM-T2RJBQQ8');

    // The order matters: anything set after 'js' misses the page view, which would then
    // carry the raw URL, here with an email address in it.
    expect((await commands(page)).slice(0, 3)).toEqual([
      ['consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
      }],
      ['set', {
        page_location: `${SITE}/components/button.html?utm_source=test`,
        page_referrer: '',
        user_properties: { site_language: 'fr', site_theme: 'light' },
      }],
      ['js', expect.anything()],
    ]);
    expect(await page.evaluate(() => window.dataLayer.find(e => e.page_section))).toEqual({ page_section: 'components' });

    await page.evaluate(() => { window.location.href = '/tokens/index.html'; });
    await page.waitForURL(`${SITE}/tokens/index.html`);
    await expect.poll(() => google.length).toBe(2);
    await expect(bar(page)).toHaveCount(0);
    // The previous page's address is sent too: its query string must not come along.
    expect((await commands(page))[1][1].page_referrer).toBe(`${SITE}/components/button.html`);
  });

  test('declining is remembered and never contacts Google', async ({ page, context }) => {
    const google = await serve(context);
    await page.goto(`${SITE}/index.html`);
    await answer(page, 'denied');
    await page.goto(`${SITE}/ia.html`);
    await page.waitForLoadState('load');
    await expect(bar(page)).toHaveCount(0);
    expect(google).toEqual([]);
  });

  test('withdrawing on privacy.html deletes the cookies and unloads the container', async ({ page, context }) => {
    const google = await serve(context);
    await page.goto(`${SITE}/privacy.html`);
    await answer(page, 'granted');
    await expect(page.locator('[data-consent-status="granted"]')).toBeVisible();
    await expect.poll(() => google.length).toBe(1);
    await page.evaluate(() => { document.cookie = '_ga=GA1.1.1.1; path=/; domain=.agentica.design'; document.cookie = '_ga_TEST=1; path=/'; });
    // The page reloads right after: keep what Google's tag would see when consent is denied.
    await page.evaluate(() => {
      const push = window.dataLayer.push.bind(window.dataLayer);
      window.dataLayer.push = entry => {
        if (entry[0] === 'consent') sessionStorage.setItem('switched-off', Object.keys(window).filter(key => key.startsWith('ga-disable-') && window[key] === true).join());
        return push(entry);
      };
    });

    await Promise.all([
      page.waitForEvent('load'),
      page.locator('[data-consent-control] agtc-button[data-consent="denied"]').click(),
    ]);
    await expect(page.locator('[data-consent-status="denied"]')).toBeVisible();
    expect(await page.evaluate(() => document.cookie)).not.toContain('_ga');
    expect(await page.evaluate(() => window.dataLayer)).toBeUndefined();
    expect(google).toHaveLength(1);
    // Without Google's off switch, the tag sends a last signal after the refusal.
    const { variable } = JSON.parse(readFileSync(join(ROOT, 'site', 'analytics', 'gtm-container.json'), 'utf8')).containerVersion;
    const id = variable.find(v => v.name === 'GA4 Measurement ID').parameter.find(p => p.key === 'value').value;
    expect(await page.evaluate(() => sessionStorage.getItem('switched-off'))).toBe(`ga-disable-${id}`);
  });

  test('Global Privacy Control counts as a refusal', async ({ page, context }) => {
    const google = await serve(context);
    await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true }));
    await page.goto(`${SITE}/privacy.html`);
    await expect(page.locator('[data-consent-status="denied"]')).toBeVisible();
    await expect(bar(page)).toHaveCount(0);
    expect(google).toEqual([]);
  });

  test('another host is never measured, even with a stored acceptance', async ({ page, context }) => {
    const google = await serve(context);
    await page.addInitScript(() => localStorage.setItem('agtc-consent-analytics', 'granted'));
    await page.goto('/get-started.html');
    await page.waitForLoadState('load');
    await expect(bar(page)).toHaveCount(0);
    expect(google).toEqual([]);
  });
});

test.describe('Audience measurement — events', () => {
  test.beforeEach(async ({ page, context }) => {
    await serve(context);
    await page.addInitScript(() => {
      localStorage.setItem('agtc-consent-analytics', 'granted');
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} } });
      // Links must not leave the page under test.
      document.addEventListener('click', e => { if (e.target.closest?.('a')) e.preventDefault(); }, true);
    });
  });

  test('copying the install command and another example are two events', async ({ page }) => {
    await page.goto(`${SITE}/get-started.html`);
    const block = text => page.locator('pre.code-block', { hasText: text }).first().locator('.code-copy');
    await block('npm install @agentica-ds').click();
    await block('data-theme').click();
    expect(await events(page)).toMatchObject([
      { event: 'install_copy', event_params: { code_language: 'bash' } },
      { event: 'code_copy', event_params: { code_language: 'html' } },
    ]);
  });

  test('a token search is sent once it settles; anything else never is', async ({ page }) => {
    await page.goto(`${SITE}/tokens/index.html`);
    const search = page.locator('#token-search input');
    await search.fill('someone@example.com');
    await page.waitForTimeout(2000);
    expect(await events(page)).toEqual([]);
    await search.fill('zzzz');
    await expect.poll(() => events(page), { timeout: 4000 }).toMatchObject([
      { event: 'token_search', event_params: { search_term: 'zzzz', results_count: 0 } },
    ]);
  });

  test('language, theme, resources and the AI brief', async ({ page }) => {
    await page.goto(`${SITE}/ai-brief.html`);
    await page.locator('.lang-switch button[data-lang="fr"]').click();
    await page.locator('.theme-toggle').click();
    await page.locator('.site-header').getByRole('link', { name: 'GitHub' }).click();
    await page.locator('.site-footer').getByRole('link', { name: 'Storybook' }).click();
    await page.locator('.footer-contact').click();
    await page.locator('#copy-brief-btn').click();
    expect(await events(page)).toMatchObject([
      { event: 'language_change' },
      { event: 'theme_change' },
      { event: 'resource_open', event_params: { resource: 'github', link_location: 'header' } },
      { event: 'resource_open', event_params: { resource: 'storybook', link_location: 'footer' } },
      { event: 'resource_open', event_params: { resource: 'contact', link_location: 'footer' } },
      { event: 'brief_copy' },
    ]);
    const shown = (await commands(page)).filter(([name]) => name === 'set').map(([, value]) => value.user_properties);
    expect(shown[1].site_language).toBe('fr');
    expect(shown[2].site_theme).not.toBe(shown[1].site_theme);
  });

  test('every event sent by the site is forwarded by the GTM container file', () => {
    // build.js holds the script of every page; the others belong to one page or one group.
    const source = ['build.js', 'docs/docs.js', 'docs/loom.js', 'marketing/marketing.js']
      .map(name => readFileSync(join(ROOT, 'site', name), 'utf8')).join('\n');
    const calls = source.match(/agtcTrack(\?\.)?\([^\n]*/g).flatMap(call => call.match(/'[a-z]+_[a-z]+'/g) || []);
    const sent = [...new Set(calls.map(name => name.slice(1, -1)))].sort();
    const container = JSON.parse(readFileSync(join(ROOT, 'site', 'analytics', 'gtm-container.json'), 'utf8')).containerVersion;
    const regex = container.trigger[0].customEventFilter[0].parameter.find(p => p.key === 'arg1').value;
    expect(regex.slice(2, -2).split('|').sort()).toEqual(sent);
  });
});

test.describe('Audience measurement — accessibility of the bar', () => {
  for (const theme of ['light', 'dark']) {
    test(`no WCAG 2.2 AA violation, ${theme}`, async ({ page, context }) => {
      await serve(context);
      await page.addInitScript(value => localStorage.setItem('agtc-theme', value), theme);
      await page.goto(`${SITE}/privacy.html`);
      await expect(bar(page)).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations).toEqual([]);
    });
  }

  test('keyboard: reached right after the skip link, never covers the focus', async ({ page, context }) => {
    await serve(context);
    await page.goto(`${SITE}/documentation.html`);
    await expect(bar(page)).toBeVisible();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement.closest('.consent-bar'))).toBe(true);

    await page.locator('.footer-col a').last().focus();
    // Polled: the page scrolls smoothly to the focused link.
    await expect.poll(() => page.evaluate(() => document.activeElement.getBoundingClientRect().bottom
      <= document.querySelector('.consent-bar').getBoundingClientRect().top)).toBe(true);
  });

  for (const [value, key] of [['denied', 'Enter'], ['granted', 'Space']]) {
    test(`keyboard: ${key} on the "${value}" button answers`, async ({ page, context }) => {
      await serve(context);
      await page.goto(`${SITE}/documentation.html`);
      await expect(bar(page)).toBeVisible();
      // Real Tab presses: agtc-button does not pass focus() on to its inner button, so
      // locator.press() would send the key to whatever had the focus before.
      const focused = () => page.evaluate(() => document.activeElement.dataset.consent);
      for (let i = 0; i < 4 && await focused() !== value; i++) await page.keyboard.press('Tab');
      expect(await focused()).toBe(value);

      await page.keyboard.press(key);
      await expect(bar(page)).toHaveCount(0);
      expect(await page.evaluate(() => localStorage.getItem('agtc-consent-analytics'))).toBe(value);
      expect(page.url()).toBe(`${SITE}/documentation.html`);
    });
  }
});
