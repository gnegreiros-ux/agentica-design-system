// /events: component events are logged to [data-testid="event-log"], one line per event:
// "<event name> <tag> <detail as JSON>".
export function eventsTests(test, expect) {
  test.describe('events', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/events');
    });

    test('typing in an input fires agtc-input, leaving it fires agtc-change', async ({ page }) => {
      const log = page.getByTestId('event-log');
      await page.getByLabel('Search').fill('tokens');
      await expect(log).toContainText('agtc-input agtc-input');
      await page.getByLabel('Search').blur();
      await expect(log).toContainText('agtc-change agtc-input');
    });

    test('a button fires agtc-click', async ({ page }) => {
      await page.getByRole('button', { name: 'Click me' }).click();
      await expect(page.getByTestId('event-log')).toContainText('agtc-click agtc-button');
    });

    test('a toggle fires agtc-change with its checked state', async ({ page }) => {
      // force: the visible switch track sits on top of the visually hidden native input
      await page.getByRole('switch', { name: 'Dark mode' }).check({ force: true });
      await expect(page.getByTestId('event-log')).toContainText('agtc-change agtc-toggle');
      await expect(page.getByTestId('event-log')).toContainText('"checked":true');
    });

    test('tabs fire change with the selected value', async ({ page }) => {
      await page.getByRole('tab', { name: 'Tokens' }).click();
      await expect(page.getByTestId('event-log')).toContainText('change agtc-tabs {"value":"tokens"}');
    });
  });
}
