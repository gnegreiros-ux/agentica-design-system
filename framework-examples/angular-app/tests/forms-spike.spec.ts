import { test, expect } from '@playwright/test';

// Characterises what Angular's built-in forms support does with the components today
// (see src/app/pages/forms-spike.ts). If a component later becomes form-associated or
// ships a ControlValueAccessor, the matching expectation here is meant to flip.
test.describe('forms spike: ngModel and reactive forms with ngDefaultControl', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/forms-spike');
  });

  test('agtc-input: view to model works, template-driven and reactive', async ({ page }) => {
    await page.getByLabel('Template-driven').fill('x1');
    await page.getByLabel('Reactive').fill('y1');
    await expect(page.getByTestId('model')).toContainText('"a":"x1","b":"y1"');
  });

  test('agtc-checkbox, agtc-toggle, agtc-radio-group: view to model does NOT work', async ({ page }) => {
    await page.getByRole('checkbox', { name: 'Checkbox' }).check({ force: true });
    await page.getByRole('switch', { name: 'Toggle' }).check({ force: true });
    await page.getByRole('radio', { name: 'Yearly' }).check({ force: true });
    await expect(page.getByTestId('model')).toContainText('"c":false,"t":false,"r":""');
  });

  test('model to view: works for agtc-input and agtc-radio-group, not for checkbox and toggle', async ({ page }) => {
    await page.getByRole('button', { name: 'Set from model' }).click();
    await expect(page.getByLabel('Template-driven')).toHaveValue('from-model');
    await expect(page.getByLabel('Reactive')).toHaveValue('from-model');
    await expect(page.getByRole('radio', { name: 'Yearly' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Checkbox' })).not.toBeChecked();
    await expect(page.getByRole('switch', { name: 'Toggle' })).not.toBeChecked();
  });
});
