import {expect, test} from '@playwright/test';

const secretPattern = /(api[_-]?key|secret|password|BEGIN (RSA |OPENSSH )?PRIVATE KEY|AKIA[0-9A-Z]{16})/i;

test('security: public pages do not expose secrets or unsafe blank links', async ({page, request}) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('ai-partner-language', 'es');
  });

  for (const path of ['/', '/en/', '/precios/', '/diagnostico/', '/privacidad/', '/en/privacy/']) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    expect(html, path).not.toMatch(secretPattern);
    expect(html, path).not.toContain('.env');
  }

  await page.goto('/');
  const unsafe = await page.locator('a[target="_blank"]').evaluateAll((anchors) =>
    anchors
      .filter((anchor) => {
        const rel = (anchor.getAttribute('rel') ?? '').toLowerCase();
        return !rel.includes('noreferrer') && !rel.includes('noopener');
      })
      .map((anchor) => (anchor as HTMLAnchorElement).href),
  );
  expect(unsafe, 'target=_blank links missing rel').toEqual([]);

  const missing = await request.get('/this-page-should-not-exist/');
  expect(missing.status()).toBe(404);
});
