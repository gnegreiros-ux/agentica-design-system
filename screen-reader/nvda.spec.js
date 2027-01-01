import { nvdaTest as test } from '@guidepup/playwright';
import { expect } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';

// What a real NVDA says for the form controls, and whether it matches the page focus.
// Every phrase is written to screen-reader/out/*.json (CI artifact) so a person can read
// the transcript instead of listening. Nothing is asserted on exact wording yet: this
// first run is to see what NVDA says. Focus and timing are asserted.

const save = (name, data) => {
  mkdirSync('out', { recursive: true });
  writeFileSync(`out/${name}.json`, JSON.stringify(data, null, 2));
};

const mount = async (page, html, setup) => {
  await page.goto('/components/toggle.html');
  await page.waitForLoadState('networkidle');
  await page.evaluate(async ([content, code]) => {
    document.body.innerHTML = content;
    if (code) await new Function(`return (async()=>{${code}})()`)();
    await Promise.all([...document.querySelectorAll('body *')].map((el) => el.updateComplete));
  }, [html, setup]);
  await page.bringToFront();
};

// Where the page thinks the focus is, going through shadow roots.
const focusPath = (page) => page.evaluate(() => {
  const out = [];
  let a = document.activeElement;
  while (a) {
    out.push(`${a.localName}${a.getAttribute?.('role') ? `[role=${a.getAttribute('role')}]` : ''}`);
    a = a.shadowRoot?.activeElement;
  }
  return out.join(' > ');
});

test('select: NVDA reads the field, the list and the chosen value', async ({ page, nvda }) => {
  await mount(page,
    '<button id="before">Before</button><agtc-select label="Fruit" name="fruit" lang="en"></agtc-select><button id="after">After</button>',
    `document.querySelector('agtc-select').options = ['Apple','Apricot','Banana','Cherry'];`);
  await nvda.navigateToWebContent();
  await page.locator('#before').focus();
  await nvda.clearSpokenPhraseLog();

  const steps = [];
  const press = async (label, key) => {
    const t0 = Date.now(), before = (await nvda.spokenPhraseLog()).length;
    await nvda.press(key);
    await page.waitForTimeout(400);
    // Every phrase since the key, not only the last: the option may be spoken before something else.
    steps.push({ label, key, ms: Date.now() - t0, focus: await focusPath(page), said: await nvda.lastSpokenPhrase(), spoken: (await nvda.spokenPhraseLog()).slice(before) });
  };
  await press('Tab into the select', 'Tab');
  await press('open', 'Enter');
  await press('down', 'ArrowDown');
  await press('down', 'ArrowDown');
  await press('choose', 'Enter');
  await press('Tab out', 'Tab');

  save('select', { steps, all: await nvda.spokenPhraseLog() });
  // The focus must reach the next button, and the list must never take the focus.
  expect(steps.at(-1).focus).toBe('button');
  expect(steps[0].focus).toContain('agtc-select');
  expect(steps[0].said.toLowerCase()).toContain('fruit');
});

test('textarea: NVDA reads the field, then the count after a pause', async ({ page, nvda }) => {
  await mount(page, '<button id="before">Before</button><agtc-textarea label="Comment" name="c" maxlength="50" lang="en"></agtc-textarea><button id="after">After</button>');
  await nvda.navigateToWebContent();
  await page.locator('#before').focus();
  await nvda.clearSpokenPhraseLog();

  const marks = [];
  const mark = async (label) => marks.push({
    label,
    at: Date.now() - t0,
    count: (await nvda.spokenPhraseLog()).length,
    status: await page.evaluate(() => document.querySelector('agtc-textarea').shadowRoot.querySelector('[role=status]')?.textContent ?? null),
  });
  const t0 = Date.now();
  await nvda.press('Tab');
  await mark('entered the field');
  await nvda.type('Hello');
  await mark('typed Hello');
  await page.waitForTimeout(500);
  await mark('500 ms after the last key');
  await page.waitForTimeout(2500);
  await mark('3 s after the last key');
  await nvda.press('Tab');
  await mark('Tab out');
  save('textarea', { marks, all: await nvda.spokenPhraseLog() });
  expect(marks[0].count).toBeGreaterThan(0);
});

