import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

// The nine marketing pages (site/marketing/): their demos show a rule at work, so a demo that no
// longer works makes the page say something false.

const visible = (page, selector) =>
  page.locator(selector).evaluateAll(all => all.filter(el => el.checkVisibility()).map(el => el.innerText.trim()));
// Both languages are in the page: compare the text on screen, not the hidden one.
const shown = { useInnerText: true };
const segment = (page, label) => page.locator('main agtc-segmented').getByText(label, { exact: true });

test.describe('Home', () => {
  test('the slider goes from the first decision to the latest, in both languages', async ({ page }) => {
    await page.goto('/');
    const slider = page.locator('.weave input');
    const title = page.locator('.weave [data-text=title]:visible');

    await slider.focus();
    await page.keyboard.press('Home');
    await expect(slider).toHaveAttribute('aria-valuetext', /^Decision 001, .+, May \d+, 2026$/);
    await expect(title).toHaveAttribute('href', 'decisions/adr-001.html');

    await page.click('.lang-switch button');
    await expect(slider).toHaveAttribute('aria-valuetext', /^Décision 001, .+ mai 2026$/); // lang-audit-ignore: French interface text under test
    await slider.focus();
    await page.keyboard.press('End');
    await expect(title).not.toHaveAttribute('href', 'decisions/adr-001.html');
  });

  // Safari on an iPhone empties a canvas when memory is short. The scale goes with the drawing.
  test('the drawings come back at the same size after the browser empties them', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, reducedMotion: 'reduce' });
    const page = await context.newPage();
    for (const url of ['/', '/tokens/']) {
      await page.goto(url);
      const canvas = page.locator('main canvas').first();
      await canvas.scrollIntoViewIfNeeded();
      const image = () => canvas.evaluate(element => element.toDataURL());
      await expect.poll(async () => await image() === await image()).toBe(true);
      const before = await image();
      await canvas.evaluate(element => {
        element.getContext('2d').reset();
        element.dispatchEvent(new Event('contextrestored'));
      });
      await expect.poll(async () => await image() === before, url).toBe(true);
    }
    await context.close();
  });

  test('the critical button asks for confirmation before it deletes', async ({ page }) => {
    await page.goto('/');
    const button = page.locator('.rules agtc-button[variant=critical]');

    await button.click();
    await expect(button).not.toContainText('Folder deleted', shown);
    // The component ignores a double click: the second one counts only after a pause (ADR-005).
    await page.waitForTimeout(700);
    await button.click();
    await expect(button).toContainText('Folder deleted', shown);
    await expect(button).toContainText('Delete the folder', { ...shown, timeout: 5000 });
  });
});

test('Why: the button without the rule deletes in one click', async ({ page }) => {
  await page.goto('/pourquoi.html');
  const button = page.locator('[data-no-rule]');
  await button.click();
  await expect(button).toHaveText('Folder deleted', shown);
  await expect(button).toHaveText('Delete the folder', { ...shown, timeout: 5000 });
});

test('Architecture: another hue changes the demo and nothing else', async ({ page }) => {
  await page.goto('/architecture.html');
  const color = selector => page.locator(selector).first()
    .evaluate(el => getComputedStyle(el.shadowRoot.querySelector('button')).backgroundColor);
  const [trial, table] = ['.trial .live agtc-button', '.rules agtc-button'];
  const before = await color(trial);

  await segment(page, 'Crimson 11').click();
  await expect.poll(() => color(trial)).not.toBe(before);
  expect(await color(table)).toBe(before);
  expect((await visible(page, '.chain')).join()).toContain('crimson.11');
});

test('Quality: the contrast check answers for the chosen gray, in both themes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/qualite.html');
  const answer = async () => (await visible(page, '[data-answer]')).join();
  expect(await answer()).toMatch(/^\d+\.\d+ to 1\. The check passes/);

  const inLight = await answer();
  await page.click('[data-theme-toggle]');
  await expect.poll(answer).not.toBe(inLight);
  await page.click('[data-theme-toggle]');

  await page.locator('.grays button').nth(8).click();
  expect(await answer()).toContain('The check fails');
  await expect(page.locator('.grays [aria-pressed=true]')).toHaveCount(1);
});

test('AI: the choice stays when the language changes', async ({ page }) => {
  await page.goto('/ia.html');
  await segment(page, 'Error').click();
  await page.click('.lang-switch button');
  const intentions = await visible(page, '.intention');
  expect(intentions).toHaveLength(1);
  expect(intentions[0]).toContain('color.feedback.danger');
});

// Designers and developers each have a section of their own, and every page that names one leads to it.
test('designers and developers: each link leads to a section of Get started', async ({ page }) => {
  for (const [path, count] of [['/', 2], ['/get-started.html', 2], ['/documentation.html', 2], ['/resources.html', 2]]) {
    await page.goto(path);
    const targets = await page.locator('main a[href*="#designers"], main a[href*="#developers"]').evaluateAll(all => all.map(a => a.getAttribute('href').split('#')[1]));
    expect(targets.sort(), path).toHaveLength(count);
    expect(new Set(targets), path).toEqual(new Set(['designers', 'developers']));
  }
  await page.goto('/get-started.html');
  for (const [name, id] of [['Designers', 'designers'], ['Developers', 'developers']]) {
    await page.getByRole('navigation', { name: 'Choose your craft' }).getByRole('link', { name }).click();
    await expect(page.locator(`#${id}`).getByRole('heading', { name, level: 2 })).toBeInViewport();
  }
});

