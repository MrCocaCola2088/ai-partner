import {expect, test} from '@playwright/test';

test.use({viewport: {width: 390, height: 844}});

test('mobile: homepage fits the screen and keeps navigation usable', async ({page}) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('ai-partner-language', 'en');
  });
  await page.goto('/en/');

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, 'horizontal overflow').toBeLessThanOrEqual(1);

  await expect(page.getByRole('heading', {name: /your AI partner in Bolivia/i})).toBeVisible();
  await expect(page.getByRole('link', {name: 'Capabilities', exact: true})).toBeVisible();
  await expect(page.getByRole('button', {name: 'English'})).toBeVisible();
  await expect(page.getByRole('link', {name: /Get in touch/})).toBeVisible();

  await page.getByRole('button', {name: 'Other'}).click();
  await expect(page.getByRole('listbox')).toBeVisible();
  await expect(page.getByRole('option', {name: /Quechua/})).toBeVisible();
  await expect(page.getByRole('option', {name: /Aymara/})).toBeVisible();
});
