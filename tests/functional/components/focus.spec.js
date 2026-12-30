// focus() on a component moves the focus to its inner control, like a native element.
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/components/toggle.html');
  await page.waitForLoadState('networkidle');
  await page.evaluate(async () => {
    document.body.innerHTML = `
      <button id="before">Before</button>
      <agtc-button id="button">Save</agtc-button>
      <agtc-button id="button-disabled" disabled>Off</agtc-button>
      <agtc-link id="link" href="#x">Terms of use</agtc-link>
      <agtc-input id="input" label="Name" helper-text="As written on your card"></agtc-input>
      <agtc-input id="password" label="Password" type="password"></agtc-input>
      <agtc-textarea id="textarea" label="Notes"></agtc-textarea>
      <agtc-select id="select" label="Fruit"></agtc-select>
      <agtc-checkbox id="checkbox" label="Terms"></agtc-checkbox>
      <agtc-toggle id="toggle" label="Alerts"></agtc-toggle>
      <agtc-radio-group id="radio" label="Plan">
        <agtc-radio value="monthly" label="Monthly" disabled></agtc-radio>
        <agtc-radio value="yearly" label="Yearly"></agtc-radio>
        <agtc-radio value="once" label="Once"></agtc-radio>
      </agtc-radio-group>
      <agtc-segmented id="segmented" label="View"></agtc-segmented>
      <agtc-tabs id="tabs" label="Details">
        <p slot="one">One</p><p slot="two">Some words in the second panel</p>
      </agtc-tabs>`;
    const byId = (id) => document.getElementById(id);
    byId('segmented').options = ['List', 'Grid', 'Map'];
    byId('tabs').tabs = [{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }];
    // Calls focus() on the component, then says which control really has it: "#host > control text".
    window.focusOn = (id, options) => {
      byId('before').focus();
      byId(id).focus(options);
      return window.focused();
    };
    window.focused = () => {
      const host = document.activeElement;
      const control = host.shadowRoot?.activeElement;
      if (!control) return host.id ? `#${host.id}` : `${host.localName} ${host.getAttribute('label')}`;
      const text = ['agtc-segmented', 'agtc-tabs'].includes(host.localName) ? ` ${control.textContent.trim()}` : '';
      return `#${host.id} > ${control.localName}${text}`;
    };
    await Promise.all([...document.querySelectorAll('body *')].map((el) => el.updateComplete));
  });
});

const focusOn = (page, id) => page.evaluate((id) => window.focusOn(id), id);
const set = (page, id, props) => page.evaluate(([id, props]) => { Object.assign(document.getElementById(id), props); }, [id, props]);

for (const [id, control] of [['link', 'a'], ['input', 'input'], ['textarea', 'textarea'], ['select', 'div'], ['checkbox', 'input'], ['toggle', 'input']]) {
  test(`${id}: focus() reaches the inner control`, async ({ page }) => {
    expect(await focusOn(page, id)).toBe(`#${id} > ${control}`);
  });
}

test('button: focus() reaches the inner button, then the keyboard works', async ({ page }) => {
  await page.evaluate(() => document.getElementById('button').addEventListener('agtc-click', () => { window.clicked = true; }));
  expect(await focusOn(page, 'button')).toBe('#button > button');
  await page.keyboard.press('Enter');
  expect(await page.evaluate(() => window.clicked)).toBe(true);
});

test('a disabled component does not take the focus', async ({ page }) => {
  expect(await focusOn(page, 'button-disabled')).toBe('#before');
  await set(page, 'radio', { disabled: true });
  expect(await focusOn(page, 'radio')).toBe('#before');
});

test('password input: focus() goes to the field, even from its "show" button', async ({ page }) => {
  await page.evaluate(() => {
    const host = document.getElementById('password');
    host.shadowRoot.querySelector('button').focus();
    host.focus();
  });
  expect(await page.evaluate(() => window.focused())).toBe('#password > input');
});

test('radio group: the selected option, or the first enabled one', async ({ page }) => {
  expect(await focusOn(page, 'radio')).toBe('agtc-radio Yearly');
  await set(page, 'radio', { value: 'once' });
  expect(await focusOn(page, 'radio')).toBe('agtc-radio Once');
});

test('segmented: the selected segment, or the first one', async ({ page }) => {
  expect(await focusOn(page, 'segmented')).toBe('#segmented > button List');
  await set(page, 'segmented', { value: 'Grid' });
  expect(await focusOn(page, 'segmented')).toBe('#segmented > button Grid');
});

test('tabs: the selected tab, without changing the selection', async ({ page }) => {
  await set(page, 'tabs', { selected: 'two' });
  expect(await focusOn(page, 'tabs')).toBe('#tabs > button Two');
  expect(await page.evaluate(() => document.getElementById('tabs').selected)).toBe('two');
});

