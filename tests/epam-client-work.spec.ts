import { test, expect } from '@playwright/test';

test.describe('EPAM - Services > Client Work', () => {
  test('Navigate from home to Client Work and verify heading', async ({ page }) => {
    // Keep a handle to the underlying browser and explicitly close it at the end
    // (requirement: always close the browser once the test scenario is executed).
    const browser = page.context().browser();

    try {
      // 1. Navigate to https://www.epam.com/
      await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

      // 2. Expand browser window.
      await page.setViewportSize({ width: 1920, height: 1080 });

      // 3. Select "Services" from the header menu.
      await page.getByRole('link', { name: 'Services' }).first().click();
      await expect(page).toHaveURL(/\/services\/?$/);

      // 4. Click the "Explore Our Client Work" link.
      await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
      await expect(page).toHaveURL(/\/services\/client-work\/?$/);

      // 5. Verify that the "Client Work" text is visible on the page.
      await expect(page.getByRole('heading', { name: /Client Work/i })).toBeVisible();
    } finally {
      await browser?.close().catch(() => {
        // no-op: browser may be already closed by the runner
      });
    }
  });
});
