import { test, expect } from '@playwright/test';

// agtc-select — single-choice list, fully styled (ticket 408). Decisions come from the UX
// pattern review: the WAI-ARIA select-only combobox model, a highlight distinct from the
// chosen value, Tab chooses, disabled options stay visible, groups, a list that flips
// above when there is no room below.

const mount = async (page, html) => {
  await page.goto('/components/toggle.html');
  await page.waitForLoadState('networkidle');
  await page.evaluate(async (content) => {
    document.body.innerHTML = content;
    await Promise.all([...document.querySelectorAll('body *')].map((el) => el.updateComplete));
  }, html);
};

const FRUITS = JSON.stringify(['Apple', 'Apricot', 'Banana', 'Cherry', 'Date']);
// Scripts in innerHTML do not run: set the options through the property instead.
const mountSelect = async (page, attrs = '', options = JSON.parse(FRUITS)) => {
  await mount(page, `<agtc-select label="Fruit" name="fruit" ${attrs}></agtc-select>`);
  await page.evaluate(async (opts) => {
    const el = document.querySelector('agtc-select');
    el.options = opts;
    await el.updateComplete;
  }, options);
};

const sel = (page) => page.locator('agtc-select');
const trigger = (page) => page.locator('agtc-select .trigger');
const list = (page) => page.locator('agtc-select .list');
const opts = (page) => page.locator('agtc-select [role="option"]');
const valueOf = (page) => sel(page).evaluate((el) => el.value);

test.describe('agtc-select — structure and ARIA', () => {
  test('the trigger is a combobox named by the label, closed by default', async ({ page }) => {
    await mountSelect(page);
    await expect(trigger(page)).toHaveAttribute('role', 'combobox');
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'false');
    const labelId = await sel(page).locator('.label').getAttribute('id');
    await expect(trigger(page)).toHaveAttribute('aria-labelledby', labelId);
    await expect(list(page)).toHaveAttribute('role', 'listbox');
    await expect(list(page)).toBeHidden();
  });

  test('a required field shows the marker and sets aria-required', async ({ page }) => {
    await mountSelect(page, 'required');
    await expect(sel(page).locator('.required-marker')).toHaveText('*');
    await expect(trigger(page)).toHaveAttribute('aria-required', 'true');
  });

  test('opening links the trigger to the list and highlights the first option', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).click();
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
    await expect(list(page)).toBeVisible();
    const listId = await list(page).getAttribute('id');
    await expect(trigger(page)).toHaveAttribute('aria-controls', listId);
    const firstId = await opts(page).first().getAttribute('id');
    await expect(trigger(page)).toHaveAttribute('aria-activedescendant', firstId);
    await expect(opts(page)).toHaveCount(5);
  });

  test('the chosen value carries aria-selected, the highlight does not', async ({ page }) => {
    await mountSelect(page, 'value="Banana"');
    await trigger(page).focus();
    await page.keyboard.press('ArrowDown');
    // Opens on the chosen value; moving the highlight must not move aria-selected.
    await page.keyboard.press('ArrowDown');
    await expect(opts(page).nth(2)).toHaveAttribute('aria-selected', 'true');
    await expect(opts(page).nth(3)).toHaveAttribute('aria-selected', 'false');
    await expect(opts(page).nth(3)).toHaveClass(/is-active/);
  });

  test('a placeholder shows while nothing is chosen, and is not an option', async ({ page }) => {
    await mountSelect(page, 'placeholder="Choose a fruit"');
    await expect(sel(page).locator('.value')).toHaveText('Choose a fruit');
    await trigger(page).click();
    await expect(opts(page)).toHaveCount(5);
  });
});