// Control: does this NVDA setup speak a plain live region at all, with the focus in a
// text field? Tells a component defect from an environment limit.
test('control: plain live regions next to a native textarea', async ({ page, nvda }) => {
  await mount(page, `<button id="before">Before</button>
    <label>Native <textarea id="t"></textarea></label>
    <div id="hidden" role="status" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></div>
    <div id="visible" role="status" aria-live="polite"></div>
    <div id="host"></div>`);
  // The same live region inside a shadow root, like the component.
  await page.evaluate(() => {
    const root = document.querySelector('#host').attachShadow({ mode: 'open' });
    root.innerHTML = '<span id="shadow" role="status" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></span>';
  });
  await nvda.navigateToWebContent();
  await page.locator('#before').focus();
  await nvda.press('Tab');
  await nvda.clearSpokenPhraseLog();
  const set = (sel, text) => page.evaluate(([s, t]) => {
    const el = s === 'shadow' ? document.querySelector('#host').shadowRoot.querySelector('#shadow') : document.querySelector(s);
    el.textContent = t;
  }, [sel, text]);
  const out = [];
  for (const [sel, text] of [['#hidden', 'hidden light dom'], ['#visible', 'visible light dom'], ['shadow', 'hidden shadow dom']]) {
    const before = (await nvda.spokenPhraseLog()).length;
    await set(sel, text);
    await page.waitForTimeout(2500);
    const log = await nvda.spokenPhraseLog();
    out.push({ region: sel, text, spoken: log.slice(before) });
  }
  save('control', out);
});

// Control for the open list: the same select-only combobox written by hand in plain DOM, following
// the APG pattern, with different ways of highlighting the first option. If NVDA speaks the option in one
// of them and not for agtc-select, that way is worth copying; if none, it is how NVDA treats a new list.
const HTML = `
  <button id="before">Before</button>
  <label id="l">Fruit</label>
  <div id="cb" role="combobox" tabindex="0" aria-labelledby="l" aria-controls="lb" aria-expanded="false">Choose</div>
  <div id="lb" role="listbox" aria-labelledby="l" hidden>
    <div id="o0" role="option">Apple</div><div id="o1" role="option">Apricot</div><div id="o2" role="option">Banana</div>
  </div>
  <button id="after">After</button>`;
const OPEN = {
  // Everything in the same tick, the list is shown first.
  'same-tick': `lb.hidden = false; cb.setAttribute('aria-expanded', 'true'); cb.setAttribute('aria-activedescendant', 'o0');`,
  // The highlighted option is named before the list is shown and expanded.
  'descendant-first': `cb.setAttribute('aria-activedescendant', 'o0'); lb.hidden = false; cb.setAttribute('aria-expanded', 'true');`,
  // The first option also carries aria-selected.
  'selected': `lb.hidden = false; cb.setAttribute('aria-expanded', 'true'); document.querySelector('#o0').setAttribute('aria-selected', 'true'); cb.setAttribute('aria-activedescendant', 'o0');`,
  // Named, then removed and named again after the list is settled.
  'renamed-300': `lb.hidden = false; cb.setAttribute('aria-expanded', 'true'); cb.setAttribute('aria-activedescendant', 'o0'); setTimeout(() => { cb.removeAttribute('aria-activedescendant'); setTimeout(() => cb.setAttribute('aria-activedescendant', 'o0'), 50); }, 300);`,
  // Expanded first; the option is named on the next frame and again 300 ms later.
  'next-frame': `lb.hidden = false; cb.setAttribute('aria-expanded', 'true'); requestAnimationFrame(() => cb.setAttribute('aria-activedescendant', 'o0'));`,
};
const code = (open, openKey) => `
  const cb = document.querySelector('#cb'), lb = document.querySelector('#lb');
  cb.addEventListener('keydown', (e) => {
    if (e.key === '${openKey}' && cb.getAttribute('aria-expanded') === 'false') { e.preventDefault(); ${open} }
  });`;

for (const [name, open] of Object.entries(OPEN)) {
  for (const key of name === 'same-tick' ? ['Enter', 'ArrowDown'] : ['Enter']) {
    test(`control: plain DOM combobox, ${name}, opened with ${key}`, async ({ page, nvda }) => {
      await mount(page, HTML, code(open, key));
      await nvda.navigateToWebContent();
      await page.locator('#before').focus();
      await nvda.clearSpokenPhraseLog();
      const steps = [];
      for (const [label, k] of [['Tab in', 'Tab'], ['open', key]]) {
        const before = (await nvda.spokenPhraseLog()).length;
        await nvda.press(k);
        await page.waitForTimeout(900);
        steps.push({ label, key: k, spoken: (await nvda.spokenPhraseLog()).slice(before) });
      }
      save(`control-combobox-${name}-${key}`, steps);
    });
  }
}
