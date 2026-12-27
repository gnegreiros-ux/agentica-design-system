// ADR-115 — every built-in string has an English default and an attribute that replaces it.
import { test, expect } from '@playwright/test';

const markup = (fr) => {
  const attr = (name, value) => (fr ? `${name}="${value}"` : '');
  return `
    <form id="f">
      <agtc-input type="password" label="Secret" name="secret"
        ${attr('show-password-label', 'Afficher le mot de passe') /* lang-audit-ignore: French test fixture */}
        ${attr('hide-password-label', 'Masquer le mot de passe') /* lang-audit-ignore: French test fixture */}></agtc-input>
      <agtc-radio-group label="Plan" name="plan" required ${attr('required-message', 'Choisissez une option.')}>
        <agtc-radio value="monthly" label="Monthly"></agtc-radio>
      </agtc-radio-group>
    </form>
    <agtc-banner variant="danger" dismissible
      ${attr('close-label', 'Fermer')} ${attr('severity-label', 'Erreur : ')}>Body</agtc-banner>
    <agtc-button variant="critical" ${attr('confirm-label', 'Confirmer ?')}>Delete</agtc-button>
    <agtc-link href="https://example.org/" ${attr('new-tab-label', '(nouvel onglet)')}>Docs</agtc-link>
    <agtc-image src="/missing.png" width="100" height="100" ${attr('unavailable-label', 'Image non disponible')}></agtc-image>`;
};

const mount = async (page, html) => {
  await page.goto('/components/toggle.html');
  await page.waitForLoadState('networkidle');
  await page.evaluate(async (content) => {
    document.body.innerHTML = content;
    await Promise.all([...document.querySelectorAll('body *')].map((el) => el.updateComplete));
  }, html);
};

const requiredMessage = (page) =>
  page.evaluate(() => document.querySelector('agtc-radio-group')._internals.validationMessage);

const CASES = {
  'English defaults': {
    fr: false,
    show: 'Show password', hide: 'Hide password', required: 'Please select one of these options.',
    close: 'Close', severity: 'Error:', confirm: 'Confirm?', newTab: '(opens in a new tab)',
    unavailable: 'Image unavailable',
  },
  'attributes replace every string': {
    fr: true,
    show: 'Afficher le mot de passe', hide: 'Masquer le mot de passe', required: 'Choisissez une option.', // lang-audit-ignore: French test fixture
    close: 'Fermer', severity: 'Erreur :', confirm: 'Confirmer ?', newTab: '(nouvel onglet)',
    unavailable: 'Image non disponible',
  },
};

for (const [name, expected] of Object.entries(CASES)) {
  test(name, async ({ page }) => {
    await mount(page, markup(expected.fr));

    await page.getByRole('button', { name: expected.show }).click();
    await expect(page.getByRole('button', { name: expected.hide })).toBeVisible();

    expect(await requiredMessage(page)).toBe(expected.required);

    await expect(page.getByRole('button', { name: expected.close, exact: true })).toBeVisible();
    await expect(page.locator('agtc-banner .visually-hidden')).toHaveText(expected.severity);

    await page.getByRole('button', { name: 'Delete' }).click();
    await expect(page.locator('agtc-button .label')).toHaveText(expected.confirm);

    await expect(page.getByRole('link', { name: `Docs ${expected.newTab}` })).toBeVisible();
    await expect(page.getByRole('img', { name: expected.unavailable })).toBeVisible();
  });
}

test('a string changed after render is applied', async ({ page }) => {
  await mount(page, markup(false));
  await page.evaluate(async () => {
    const group = document.querySelector('agtc-radio-group');
    const banner = document.querySelector('agtc-banner');
    group.requiredMessage = 'Choisissez une option.';
    banner.setAttribute('close-label', 'Fermer');
    await Promise.all([group.updateComplete, banner.updateComplete]);
  });
  expect(await requiredMessage(page)).toBe('Choisissez une option.');
  await expect(page.getByRole('button', { name: 'Fermer', exact: true })).toBeVisible();
});

// The second click must be asked of screen reader users too, whatever names the button.
const CRITICAL = [
  { kind: 'named by its text', attrs: '', content: 'Delete', before: 'Delete', after: 'Confirmer ?' },
  { kind: 'with a label', attrs: 'label="Delete the folder"', content: 'Delete', before: 'Delete the folder', after: 'Confirmer ? Delete the folder' },
  { kind: 'icon only', attrs: 'icon-only icon="trash-2" label="Delete the file"', content: '', before: 'Delete the file', after: 'Confirmer ? Delete the file' },
];

for (const { kind, attrs, content, before, after } of CRITICAL) {
  test(`a critical button ${kind} announces the confirmation request`, async ({ page }) => {
    await mount(page, `<agtc-button variant="critical" confirm-label="Confirmer ?" ${attrs}>${content}</agtc-button>`);
    const button = page.locator('agtc-button button');
    const status = page.locator('agtc-button [role="status"]');

    await expect(button).toHaveAccessibleName(before);
    await expect(status).toHaveText('');

    await button.click();
    await expect(button).toHaveAccessibleName(after);
    await expect(status).toHaveText('Confirmer ?');

    await button.press('Escape');
    await expect(button).toHaveAccessibleName(before);
    await expect(status).toHaveText('');
  });
}

// Without `decorative`, the internal name of the icon is read before the text.
test('the icon of a button is never read', async ({ page }) => {
  await mount(page, `
    <agtc-button icon="trash-2" icon-suffix="arrow-right">Delete</agtc-button>
    <agtc-button icon="trash-2" icon-only label="Remove"></agtc-button>`);
  await expect(page.getByRole('button')).toHaveCount(2);
  await expect(page.getByRole('button').nth(0)).toHaveAccessibleName('Delete');
  await expect(page.getByRole('button').nth(1)).toHaveAccessibleName('Remove');
  await expect(page.getByRole('img')).toHaveCount(0);
});
