import {expect, test, type Page, type APIRequestContext} from '@playwright/test';

const homes = ['/', '/en/'] as const;

async function tabLinks(page: Page) {
  return page.locator('header nav a').evaluateAll((anchors) =>
    anchors.map((anchor) => ({
      name: (anchor.textContent ?? '').replace(/\s+/g, ' ').trim(),
      href: (anchor as HTMLAnchorElement).href,
    })),
  );
}

async function expectOk(request: APIRequestContext, pathname: string, label: string) {
  const response = await request.get(pathname);
  expect(response.status(), label).toBe(200);
}

test('navigation tabs return 200', async ({page, request}) => {
  for (const home of homes) {
    await page.addInitScript((language) => {
      window.localStorage.setItem('ai-partner-language', language);
    }, home === '/en/' ? 'en' : 'es');
    const landing = await page.goto(home);
    expect(landing, home).not.toBeNull();
    expect(landing!.status(), home).toBe(200);

    const links = await tabLinks(page);
    expect(links.length, `${home} nav tabs`).toBeGreaterThanOrEqual(3);

    const seen = new Set<string>();
    for (const link of links) {
      const url = new URL(link.href);
      expect(url.origin, link.name).toBe(new URL(page.url()).origin);
      const key = `${url.pathname}${url.hash}`;
      if (seen.has(key)) continue;
      seen.add(key);

      await expectOk(request, url.pathname, `${link.name} ${url.pathname}`);

      if (url.hash) {
        const section = await page.goto(`${url.pathname}${url.hash}`);
        if (section) expect(section.status(), link.name).toBe(200);
        await expect(page.locator(url.hash), link.name).toBeVisible();
      }
    }

    await expect(page.getByRole('button', {name: 'Español'})).toBeVisible();
    await expect(page.getByRole('button', {name: 'English'})).toBeVisible();
    await expect(page.getByRole('button', {name: /Other|Otro/})).toBeVisible();
  }
});