test.describe('agtc-select — keyboard, closed', () => {
  test('ArrowDown, Enter and Space open the list without changing the value', async ({ page }) => {
    for (const key of ['ArrowDown', 'Enter', ' ']) {
      await mountSelect(page, 'value="Banana"');
      await trigger(page).focus();
      await page.keyboard.press(key);
      await expect(list(page)).toBeVisible();
      expect(await valueOf(page)).toBe('Banana');
    }
  });

  test('ArrowUp opens on the first option, Home on the first, End on the last', async ({ page }) => {
    await mountSelect(page, 'value="Banana"');
    await trigger(page).focus();
    await page.keyboard.press('ArrowUp');
    await expect(opts(page).first()).toHaveClass(/is-active/);
    await page.keyboard.press('Escape');
    await page.keyboard.press('End');
    await expect(opts(page).last()).toHaveClass(/is-active/);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Home');
    await expect(opts(page).first()).toHaveClass(/is-active/);
  });

  test('a letter opens the list on the matching option', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).focus();
    await page.keyboard.press('c');
    await expect(list(page)).toBeVisible();
    await expect(opts(page).nth(3)).toHaveClass(/is-active/);
  });
});

test.describe('agtc-select — keyboard, open', () => {
  test('arrows move the highlight and stop at the ends', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowUp');
    await expect(opts(page).first()).toHaveClass(/is-active/);
    for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowDown');
    await expect(opts(page).last()).toHaveClass(/is-active/);
  });

  test('Enter chooses, closes, keeps the focus and fires agtc-change once', async ({ page }) => {
    await mountSelect(page);
    await page.evaluate(() => {
      window.__events = [];
      document.querySelector('agtc-select').addEventListener('agtc-change', (e) => window.__events.push(e.detail));
    });
    await trigger(page).focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(list(page)).toBeHidden();
    await expect(sel(page).locator('.value')).toHaveText('Apricot');
    expect(await valueOf(page)).toBe('Apricot');
    expect(await page.evaluate(() => window.__events)).toEqual([{ value: 'Apricot', name: 'fruit' }]);
    await expect(trigger(page)).toBeFocused();
  });

  test('choosing the current value fires no change', async ({ page }) => {
    await mountSelect(page, 'value="Apple"');
    await page.evaluate(() => {
      window.__n = 0;
      document.querySelector('agtc-select').addEventListener('agtc-change', () => window.__n++);
    });
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => window.__n)).toBe(0);
  });

  test('Escape closes without changing the value', async ({ page }) => {
    await mountSelect(page, 'value="Apple"');
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    await expect(list(page)).toBeHidden();
    expect(await valueOf(page)).toBe('Apple');
    await expect(trigger(page)).toBeFocused();
  });

  test('Alt+ArrowUp chooses and closes', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Alt+ArrowUp');
    await expect(list(page)).toBeHidden();
    expect(await valueOf(page)).toBe('Apricot');
  });

  test('Tab chooses the highlighted option and moves the focus on', async ({ page }) => {
    await mount(page, `<agtc-select label="Fruit" name="fruit"></agtc-select><button id="next">Next</button>`);
    await page.evaluate(async () => {
      const el = document.querySelector('agtc-select');
      el.options = ['Apple', 'Apricot', 'Banana'];
      await el.updateComplete;
    });
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Tab');
    expect(await valueOf(page)).toBe('Apricot');
    // Say where the focus went, in case it did not reach the next button.
    const where = await page.evaluate(() => {
      const a = document.activeElement;
      const inner = a?.shadowRoot?.activeElement;
      return `${a?.localName}#${a?.id}${inner ? ` > ${inner.localName}.${inner.className}` : ''}`;
    });
    expect(where, 'the focus after Tab').toBe('button#next');
  });

  test('Home, End and PageDown jump through the list', async ({ page }) => {
    const many = Array.from({ length: 30 }, (_, i) => `Option ${i + 1}`);
    await mountSelect(page, '', many);
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('PageDown');
    await expect(opts(page).nth(10)).toHaveClass(/is-active/);
    await page.keyboard.press('End');
    await expect(opts(page).last()).toHaveClass(/is-active/);
    await page.keyboard.press('PageUp');
    await expect(opts(page).nth(19)).toHaveClass(/is-active/);
    await page.keyboard.press('Home');
    await expect(opts(page).first()).toHaveClass(/is-active/);
  });

  test('typing jumps to a match, a repeated letter cycles, a pause resets', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.type('ap');
    await expect(opts(page).nth(0)).toHaveClass(/is-active/); // "Apple"
    await page.keyboard.type('r');
    await expect(opts(page).nth(1)).toHaveClass(/is-active/); // "Apr" → Apricot
    await page.waitForTimeout(700);
    await page.keyboard.press('a');
    await expect(opts(page).nth(0)).toHaveClass(/is-active/);
    await page.waitForTimeout(700);
    await page.keyboard.press('a');
    await page.keyboard.press('a');
    // Two presses of the same letter cycle: Apple → Apricot → Apple.
    await expect(opts(page).nth(0)).toHaveClass(/is-active/);
  });
});

