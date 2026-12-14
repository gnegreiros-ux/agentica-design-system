import { TAGS } from './tags.js';

// /kitchen-sink: every component rendered once; each one must be defined and upgraded.
export function kitchenSinkTests(test, expect) {
  test.describe('kitchen-sink', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/kitchen-sink');
    });

    for (const tag of TAGS) {
      test(`${tag} is rendered, defined and upgraded`, async ({ page }) => {
        const el = page.locator(`main ${tag}`).first();
        await expect(el).toBeAttached();
        const state = await el.evaluate((node) => ({
          defined: Boolean(customElements.get(node.localName)),
          upgraded: Boolean(node.shadowRoot),
        }));
        expect(state).toEqual({ defined: true, upgraded: true });
      });
    }
  });
}
