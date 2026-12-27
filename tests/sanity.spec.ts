import {expect, test} from '@playwright/test';

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('ai-partner-language', 'es');
  });
});

test('sanity: key pages return 200 and show the brand', async ({page, request}) => {
  for (const path of ['/', '/en/', '/precios/', '/en/precios/', '/blog/', '/privacidad/', '/en/privacy/']) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }

  await page.goto('/');
  await expect(page.locator('header').getByRole('link', {name: 'AI Partner.'})).toBeVisible();
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('header nav')).toBeVisible();
  await expect(page.locator('footer')).toBeVisible();
});
