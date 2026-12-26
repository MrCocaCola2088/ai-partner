import {expect, test} from '@playwright/test';

test.use({viewport: {width: 390, height: 844}});

test('mobile: homepage fits the screen and keeps navigation usable', async ({page}) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('ai-partner-language', 'en');
  });
  await page.goto('/en/');

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, 'horizontal overflow').toBeLessThanOrEqual(1);

  await expect(page.getByRole('heading', {name: /Your business answering WhatsApp/i})).toBeVisible();
  await expect(page.getByRole('button', {name: 'Open or close menu'})).toBeVisible();
  await page.getByRole('button', {name: 'Open or close menu'}).click();
  await expect(page.getByRole('navigation', {name: 'Main navigation'}).getByRole('link', {name: 'Plans', exact: true})).toBeVisible();
  await expect(page.getByRole('button', {name: 'English'})).toBeVisible();
  await expect(page.getByRole('navigation', {name: 'Main navigation'}).getByRole('link', {name: /Try the demo/})).toBeVisible();
  await expect(page.getByRole('region', {name: 'Quick actions'})).toBeVisible();
  await expect(page.getByRole('region', {name: 'Quick actions'}).getByRole('link', {name: 'Try the demo'})).toBeVisible();
  await expect(page.getByRole('region', {name: 'Quick actions'}).getByRole('link', {name: 'Diagnosis'})).toBeVisible();

  await page.getByRole('button', {name: 'Other'}).click();
  await expect(page.getByRole('listbox')).toBeVisible();
  await expect(page.getByRole('option', {name: /Quechua/})).toBeVisible();
  await expect(page.getByRole('option', {name: /Aymara/})).toBeVisible();
});
