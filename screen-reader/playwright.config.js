import { defineConfig, devices } from '@playwright/test';
import { withGuidepup } from '@guidepup/playwright';

// Screen-reader checks with a real NVDA (Guidepup), Windows only. Separate from the main
// Playwright config: it forces headed browsers and one worker. Run through
// .github/workflows/screen-reader.yml (manual), never by `npm run playwright`.
export default withGuidepup(defineConfig({
  testDir: '.',
  timeout: 5 * 60 * 1000,
  retries: 1,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:8080' },
  projects: [{ name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }],
  webServer: {
    command: "npx serve ../site/dist -p 8080 --no-clipboard",
    url: 'http://localhost:8080',
    reuseExistingServer: true,
  },
}));
