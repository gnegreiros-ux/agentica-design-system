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
// agtc-button acts on the form once the click has finished propagating.
const settle = (page) => page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 50)));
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
  await settle(page);
  expect(await page.evaluate(() => window.submits.length)).toBe(0);
  await expect(page.locator('agtc-input[invalid]')).toHaveCount(0);

  // Keyboard, not pointer: in Firefox the native validation bubble opened by the blocked
  // submission swallows the next click.
  await page.getByRole('checkbox', { name: 'Terms' }).press('Space');
  await expect(page.getByRole('checkbox', { name: 'Terms' })).toBeChecked();
  await page.getByRole('radio', { name: 'Monthly' }).click();
  expect(await valid(page)).toBe(true);
  await page.getByRole('button', { name: 'Send' }).click();
  await expect.poll(() => page.evaluate(() => window.submits.length)).toBe(1);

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
  await settle(page);
  expect(await page.evaluate(() => window.submits.length)).toBe(0);
});

// A product that submitted the form by hand before agtc-button did it must not submit twice.
for (const event of ['agtc-click', 'click']) {
  test(`a ${event} handler calling requestSubmit() submits only once`, async ({ page }) => {
    await page.getByRole('checkbox', { name: 'Terms' }).check({ force: true });
    await page.getByRole('radio', { name: 'Monthly' }).click();
    await page.evaluate((type) => {
      document.querySelector('agtc-button[type="submit"]')
        .addEventListener(type, () => document.querySelector('#f').requestSubmit());
    }, event);
    await page.getByRole('button', { name: 'Send' }).click();
    await settle(page);
    expect(await page.evaluate(() => window.submits.length)).toBe(1);
    // The next click submits again: the guard only covers one click.
    await page.getByRole('button', { name: 'Send' }).click();
    await expect.poll(() => page.evaluate(() => window.submits.length)).toBe(2);
  });
}

test('preventDefault() on the native click cancels the submission', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Terms' }).check({ force: true });
  await page.getByRole('radio', { name: 'Monthly' }).click();
  await page.evaluate(() => document.querySelector('#f').addEventListener('click', (e) => e.preventDefault()));
  await page.getByRole('button', { name: 'Send' }).click();
  await settle(page);
  expect(await page.evaluate(() => window.submits.length)).toBe(0);
});

// The two guards of agtc-button work together: accidental double activation (ADR-005) and
// single submission (ADR-111).
test('a critical submit button sends the form once, and never on a double-click', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Terms' }).check({ force: true });
  await page.getByRole('radio', { name: 'Monthly' }).click();
  const button = page.locator('agtc-button[type="submit"]');
  await button.evaluate(async (el) => { el.variant = 'critical'; await el.updateComplete; });

  await button.dblclick();
  await settle(page);
  expect(await page.evaluate(() => window.submits.length)).toBe(0);

  await page.waitForTimeout(700); // longer than the double-click guard
  await button.dblclick();
  await settle(page);
  expect(await page.evaluate(() => window.submits.length)).toBe(1);
});

test('error-message replaces the browser wording only while the browser refuses the field', async ({ page }) => {
  const field = page.locator('agtc-input[name="fullname"]');
  const state = () => field.evaluate((el) => ({ message: el._internals.validationMessage, valid: el._internals.validity.valid }));
  await field.evaluate((el) => { el.value = ''; el.errorMessage = 'Enter your name'; });
  // Not marked invalid yet: the browser keeps its own message.
  expect((await state()).message).not.toBe('Enter your name');
  await field.evaluate((el) => { el.invalid = true; });
  expect(await state()).toEqual({ message: 'Enter your name', valid: false });
  // A value the browser accepts is never blocked, even while the field is still marked invalid.
  await field.evaluate((el) => { el.value = 'Ada'; });
  expect((await state()).valid).toBe(true);
});

// Safari + VoiceOver skip a field description that carries role="alert" itself, so the live
// region wraps the message instead. Checked by hand with VoiceOver; this guards the markup.
test('the error message describes its field and sits inside a live region', async ({ page }) => {
  const result = await page.locator('agtc-input[name="fullname"]').evaluate(async (el) => {
    el.errorMessage = 'Enter your name';
    el.invalid = true;
    await el.updateComplete;
    const root = el.shadowRoot;
    const ids = root.querySelector('input').getAttribute('aria-describedby').split(' ');
    const target = root.getElementById(ids.at(-1));
    return { text: target.textContent.trim(), role: target.getAttribute('role'), live: !!target.parentElement.closest('[role="alert"]') };
  });
  expect(result).toEqual({ text: 'Enter your name', role: null, live: true });
});

const CONTROLS = 'agtc-button, agtc-input, agtc-checkbox, agtc-toggle';
// Which inner controls are really blocked, once every component has rendered.
const blocked = (page, scope) => page.evaluate(async ([scope, controls]) => {
  const hosts = [...document.querySelectorAll(scope)].flatMap((el) => [...el.querySelectorAll(controls)]);
  await Promise.all(hosts.map((el) => el.updateComplete));
  return [...new Set(hosts.map((el) => el.shadowRoot.querySelector('button, input').disabled))];
}, [scope, CONTROLS]);
const setDisabled = (page, disabled) => page.evaluate(async ([disabled, controls]) => {
  const hosts = [...document.querySelectorAll(controls)];
  hosts.forEach((el) => { el.disabled = disabled; });
  await Promise.all(hosts.map((el) => el.updateComplete));
}, [disabled, CONTROLS]);

test('a control disabled then enabled from code works again', async ({ page }) => {
  await setDisabled(page, true);
  expect(await blocked(page, '#f')).toEqual([true]);
  await setDisabled(page, false);
  expect(await blocked(page, '#f')).toEqual([false]);

  await page.getByRole('textbox', { name: 'Full name' }).fill('Grace');
  expect((await data(page)).fullname).toBe('Grace');
});

test('a control enabled from code stays blocked while its fieldset is disabled', async ({ page }) => {
  const fieldset = (disabled) => page.evaluate((disabled) => { document.querySelector('#set').disabled = disabled; }, disabled);
  await fieldset(true);
  await setDisabled(page, true);
  await setDisabled(page, false);
  expect(await blocked(page, '#set')).toEqual([true]);
  await fieldset(false);
  expect(await blocked(page, '#set')).toEqual([false]);
});

test('a disabled required control raises no error and does not block the form', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.evaluate(async () => {
    const form = document.querySelector('#f');
    form.innerHTML = `<agtc-input label="Name" name="n" required disabled></agtc-input>
      <agtc-checkbox label="Terms" name="t" required disabled></agtc-checkbox>`;
    await Promise.allSettled([...form.children].map((el) => el.updateComplete));
  });
  expect(await valid(page)).toBe(true);
  expect(errors).toEqual([]);

  await setDisabled(page, false);
  expect(await valid(page)).toBe(false);
  expect(errors).toEqual([]);
});
