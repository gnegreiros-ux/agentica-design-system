import { expect } from '@playwright/test';

// The drawings of the site are made when they become visible, and a full-page capture does not scroll: everything
// below the first screen would be an empty space, in the reference and in the comparison. This goes to each drawing,
// waits for it, comes back to the top, and fails if one is still empty.
export async function drawEverything(page) {
  for (const drawing of await page.locator('[data-drawing], canvas:visible').all()) {
    await drawing.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect.poll(() => drawing.evaluate(element => {
      if (element.tagName !== 'CANVAS') return element.childElementCount > 0;
      const { data } = element.getContext('2d').getImageData(0, 0, element.width, element.height);
      return data.some((value, i) => i % 4 === 3 && value > 0);
    }), { message: 'a drawing is still empty' }).toBe(true);
    // Two frames: the drawing is in the page, it must also be painted.
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  // Chromium leaves out of a full-page capture a canvas that is below the screen: its picture becomes its background.
  await page.evaluate(() => {
    for (const canvas of document.querySelectorAll('canvas')) {
      if (!canvas.width || canvas.getBoundingClientRect().top < window.innerHeight) continue;
      canvas.style.background = `url(${canvas.toDataURL()}) 0 0 / 100% 100% no-repeat`;
      canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
    }
  });
  // The ring of decisions changes with the repository: a tick turns solid when a decision becomes Active, a new one
  // adds a tick. It is drawn and checked above, then hidden (its space stays) so a decision never turns a reference red.
  await page.addStyleTag({ content: 'canvas[data-ring], #weave canvas { visibility: hidden !important; }' });
  await page.waitForLoadState('networkidle');
}
