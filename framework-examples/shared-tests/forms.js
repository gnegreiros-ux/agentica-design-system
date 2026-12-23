// /forms: a realistic form. The page reads its values from the native form on submit and
// shows them in [data-testid="submitted-values"] after "Submit"; "Reset" clears them.
export function formsTests(test, expect) {
  test.describe('forms', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/forms');
    });

    test('submitted values reflect what the user entered', async ({ page }) => {
      await page.getByLabel('Full name').fill('Ada Lovelace');
      await page.getByLabel('Email', { exact: true }).fill('ada@example.test');
      // force: the visible box, dot or track sits on top of the visually hidden native input
      await page.getByRole('checkbox', { name: 'I accept the terms' }).check({ force: true });
      await page.getByRole('radio', { name: 'Monthly' }).check({ force: true });
      await page.getByRole('switch', { name: 'Email notifications' }).check({ force: true });
      await page.getByRole('button', { name: 'Submit' }).click();

      const out = page.getByTestId('submitted-values');
      await expect(out).toContainText('"fullname": "Ada Lovelace"');
      await expect(out).toContainText('"email": "ada@example.test"');
      await expect(out).toContainText('"terms": true');
      await expect(out).toContainText('"plan": "monthly"');
      await expect(out).toContainText('"notifications": true');
    });

    test('reset clears the values', async ({ page }) => {
      await page.getByLabel('Full name').fill('Ada Lovelace');
      await page.getByRole('button', { name: 'Submit' }).click();
      await expect(page.getByTestId('submitted-values')).toContainText('Ada Lovelace');
      await page.getByRole('button', { name: 'Reset' }).click();
      await expect(page.getByTestId('submitted-values')).not.toContainText('Ada Lovelace');
      await expect(page.getByLabel('Full name')).toHaveValue('');
    });

    test('a disabled control cannot be changed', async ({ page }) => {
      await expect(page.getByRole('checkbox', { name: 'Locked option' })).toBeDisabled();
    });
  });
}