test.describe('agtc-select — the list is never a Tab stop', () => {
  // Firefox (and recent Chromium) make a scrollable box keyboard-focusable: it must not take the Tab key.
  for (const [name, count] of [['a short list that fits', 5], ['a long list that scrolls', 40]]) {
    test(`Tab leaves the field with ${name}`, async ({ page }) => {
      await mount(page, `<agtc-select label="Fruit" name="fruit"></agtc-select><button id="next">Next</button>`);
      await page.evaluate(async (n) => {
        const el = document.querySelector('agtc-select');
        el.options = Array.from({ length: n }, (_, i) => `Option ${i + 1}`);
        await el.updateComplete;
      }, count);
      await trigger(page).focus();
      await page.keyboard.press('Enter');
      await page.keyboard.press('Tab');
      await expect(page.locator('#next')).toBeFocused();
    });
  }

  test('a list that fits does not scroll', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).click();
    expect(await list(page).evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0);
  });
});

test.describe('agtc-select — mouse', () => {
  test('a click on the trigger toggles the list', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).click();
    await expect(list(page)).toBeVisible();
    await trigger(page).click();
    await expect(list(page)).toBeHidden();
  });

  test('a click on an option chooses it and the focus stays on the trigger', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).click();
    await opts(page).nth(2).click();
    expect(await valueOf(page)).toBe('Banana');
    await expect(list(page)).toBeHidden();
    await expect(trigger(page)).toBeFocused();
  });

  test('hovering an option highlights it', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).click();
    await opts(page).nth(3).hover();
    await expect(opts(page).nth(3)).toHaveClass(/is-active/);
  });

  test('a click outside closes the list without choosing', async ({ page }) => {
    await mount(page, `<agtc-select label="Fruit" name="fruit"></agtc-select><p id="away" style="margin-top:400px">away</p>`);
    await page.evaluate(async () => {
      const el = document.querySelector('agtc-select');
      el.options = ['Apple', 'Banana'];
      await el.updateComplete;
    });
    await trigger(page).click();
    await page.locator('#away').click();
    await expect(list(page)).toBeHidden();
    expect(await valueOf(page)).toBe('');
  });

  test('the label focuses the trigger', async ({ page }) => {
    await mountSelect(page);
    await sel(page).locator('.label').click();
    await expect(trigger(page)).toBeFocused();
  });
});

