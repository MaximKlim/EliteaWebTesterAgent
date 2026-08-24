import { test, expect } from '@playwright/test';

test.describe('EPAM - Services > Client Work', () => {
  test('Navigate from home to Client Work and verify heading', async ({ page }) => {
    // 1. Navigate to https://www.epam.com/
    await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

    // 2. Expand browser window.
    await page.setViewportSize({ width: 1920, height: 1080 });

    // 3. Select "Services" from the header menu.
    // Using a stable selector for the top navigation bar.
    await page
      .locator("nav[aria-label='Main navigation'] a.top-navigation__item-link[href='/services']")
      .click();

    await expect(page).toHaveURL(/\/services\/?$/);

    // 4. Click the "Explore Our Client Work" link.
    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

    // 5. Verify that the "Client Work" text is visible on the page.
    await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
  });
});
