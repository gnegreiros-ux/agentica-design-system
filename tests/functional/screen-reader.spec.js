import { test, expect } from '@playwright/test';

// What the pages hand to a screen reader. These tests cannot hear: they keep the markup that was
// checked in Safari on iOS (governance/instructions/screen-reader-verification.md).

const PAGES = ['/', '/get-started', '/architecture', '/tokens/', '/foundations/color', '/components/button', '/components/icon', '/decisions/adr-117'];

for (const path of PAGES) {
  test(`${path} — names are whole and drawn examples say what they show`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState('networkidle');

    const cut = await page.locator('code:has(wbr):not([data-whole])').allTextContents();
    expect(cut, 'a name that may break needs data-whole').toEqual([]);

    // An example made only of drawings, or of an inert component, needs a hidden sentence.
    const silent = await page.locator('table.rules td > div').evaluateAll(cells => cells
      .filter(cell => !cell.innerText.trim() && !cell.querySelector('agtc-checkbox, agtc-toggle, agtc-input, agtc-icon[label]'))
      .map(cell => cell.innerHTML.slice(0, 80)));
    expect(silent).toEqual([]);
  });
}

// role="text" is what Safari needs and what no other browser knows: see site.js.
for (const [vendor, expected] of [['Apple Computer, Inc.', 'text'], ['Google Inc.', null]]) {
  test(`names kept whole get role="text" in Safari only — ${vendor}`, async ({ page }) => {
    await page.addInitScript(value => Object.defineProperty(navigator, 'vendor', { get: () => value }), vendor);
    for (const path of PAGES) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const roles = await page.locator('[data-whole]').evaluateAll(all => all.map(element => element.getAttribute('role')));
      expect(roles.filter(role => role !== expected), path).toEqual([]);
    }
  });
}

test('the page title follows the language', async ({ page }) => {
  await page.goto('/components/button?lang=fr');
  await expect(page).toHaveTitle('Bouton — Agentica'); // lang-audit-ignore: the French title is what is tested
  await page.locator('.lang-switch button:visible').click();
  await expect(page).toHaveTitle('Button — Agentica');
  await page.goto('/?lang=fr');
  await expect(page).toHaveTitle(/^Agentica — Un système de design/); // lang-audit-ignore: the French title is what is tested
});

// The new name is read right after the change: the name of a language, alone, sounded like the language of the page.
test('the language button says where it leads, in that language', async ({ page }) => {
  await page.goto('/get-started');
  const button = page.locator('.lang-switch button');
  await expect(button).toHaveAccessibleName('Lire en français'); // lang-audit-ignore: name of the button, in the language it leads to
  await expect(button).toHaveAttribute('lang', 'fr');
  await button.click();
  await expect(button).toHaveAccessibleName('Read in English');
  await expect(button).toHaveAttribute('lang', 'en');
  await expect(button).toHaveText('English');
});

test('Get started: the number of a step is text, not decoration', async ({ page }) => {
  await page.goto('/get-started');
  await expect(page.locator('#designers .steps h3 .lang-en')).toHaveText(['1. Duplicate', '2. Enable', '3. Choose the context and the theme', '4. Place a component']);
  await expect(page.locator('#developers .steps h3 .lang-en')).toHaveText(['1. Install', '2. Load', '3. Choose the context and the theme', '4. Write']);
});

test('Button: the verdict comes before its example', async ({ page }) => {
  await page.goto('/components/button');
  const first = await page.locator('.do > div').evaluateAll(all => all.map(el => el.firstElementChild.tagName));
  expect(new Set(first)).toEqual(new Set(['H3']));
});

test('Documentation: the search says its result once, when the typing stops', async ({ page }) => {
  await page.goto('/documentation');
  const status = page.locator('#find-status');
  await page.locator('#find input').pressSequentially('button', { delay: 30 });
  await expect(status).toHaveText(/^\d+ pages? found$/);
  await page.locator('#find input').fill('');
  await expect(status).toHaveText('');
});

// aria-pressed is read when a button is reached, not when it changes. One region says the change, and no other one:
// two regions that change together may hide each other.
const CHANGES = [
  ['the theme', '/', '[data-theme-toggle]', 'Dark theme on'],
  ['the theme, on a page that redraws its colors', '/foundations/color', '[data-theme-toggle]', 'Dark theme on'],
  ['the theme, on a page that measures again', '/qualite', '[data-theme-toggle]', 'Dark theme on'],
  ['the language', '/', '.lang-switch button', 'La page est maintenant en français'], // lang-audit-ignore: French announcement under test
  ['a color step', '/foundations/color', '[data-step="teal-9"]:visible', /^Teal 9: \d+ intentions? shown$/],
  ['a gray', '/qualite', '.grays button:first-of-type', /^[\d.]+ to 1\. The check fails\.$/],
  ['a decision', '/components/button', '[data-decision][aria-pressed="false"]', /^Decision \d{3} selected$/],
];
for (const [name, path, button, expected] of CHANGES) {
  test(`${name}: the change is said once, then the text goes away`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => {
      window.spoken = [];
      for (const region of document.querySelectorAll('[role="status"], [aria-live]')) {
        new MutationObserver(() => { if (region.textContent.trim()) window.spoken.push(region.textContent.trim()); })
          .observe(region, { childList: true, characterData: true, subtree: true });
      }
    });

    await page.locator(button).first().focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#site-status')).toHaveText(expected);
    await expect(page.locator('#site-status')).toHaveText('', { timeout: 5000 });
    expect(await page.evaluate(() => window.spoken)).toHaveLength(1);
  });
}