// WCAG 2.1.1: one tab always takes the Tab key, even when no tab is the active one.
for (const [name, props, first, next] of [
  ['only links', { tabs: [{ value: 'a', label: 'Docs', href: '#a' }, { value: 'b', label: 'Code', href: '#b' }], selected: '' }, 'a Docs', 'a Code'],
  ['the active tab was removed', { tabs: [{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }], selected: 'gone' }, 'button One', 'button Two'],
]) {
  test(`tabs, ${name}: the Tab key reaches the first tab, then the arrows work`, async ({ page }) => {
    await set(page, 'tabs', { ...props, activation: 'manual' });
    await page.evaluate(async () => {
      const tabs = document.getElementById('tabs');
      await tabs.updateComplete;
      tabs.before(document.getElementById('before'));
      document.getElementById('before').focus();
    });
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => window.focused())).toBe(`#tabs > ${first}`);
    await page.keyboard.press('ArrowRight');
    expect(await page.evaluate(() => window.focused())).toBe(`#tabs > ${next}`);
  });
}

test('focus() right after a change does not need a delay', async ({ page }) => {
  expect(await page.evaluate(() => {
    document.getElementById('button-disabled').disabled = false;
    return window.focusOn('button-disabled');
  })).toBe('#button-disabled > button');
  expect(await page.evaluate(() => {
    document.getElementById('segmented').value = 'Map';
    return window.focusOn('segmented');
  })).toBe('#segmented > button Map');
});

test('focus() right after an insertion does not need a delay', async ({ page }) => {
  // `focus()` before the insertion does nothing, as on a native element, and breaks nothing after it.
  const results = await page.evaluate(() => {
    const html = {
      'agtc-button': '<agtc-button id="new">New</agtc-button>',
      'agtc-link': '<agtc-link id="new" href="#n">New</agtc-link>',
      'agtc-input': '<agtc-input id="new" label="New"></agtc-input>',
      'agtc-textarea': '<agtc-textarea id="new" label="New"></agtc-textarea>',
      'agtc-select': '<agtc-select id="new" label="New"></agtc-select>',
      'agtc-checkbox': '<agtc-checkbox id="new" label="New"></agtc-checkbox>',
      'agtc-toggle': '<agtc-toggle id="new" label="New"></agtc-toggle>',
      'agtc-radio-group': '<agtc-radio-group id="new" label="New" value="b"><agtc-radio value="a" label="A"></agtc-radio><agtc-radio value="b" label="B"></agtc-radio></agtc-radio-group>',
      'agtc-segmented': '<agtc-segmented id="new" label="New" value="B"></agtc-segmented>',
      'agtc-tabs': '<agtc-tabs id="new" label="New" selected="b"></agtc-tabs>',
    };
    return Object.entries(html).map(([tag, markup]) => {
      const box = document.createElement('div');
      box.innerHTML = markup;
      const host = document.importNode(box.firstElementChild, true);
      if (tag === 'agtc-segmented') host.options = ['A', 'B'];
      if (tag === 'agtc-tabs') host.tabs = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }];
      host.focus();
      document.body.append(host);
      const focused = window.focusOn('new');
      host.remove();
      return focused;
    });
  });
  expect(results).toEqual([
    '#new > button', '#new > a', '#new > input', '#new > textarea', '#new > div', '#new > input', '#new > input',
    'agtc-radio B', '#new > button B', '#new > button B',
  ]);
});

test('focus({ preventScroll: true }) keeps the page where it is', async ({ page }) => {
  // Safari scrolls a moment after focus(), to the element that has the focus by then, even a native checkbox. So the
  // page rests before this focus, for the previous one not to scroll to it, and after it, to see a late scroll.
  const rest = () => page.waitForTimeout(200);
  await page.evaluate(() => {
    document.getElementById('toggle').style.marginTop = '3000px';
    document.getElementById('before').focus();
  });
  await rest();
  await page.evaluate(() => document.getElementById('toggle').focus({ preventScroll: true }));
  await rest();
  expect(await page.evaluate(() => [window.focused(), window.scrollY])).toEqual(['#toggle > input', 0]);
});

// Guards against `delegatesFocus`, which breaks both.
test('text stays selectable, and a click in a tab panel leaves the tabs alone', async ({ page }) => {
  await set(page, 'tabs', { selected: 'two' });
  for (const text of ['As written on your card', 'Some words in the second panel']) {
    const box = await page.getByText(text).boundingBox();
    await page.mouse.move(box.x + 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + 60, box.y + box.height / 2, { steps: 5 });
    await page.mouse.up();
    expect(await page.evaluate(() => window.getSelection().toString().trim())).not.toBe('');
    expect(await page.evaluate(() => document.activeElement.localName)).toBe('body');
  }
});
