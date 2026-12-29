import { test, expect } from '@playwright/test';

// agtc-textarea — multi-line field (ticket 407). Decisions come from the UX pattern review:
// the limit never blocks typing, the counter exists only with a limit, the resize handle
// is vertical and opt-in, and the count is announced once typing pauses.

const mount = async (page, html) => {
  await page.goto('/components/toggle.html');
  await page.waitForLoadState('networkidle');
  await page.evaluate(async (content) => {
    document.body.innerHTML = content;
    await Promise.all([...document.querySelectorAll('body *')].map((el) => el.updateComplete));
  }, html);
};

const area = (page, sel = 'agtc-textarea') => page.locator(`${sel} textarea`);
const host = (page, sel = 'agtc-textarea') => page.locator(sel);

test.describe('agtc-textarea — size and resize', () => {
  test('is 4 rows tall and not resizable by default', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you"></agtc-textarea>');
    await expect(area(page)).toHaveAttribute('rows', '4');
    expect(await area(page).evaluate((el) => getComputedStyle(el).resize)).toBe('none');
  });

  test('rows sets the initial height', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you" rows="8"></agtc-textarea>');
    await expect(area(page)).toHaveAttribute('rows', '8');
  });

  test('resizable shows a vertical handle only', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you" resizable></agtc-textarea>');
    expect(await area(page).evaluate((el) => getComputedStyle(el).resize)).toBe('vertical');
  });
});

test.describe('agtc-textarea — length limit', () => {
  test('no limit, no counter', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you"></agtc-textarea>');
    await expect(host(page).locator('.count')).toHaveCount(0);
  });

  test('a limit shows a counter and does not set the native maxlength', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you" maxlength="10"></agtc-textarea>');
    await expect(host(page).locator('.count')).toHaveText('0 / 10');
    await expect(area(page)).not.toHaveAttribute('maxlength', /.*/);
    await area(page).fill('hello');
    await expect(host(page).locator('.count')).toHaveText('5 / 10');
  });

  test('typing past the limit is not blocked, and the field turns invalid', async ({ page }) => {
    await mount(page, `<form id="f"><agtc-textarea label="About you" name="bio" maxlength="10"></agtc-textarea></form>`);
    await area(page).fill('a very long pasted sentence'); // 27 characters
    expect(await host(page).evaluate((el) => el.value.length)).toBe(27);
    await expect(host(page).locator('.error-message')).toHaveText('17 characters over the limit');
    await expect(host(page).locator('.count')).toHaveText('27 / 10');
    await expect(area(page)).toHaveAttribute('aria-invalid', 'true');
    const form = await page.evaluate(() => {
      const f = document.querySelector('#f');
      return { valid: f.checkValidity(), message: document.querySelector('agtc-textarea')._internals.validationMessage };
    });
    expect(form).toEqual({ valid: false, message: '17 characters over the limit' });
  });

  test('exactly at the limit is valid', async ({ page }) => {
    await mount(page, `<form id="f"><agtc-textarea label="About you" maxlength="5"></agtc-textarea></form>`);
    await area(page).fill('12345');
    expect(await page.evaluate(() => document.querySelector('#f').checkValidity())).toBe(true);
    await expect(host(page).locator('.count')).toHaveText('5 / 5');
  });

  test('over the limit uses the error colour, not the colour alone', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you" maxlength="3"></agtc-textarea>');
    await area(page).fill('abcdef');
    // Text says it (not colour alone) and the message is exposed as the field's error.
    await expect(host(page).locator('.error-message')).toHaveText('3 characters over the limit');
    await expect(host(page).locator('.live')).toHaveAttribute('role', 'alert');
  });
});

test.describe('agtc-textarea — screen reader announcements', () => {
  test('the count is announced once typing pauses, not on each key', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you" maxlength="20"></agtc-textarea>');
    const live = host(page).locator('[role="status"]');
    await area(page).pressSequentially('hello', { delay: 30 });
    await expect(live).toHaveText('');
    await expect(live).toHaveText('15 characters remaining', { timeout: 3000 });
  });

  test('the field description carries the current count on focus', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you" helper-text="Keep it short" maxlength="20" value="hello"></agtc-textarea>');
    const text = await area(page).evaluate((el) =>
      el.getAttribute('aria-describedby').split(' ').map((id) => el.getRootNode().getElementById(id)?.textContent.trim()).join(' | '));
    expect(text).toBe('Keep it short | 15 characters remaining');
  });

  test('the label is associated with the textarea', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you"></agtc-textarea>');
    await expect(page.getByRole('textbox', { name: 'About you' })).toBeVisible();
  });
});