// Marketing and product are two contexts of the same system: the guide installs, loads and applies both typefaces.
test('Get started: the guide covers the typefaces of both contexts', async ({ page }) => {
  await page.goto('/get-started.html');
  const codes = page.locator('.steps pre.code-block:visible');
  await expect(codes.filter({ hasText: 'npm install' })).toContainText(/atkinson-hyperlegible [\s\S]*atkinson-hyperlegible-mono [\s\S]*special-gothic/);
  await expect(codes.filter({ hasText: "import '@fontsource" })).toContainText(/atkinson-hyperlegible\/400[\s\S]*special-gothic\/400/);
  await segment(page, 'Angular').click();
  await expect(codes.filter({ hasText: '"styles"' })).toContainText(/atkinson-hyperlegible\/400[\s\S]*special-gothic\/400/);
  // Every token named by the example exists.
  const css = await codes.filter({ hasText: 'body {' }).locator('code').innerText();
  const names = css.match(/--agtc-[\w-]+/g);
  expect(names).toHaveLength(2);
  const values = await page.evaluate(all => all.map(name => getComputedStyle(document.documentElement).getPropertyValue(name)), names);
  expect(values[0]).toContain('Atkinson Hyperlegible');
  expect(values[1]).toContain('Special Gothic');
  // The same button takes the typeface of its context.
  const faces = await page.locator('.typefaces agtc-button').evaluateAll(all => all.map(el => getComputedStyle(el.shadowRoot.querySelector('button')).fontFamily));
  expect(faces[0]).toContain('Atkinson Hyperlegible');
  expect(faces[1]).toContain('Special Gothic');
});

// The guide tells designers which text styles to take: the folders it names exist, each in the typeface of its context.
test('Get started: the text styles named to designers exist in the library file', async ({ page }) => {
  const { typography } = JSON.parse(readFileSync('tokens/figma-text-styles.json', 'utf8'));
  const styles = group => Object.values(group).flatMap(entry => (entry.$value ? [entry.$value] : styles(entry)));
  const { marketing, ...product } = typography;
  await page.goto('/get-started.html');
  const lines = page.locator('#designers .lines li');
  for (const [folder, name, group] of [['typography/', 'Product', product], ['typography/marketing/', 'Marketing', marketing]]) {
    const line = lines.filter({ hasText: name }).filter({ has: page.getByText(folder, { exact: true }) });
    await expect(line).toHaveCount(1);
    const families = new Set(styles(group).map(style => style.fontFamily));
    expect(families.size, folder).toBe(1);
    await expect(line).toContainText([...families][0]);
  }
  // The marketing titles have the size of their tokens.
  for (const level of ['hero', 'display']) {
    const size = await page.evaluate(name => { const probe = document.body.appendChild(document.createElement('i')); probe.style.fontSize = `var(${name})`; return parseFloat(getComputedStyle(probe).fontSize); }, `--agtc-semantic-marketing-typography-${level}-size`);
    expect(Number(marketing[level].$value.fontSize), level).toBe(size);
  }
});

test('Get started: each environment shows its own code', async ({ page }) => {
  await page.goto('/get-started.html');
  for (const [label, text] of [['Angular', 'angular.json'], ['Vue', 'isCustomElement'], ['React', 'React 19'], ['HTML', 'link']]) {
    await segment(page, label).click();
    await expect.poll(async () => (await visible(page, '[data-for=environment]')).join('\n').replace(/\u00a0/g, ' ')).toContain(text);
    expect(await visible(page, '[data-for=environment]')).toHaveLength(3);
  }
});

test('Documentation: the search finds pages and decisions in either language', async ({ page }) => {
  await page.goto('/documentation.html');
  const field = page.locator('#find input');

  await field.fill('couleur');
  await expect(page.locator('#found li:visible').filter({ hasText: 'Color' }).first()).toBeVisible();
  await expect(page.locator('#shelves')).toBeHidden();

  await field.fill('decision 005');
  await expect(page.locator('#found a').first()).toHaveAttribute('href', 'decisions/adr-005.html');

  await field.fill('zzzz');
  await expect(page.locator('#found')).toContainText('No page found');

  await field.fill('');
  await expect(page.locator('#shelves')).toBeVisible();
});

test('Figma library: the variant shows on both sides', async ({ page }) => {
  await page.goto('/resources.html');
  await segment(page, 'Critical').click();
  const pairs = await visible(page, '.pair');
  expect(pairs).toHaveLength(1);
  expect(pairs[0]).toContain('variant="critical"');
});

// Drawings take their colors from custom properties: a name that no rule defines paints black.
test('every color a drawing asks for exists', async ({ page }) => {
  for (const path of ['/', '/pourquoi.html', '/architecture.html', '/qualite.html', '/ia.html', '/documentation.html', '/resources.html']) {
    await page.goto(path);
    await expect(page.locator('.drawing svg').first()).toBeAttached();
    const missing = await page.locator('.drawing svg').evaluateAll(all => all.flatMap(svg => {
      const style = getComputedStyle(svg);
      const names = new Set([...svg.innerHTML.matchAll(/var\((--[\w-]+)/g)].map(match => match[1]));
      return [...names].filter(name => !style.getPropertyValue(name).trim());
    }));
    expect(missing, path).toEqual([]);
  }
});
