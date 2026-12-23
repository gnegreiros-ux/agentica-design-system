// ADR-111 — form-associated controls, exercised in a real <form>.
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/components/toggle.html');
  await page.waitForLoadState('networkidle');
  await page.evaluate(async () => {
    document.body.innerHTML = `
      <form id="f">
        <agtc-input label="Full name" name="fullname" value="Ada" required></agtc-input>
        <agtc-checkbox label="Terms" name="terms" required></agtc-checkbox>
        <agtc-toggle label="Alerts" name="alerts"></agtc-toggle>
        <agtc-radio-group label="Plan" name="plan" required>
          <agtc-radio value="monthly" label="Monthly"></agtc-radio>
          <agtc-radio value="yearly" label="Yearly"></agtc-radio>
        </agtc-radio-group>
        <fieldset id="set">
          <agtc-input label="City" name="city" value="Quebec"></agtc-input>
          <agtc-checkbox label="News" name="news" checked></agtc-checkbox>
        </fieldset>
        <agtc-button type="submit">Send</agtc-button>
        <agtc-button type="reset" variant="secondary">Reset</agtc-button>
      </form>`;
    window.submits = [];
    document.querySelector('#f').addEventListener('submit', (e) => {
      e.preventDefault();
      window.submits.push([...new FormData(e.target)]);
    });
    await Promise.all([...document.querySelectorAll('#f *')].map((el) => el.updateComplete));
  });
});

const data = (page) => page.evaluate(() => Object.fromEntries(new FormData(document.querySelector('#f'))));
const valid = (page) => page.evaluate(() => document.querySelector('#f').checkValidity());

test('values are submitted like native controls', async ({ page }) => {
  expect(await data(page)).toEqual({ fullname: 'Ada', city: 'Quebec', news: 'on' });
  await page.getByRole('checkbox', { name: 'Terms' }).check({ force: true });
  await page.getByRole('switch', { name: 'Alerts' }).check({ force: true });
  await page.getByRole('radio', { name: 'Yearly' }).click();
  expect(await data(page)).toEqual({ fullname: 'Ada', terms: 'on', alerts: 'on', plan: 'yearly', city: 'Quebec', news: 'on' });
});

test('a value set from code is submitted in the same task', async ({ page }) => {
  const value = await page.evaluate(() => {
    document.querySelector('agtc-input[name="fullname"]').value = 'Grace';
    return new FormData(document.querySelector('#f')).get('fullname');
  });
  expect(value).toBe('Grace');
});

test('required controls block submission until filled, without turning red', async ({ page }) => {
  expect(await valid(page)).toBe(false);
  await page.getByRole('button', { name: 'Send' }).click();
  expect(await page.evaluate(() => window.submits.length)).toBe(0);
  await expect(page.locator('agtc-input[invalid]')).toHaveCount(0);

  // Keyboard, not pointer: in Firefox the native validation bubble opened by the blocked
  // submission swallows the next click.
  await page.getByRole('checkbox', { name: 'Terms' }).press('Space');
  await expect(page.getByRole('checkbox', { name: 'Terms' })).toBeChecked();
  await page.getByRole('radio', { name: 'Monthly' }).click();
  expect(await valid(page)).toBe(true);
  await page.getByRole('button', { name: 'Send' }).click();
  expect(await page.evaluate(() => window.submits.length)).toBe(1);

  await page.getByLabel('Full name').fill('');
  expect(await valid(page)).toBe(false);
});

test('Enter in a text field submits the form', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Terms' }).check({ force: true });
  await page.getByRole('radio', { name: 'Monthly' }).click();
  await page.getByLabel('Full name').press('Enter');
  expect(await page.evaluate(() => window.submits.length)).toBe(1);
});

test('reset restores the initial values', async ({ page }) => {
  await page.getByLabel('Full name').fill('Grace');
  await page.getByRole('checkbox', { name: 'Terms' }).check({ force: true });
  await page.getByRole('switch', { name: 'Alerts' }).check({ force: true });
  await page.getByRole('radio', { name: 'Yearly' }).click();
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByLabel('Full name')).toHaveValue('Ada');
  await expect(page.getByRole('checkbox', { name: 'Terms' })).not.toBeChecked();
  await expect(page.getByRole('switch', { name: 'Alerts' })).not.toBeChecked();
  expect(await data(page)).toEqual({ fullname: 'Ada', city: 'Quebec', news: 'on' });
});

test('a disabled fieldset disables the controls and submits nothing for them', async ({ page }) => {
  await page.evaluate(() => { document.querySelector('#set').disabled = true; });
  await expect(page.getByLabel('City')).toBeDisabled();
  await expect(page.getByRole('checkbox', { name: 'News' })).toBeDisabled();
  expect(await data(page)).toEqual({ fullname: 'Ada' });
});

test('a disabled radio group ignores clicks and gets its options back when enabled', async ({ page }) => {
  const group = page.locator('agtc-radio-group');
  await group.evaluate((g) => { g.disabled = true; });
  await expect(page.getByRole('radio', { name: 'Yearly' })).toHaveAttribute('aria-disabled', 'true');
  await page.getByRole('radio', { name: 'Yearly' }).click({ force: true });
  expect(await group.evaluate((g) => g.value)).toBe('');
  await group.evaluate((g) => { g.disabled = false; });
  await expect(page.getByRole('radio', { name: 'Yearly' })).toHaveAttribute('aria-disabled', 'false');
});

test('a cancelled agtc-click does not submit', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Terms' }).check({ force: true });
  await page.getByRole('radio', { name: 'Monthly' }).click();
  await page.evaluate(() => document.querySelector('#f').addEventListener('agtc-click', (e) => e.preventDefault()));
  await page.getByRole('button', { name: 'Send' }).click();
  expect(await page.evaluate(() => window.submits.length)).toBe(0);
});
