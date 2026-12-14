// Every page must load without console errors or uncaught exceptions.
export function consoleTests(test, expect, routes = ['/', '/kitchen-sink', '/forms', '/events']) {
  test.describe('console', () => {
    for (const route of routes) {
      test(`${route} has no console errors`, async ({ page }) => {
        const problems = [];
        page.on('pageerror', (err) => problems.push(`pageerror: ${err.message}`));
        page.on('console', (msg) => {
          if (msg.type() === 'error') problems.push(`console.error: ${msg.text()}`);
        });
        await page.goto(route);
        await page.waitForLoadState('networkidle');
        expect(problems).toEqual([]);
      });
    }
  });
}