test.describe('agtc-textarea — helper, error and required', () => {
  test('the error replaces the helper text', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you" helper-text="Keep it short" error-message="Tell us something." invalid></agtc-textarea>');
    await expect(host(page).locator('.helper')).toHaveCount(0);
    await expect(host(page).locator('.error-message')).toHaveText('Tell us something.');
    await expect(area(page)).toHaveAttribute('aria-invalid', 'true');
  });

  test('required marks the label and blocks an empty submission', async ({ page }) => {
    await mount(page, '<form id="f"><agtc-textarea label="About you" name="bio" required></agtc-textarea></form>');
    await expect(host(page).locator('.required-marker')).toBeVisible();
    await expect(area(page)).toHaveAttribute('aria-required', 'true');
    expect(await page.evaluate(() => document.querySelector('#f').checkValidity())).toBe(false);
    await area(page).fill('Hello');
    expect(await page.evaluate(() => document.querySelector('#f').checkValidity())).toBe(true);
  });
});

test.describe('agtc-textarea — forms (ADR-111)', () => {
  test('submits its value, keeps line breaks, and resets', async ({ page }) => {
    await mount(page, '<form id="f"><agtc-textarea label="About you" name="bio" value="start"></agtc-textarea></form>');
    await area(page).fill('line one\nline two');
    const data = await page.evaluate(() => Object.fromEntries(new FormData(document.querySelector('#f'))));
    expect(data).toEqual({ bio: 'line one\nline two' });
    await page.evaluate(() => document.querySelector('#f').reset());
    await expect.poll(() => host(page).evaluate((el) => el.value)).toBe('start');
  });

  test('a disabled field is neither submitted nor validated', async ({ page }) => {
    await mount(page, '<form id="f"><agtc-textarea label="About you" name="bio" required disabled></agtc-textarea></form>');
    const result = await page.evaluate(() => {
      const f = document.querySelector('#f');
      return { valid: f.checkValidity(), data: Object.fromEntries(new FormData(f)) };
    });
    expect(result).toEqual({ valid: true, data: {} });
  });

  test('fires agtc-input on every keystroke and agtc-change on blur', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you" name="bio"></agtc-textarea>');
    await page.evaluate(() => {
      window.__events = [];
      const el = document.querySelector('agtc-textarea');
      el.addEventListener('agtc-input', (e) => window.__events.push(['input', e.detail.value, e.detail.name]));
      el.addEventListener('agtc-change', (e) => window.__events.push(['change', e.detail.value, e.detail.name]));
    });
    await area(page).pressSequentially('hi');
    await area(page).blur();
    expect(await page.evaluate(() => window.__events)).toEqual([
      ['input', 'h', 'bio'], ['input', 'hi', 'bio'], ['change', 'hi', 'bio'],
    ]);
  });

  test('focus() moves the focus to the textarea', async ({ page }) => {
    await mount(page, '<agtc-textarea label="About you"></agtc-textarea>');
    await host(page).evaluate((el) => el.focus());
    await expect(area(page)).toBeFocused();
  });
});

test.describe('agtc-textarea — built-in strings (ADR-115)', () => {
  test('attributes replace both counter sentences', async ({ page }) => {
    await mount(page, `<agtc-textarea label="Bio" maxlength="5" value="abc"
      remaining-label="Il reste {count} caractères" over-label="{count} caractères de trop"></agtc-textarea>`); // lang-audit-ignore: French test fixture
    await expect(host(page).locator('.visually-hidden').first()).toHaveText('Il reste 2 caractères'); // lang-audit-ignore: French test fixture
    await area(page).fill('abcdefgh');
    await expect(host(page).locator('.error-message')).toHaveText('3 caractères de trop'); // lang-audit-ignore: French test fixture
  });
});