test.describe('agtc-select — options', () => {
  test('disabled options stay visible, are skipped by the keyboard and cannot be chosen', async ({ page }) => {
    await mountSelect(page, '', [
      { value: 'a', label: 'Alpha' },
      { value: 'b', label: 'Beta', disabled: true },
      { value: 'c', label: 'Gamma' },
    ]);
    await expect(opts(page)).toHaveCount(3);
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowDown');
    await expect(opts(page).nth(2)).toHaveClass(/is-active/);
    await expect(opts(page).nth(1)).toHaveAttribute('aria-disabled', 'true');
    await opts(page).nth(1).click({ force: true });
    expect(await valueOf(page)).toBe('');
    await expect(list(page)).toBeVisible();
  });

  test('groups render a labelled role=group', async ({ page }) => {
    await mountSelect(page, '', [
      { label: 'Fruit', options: ['Apple', 'Banana'] },
      { label: 'Vegetables', options: ['Carrot'] },
    ]);
    await trigger(page).click();
    const groups = sel(page).locator('[role="group"]');
    await expect(groups).toHaveCount(2);
    const id = await groups.first().getAttribute('aria-labelledby');
    await expect(sel(page).locator(`#${id}`)).toHaveText('Fruit');
    await expect(opts(page)).toHaveCount(3);
    await opts(page).nth(2).click();
    expect(await valueOf(page)).toBe('Carrot');
  });

  test('objects carry a value that differs from the label', async ({ page }) => {
    await mountSelect(page, '', [{ value: 'fr', label: 'France' }, { value: 'ca', label: 'Canada' }]);
    await trigger(page).click();
    await opts(page).nth(1).click();
    expect(await valueOf(page)).toBe('ca');
    await expect(sel(page).locator('.value')).toHaveText('Canada');
  });

  test('a long list scrolls, and the highlighted option stays in view', async ({ page }) => {
    const many = Array.from({ length: 40 }, (_, i) => `Option ${i + 1}`);
    await mountSelect(page, '', many);
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    const scrolls = await list(page).evaluate((el) => el.scrollHeight > el.clientHeight);
    expect(scrolls).toBe(true);
    await page.keyboard.press('End');
    const inView = await page.evaluate(() => {
      const root = document.querySelector('agtc-select').shadowRoot;
      const l = root.querySelector('.list').getBoundingClientRect();
      const o = root.querySelector('.is-active').getBoundingClientRect();
      return o.top >= l.top - 1 && o.bottom <= l.bottom + 1;
    });
    expect(inView).toBe(true);
  });
});

test.describe('agtc-select — placement', () => {
  test('opens below the field when there is room', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).click();
    await expect(list(page)).toHaveAttribute('data-placement', 'bottom');
    const [c, l] = await page.evaluate(() => {
      const r = document.querySelector('agtc-select').shadowRoot;
      const a = r.querySelector('.control').getBoundingClientRect();
      const b = r.querySelector('.list').getBoundingClientRect();
      return [a.bottom, b.top];
    });
    expect(l).toBeGreaterThanOrEqual(c);
  });

  test('flips above the field when there is no room below', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 500 });
    await mount(page, `<div style="height:380px"></div><agtc-select label="Fruit" name="fruit"></agtc-select>`);
    await page.evaluate(async () => {
      const el = document.querySelector('agtc-select');
      el.options = Array.from({ length: 12 }, (_, i) => `Option ${i + 1}`);
      await el.updateComplete;
    });
    await trigger(page).click();
    await expect(list(page)).toHaveAttribute('data-placement', 'top');
    const fits = await page.evaluate(() => {
      const b = document.querySelector('agtc-select').shadowRoot.querySelector('.list').getBoundingClientRect();
      return b.top >= 0 && b.bottom <= window.innerHeight;
    });
    expect(fits).toBe(true);
  });

  test('the list is at least as wide as the field and stays inside the viewport', async ({ page }) => {
    await mountSelect(page);
    await trigger(page).click();
    const [field, listBox, vw] = await page.evaluate(() => {
      const r = document.querySelector('agtc-select').shadowRoot;
      return [r.querySelector('.control').getBoundingClientRect().width,
        r.querySelector('.list').getBoundingClientRect(), document.documentElement.clientWidth];
    });
    expect(listBox.width).toBeGreaterThanOrEqual(field - 1);
    expect(listBox.left).toBeGreaterThanOrEqual(0);
    expect(listBox.right).toBeLessThanOrEqual(vw);
  });
});

