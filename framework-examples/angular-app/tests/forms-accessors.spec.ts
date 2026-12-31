import { test, expect } from '@playwright/test';

// The ControlValueAccessor directives of src/app/agentica-forms.ts (decision: option C of the
// forms ticket). Contrast with forms-spike.spec.ts, which records the behaviour without them.
test.describe('forms: Agentica value accessors', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/forms-accessors');
  });

  test('view to model, with validity and dirty state', async ({ page }) => {
    await expect(page.getByTestId('state')).toHaveText('{"valid":false,"dirty":false,"touched":false}');
    await page.getByLabel('Full name').fill('Ada');
    await page.getByRole('checkbox', { name: 'Terms' }).check({ force: true });
    await page.getByRole('switch', { name: 'Alerts' }).check({ force: true });
    await page.getByRole('radio', { name: 'Yearly' }).click();
    await page.getByRole('combobox', { name: 'Fruit' }).click();
    await page.getByRole('option', { name: 'Cherry' }).click();
    await page.getByLabel('Nickname').fill('ada');
    await expect(page.getByTestId('model')).toHaveText(
      '{"name":"Ada","terms":true,"alerts":true,"plan":"yearly","fruit":"Cherry","nickname":"ada"}',
    );
    await expect(page.getByTestId('state')).toHaveText('{"valid":true,"dirty":true,"touched":true}');
  });

  test('leaving a field marks the form touched', async ({ page }) => {
    await page.getByLabel('Full name').focus();
    await page.getByLabel('Nickname').focus();
    await expect(page.getByTestId('state')).toContainText('"touched":true');
  });

  test('model to view, then reset', async ({ page }) => {
    await page.getByRole('button', { name: 'Set from model' }).click();
    await expect(page.getByLabel('Full name')).toHaveValue('from-model');
    await expect(page.getByLabel('Nickname')).toHaveValue('nick');
    await expect(page.getByRole('checkbox', { name: 'Terms' })).toBeChecked();
    await expect(page.getByRole('switch', { name: 'Alerts' })).toBeChecked();
    await expect(page.getByRole('radio', { name: 'Yearly' })).toBeChecked();
    await expect(page.getByRole('combobox', { name: 'Fruit' })).toContainText('Banana');

    await page.getByRole('button', { name: 'Reset' }).click();
    await expect(page.getByLabel('Full name')).toHaveValue('');
    await expect(page.getByRole('checkbox', { name: 'Terms' })).not.toBeChecked();
    await expect(page.getByRole('switch', { name: 'Alerts' })).not.toBeChecked();
    await expect(page.getByRole('radio', { name: 'Yearly' })).not.toBeChecked();
    await expect(page.getByRole('combobox', { name: 'Fruit' })).not.toContainText('Banana');
  });

  test('a disabled form disables the controls', async ({ page }) => {
    await page.getByRole('button', { name: 'Disable' }).click();
    await expect(page.getByLabel('Full name')).toBeDisabled();
    await expect(page.getByRole('checkbox', { name: 'Terms' })).toBeDisabled();
    await expect(page.getByRole('switch', { name: 'Alerts' })).toBeDisabled();
    await expect(page.getByRole('combobox', { name: 'Fruit' })).toBeDisabled();
  });

  test('a disabled form ignores clicks on the radio options', async ({ page }) => {
    await page.getByRole('button', { name: 'Disable' }).click();
    await page.getByRole('radio', { name: 'Yearly' }).click({ force: true });
    await expect(page.getByRole('radio', { name: 'Yearly' })).not.toBeChecked({ timeout: 1000 });
  });
});
