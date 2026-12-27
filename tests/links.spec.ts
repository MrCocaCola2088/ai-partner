import {expect, test, type APIRequestContext, type Page} from '@playwright/test';

const pages = [
  '/',
  '/en/',
  '/precios/',
  '/en/precios/',
  '/blog/',
  '/en/blog/',
  '/diagnostico/',
  '/agente-ia-whatsapp/',
  '/ia-para-clinicas/',
  '/tecnologias/',
  '/privacidad/',
  '/en/privacy/',
  '/socio-de-ia-bolivia/',
  '/ai-partner-bolivia/',
] as const;

async function pinLanguage(page: Page, language: 'es' | 'en') {
  await page.addInitScript((value) => {
    window.localStorage.setItem('ai-partner-language', value);
  }, language);
}

async function collectHrefs(page: Page) {
  return page.locator('a[href]').evaluateAll((anchors) =>
    anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
  );
}

async function expectReachable(request: APIRequestContext, href: string, label: string) {
  const url = new URL(href);
  if (url.protocol === 'mailto:' || url.protocol === 'tel:') return;
  if (url.hostname === 'wa.me' || url.hostname.endsWith('whatsapp.com')) {
    const response = await request.get(href, {maxRedirects: 5});
    expect(response.status(), label).toBeLessThan(400);
    return;
  }
  if (url.origin !== 'http://127.0.0.1:3000' && url.origin !== 'http://localhost:3000') {
    const response = await request.get(href, {maxRedirects: 5});
    expect(response.status(), label).toBeLessThan(400);
    return;
  }

  const response = await request.get(url.pathname);
  expect(response.status(), label).toBe(200);
}

test('smoke: homepage sections and language toggle are visible', async ({page}) => {
  await pinLanguage(page, 'en');
  const response = await page.goto('/en/');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', {name: /your AI partner in Bolivia/i})).toBeVisible();
  await expect(page.getByRole('navigation', {name: 'Main navigation'}).getByRole('link', {name: 'Plans', exact: true})).toBeVisible();
  await expect(page.getByRole('navigation', {name: 'Main navigation'}).getByRole('link', {name: 'Blog', exact: true})).toBeVisible();
  await expect(page.getByRole('button', {name: 'Español'})).toBeVisible();
  await expect(page.getByRole('button', {name: 'English'})).toBeVisible();
  await expect(page.locator('#proceso')).toBeVisible();
  await expect(page.locator('#rubros')).toBeVisible();
  await expect(page.locator('#planes')).toBeVisible();
  await expect(page.locator('#contacto')).toBeVisible();
  await expect(page.locator('.consulting-contact-form')).toBeVisible();
  await expect(page.getByRole('link', {name: /Try the WhatsApp demo \(free\)/i}).first()).toBeVisible();
});

test('every homepage and key-page hyperlink checks out', async ({page, request}) => {
  const seen = new Set<string>();

  for (const path of pages) {
    await pinLanguage(page, path.startsWith('/en') ? 'en' : 'es');
    const landing = await page.goto(path);
    expect(landing, path).not.toBeNull();
    expect(landing!.status(), path).toBe(200);

    for (const href of await collectHrefs(page)) {
      if (seen.has(href)) continue;
      seen.add(href);
      await expectReachable(request, href, `${path} -> ${href}`);
    }
  }

  expect(seen.size).toBeGreaterThan(10);
});
