import {expect, test, type Page} from '@playwright/test';

async function pinLanguage(page: Page, language: 'es' | 'en') {
  await page.addInitScript((value) => {
    window.localStorage.setItem('ai-partner-language', value);
    window.localStorage.setItem('ai-partner-cookie-consent', 'accepted');
  }, language);
}

const leftoverCaps = [
  '1 agente',
  '2 agentes',
  'Hasta 4 agentes',
  '1 agent',
  '2 agents',
  'Up to 4 agents',
];

test('Spanish plan tables show unlimited agents on every plan', async ({page}) => {
  await pinLanguage(page, 'es');

  for (const path of ['/', '/precios/']) {
    await page.goto(path);
    const agentsRow = page.getByRole('row', {name: /Agentes incluidos/});
    await expect(agentsRow.getByText('Agentes ilimitados')).toHaveCount(3);
    for (const cap of leftoverCaps) {
      await expect(page.getByText(cap, {exact: true})).toHaveCount(0);
    }
    await expect(page.getByText('USD 300').first()).toBeVisible();
    await expect(page.getByText('USD 600').first()).toBeVisible();
    await expect(page.getByText('USD 1000').first()).toBeVisible();
  }
});

test('English plan tables show unlimited agents on every plan', async ({page}) => {
  await pinLanguage(page, 'en');

  for (const path of ['/en/', '/en/precios/']) {
    await page.goto(path);
    const agentsRow = page.getByRole('row', {name: /Included agents/});
    await expect(agentsRow.getByText('Unlimited agents')).toHaveCount(3);
    for (const cap of leftoverCaps) {
      await expect(page.getByText(cap, {exact: true})).toHaveCount(0);
    }
  }
});

test('Bolivia SEO pages state that every plan includes unlimited agents', async ({page}) => {
  await pinLanguage(page, 'es');

  for (const path of ['/socio-de-ia-bolivia/', '/ai-partner-bolivia/']) {
    await page.goto(path);
    await expect(page.getByText(/agentes ilimitados/i).first()).toBeVisible();
    for (const cap of leftoverCaps) {
      await expect(page.getByText(cap, {exact: true})).toHaveCount(0);
    }
  }
});
