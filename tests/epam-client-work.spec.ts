import { chromium, expect, test } from '@playwright/test';

test('EPAM: navigate Services -> Explore Our Client Work -> Client Work visible', async () => {
  const browser = await chromium.launch();

  try {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
    });

    const page = await context.newPage();

    await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

    // If cookie consent appears, accept it (best-effort).
    const cookieAccept = page.getByRole('button', { name: /accept/i });
    if (await cookieAccept.isVisible().catch(() => false)) {
      await cookieAccept.click();
    }

    // Select "Services" from the header menu.
    await page.locator('a.top-navigation__item-link:has-text("Services")').click();

    // Click the "Explore Our Client Work" link.
    await page.locator('a:has-text("Explore Our Client Work")').click();

    // Verify that the "Client Work" text is visible on the page.
    await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
  } finally {
    // Always close the browser once the test scenario is executed.
    await browser.close();
  }
});