test.describe('agtc-select — states', () => {
  test('disabled cannot be focused or opened', async ({ page }) => {
    await mountSelect(page, 'disabled value="Apple"');
    await expect(trigger(page)).toHaveAttribute('tabindex', '-1');
    await expect(trigger(page)).toHaveAttribute('aria-disabled', 'true');
    await trigger(page).click({ force: true });
    await expect(list(page)).toBeHidden();
  });

  test('readonly is focusable but never opens', async ({ page }) => {
    await mountSelect(page, 'readonly value="Apple"');
    await trigger(page).focus();
    await expect(trigger(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowDown');
    await expect(list(page)).toBeHidden();
    await trigger(page).click();
    await expect(list(page)).toBeHidden();
    await expect(trigger(page)).toHaveAttribute('aria-readonly', 'true');
  });

  test('the error replaces the helper text and is linked by aria-describedby', async ({ page }) => {
    await mountSelect(page, 'helper-text="Pick one" invalid error-message="Choose a fruit"');
    await expect(sel(page).locator('.helper')).toHaveCount(0);
    await expect(sel(page).locator('.error-message')).toHaveText('Choose a fruit');
    await expect(trigger(page)).toHaveAttribute('aria-invalid', 'true');
    const errId = await sel(page).locator('.error-message').getAttribute('id');
    await expect(trigger(page)).toHaveAttribute('aria-describedby', errId);
  });

  test('the helper text is linked when there is no error', async ({ page }) => {
    await mountSelect(page, 'helper-text="Pick one"');
    const id = await sel(page).locator('.helper').getAttribute('id');
    await expect(trigger(page)).toHaveAttribute('aria-describedby', id);
  });

  test('focus() moves the focus to the trigger', async ({ page }) => {
    await mountSelect(page);
    await sel(page).evaluate((el) => el.focus());
    await expect(trigger(page)).toBeFocused();
  });
});

test.describe('agtc-select — form', () => {
  test('submits the value, resets it, and refuses an empty required field', async ({ page }) => {
    await mount(page, `<form id="f"><agtc-select label="Fruit" name="fruit" required></agtc-select></form>`);
    await page.evaluate(async () => {
      const el = document.querySelector('agtc-select');
      el.options = ['Apple', 'Banana'];
      await el.updateComplete;
    });
    const empty = await page.evaluate(() => {
      const f = document.querySelector('#f');
      return { valid: f.checkValidity(), message: document.querySelector('agtc-select')._internals.validationMessage };
    });
    expect(empty).toEqual({ valid: false, message: 'Choose an option.' });
    await trigger(page).click();
    await opts(page).nth(1).click();
    const sent = await page.evaluate(() => {
      const f = document.querySelector('#f');
      return { valid: f.checkValidity(), data: Object.fromEntries(new FormData(f)) };
    });
    expect(sent).toEqual({ valid: true, data: { fruit: 'Banana' } });
    await page.evaluate(() => document.querySelector('#f').reset());
    await expect(sel(page).locator('.value')).toHaveText('');
    expect(await valueOf(page)).toBe('');
  });

  test('the required message can be replaced', async ({ page }) => {
    await mount(page, `<form id="f"><agtc-select label="Fruit" name="fruit" required required-message="Pick a fruit first."></agtc-select></form>`);
    const message = await page.evaluate(() => document.querySelector('agtc-select')._internals.validationMessage);
    expect(message).toBe('Pick a fruit first.');
  });

  test('a disabled field is left out of the submission', async ({ page }) => {
    await mount(page, `<form id="f"><agtc-select label="Fruit" name="fruit" value="Apple" disabled></agtc-select></form>`);
    const data = await page.evaluate(() => Object.fromEntries(new FormData(document.querySelector('#f'))));
    expect(data).toEqual({});
  });
});
