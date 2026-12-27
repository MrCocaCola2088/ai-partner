import {expect, test} from '@playwright/test';

const articles = [
  {
    path: '/blog/whatsapp-sin-respuesta-fuera-de-horario-bolivia/',
    heading: /WhatsApp sin respuesta de noche/i,
    internal: ['/agente-ia-whatsapp/', '/precios/', '/diagnostico/'],
  },
  {
    path: '/blog/automatizar-citas-precios-whatsapp-clinicas-consultorios/',
    heading: /automatizar citas, precios y precalificación/i,
    internal: ['/ia-para-clinicas/', '/precios/', '/diagnostico/'],
  },
] as const;

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('ai-partner-language', 'es');
    window.localStorage.setItem('ai-partner-cookie-consent', 'accepted');
  });
});

test('blog index lists the new Spanish SEO articles', async ({page}) => {
  await page.goto('/blog/');
  await expect(page.getByRole('link', {name: /WhatsApp sin respuesta de noche/i})).toBeVisible();
  await expect(page.getByRole('link', {name: /automatizar citas, precios y precalificación/i})).toBeVisible();
});

for (const article of articles) {
  test(`article renders with CTAs: ${article.path}`, async ({page}) => {
    const response = await page.goto(article.path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', {level: 1, name: article.heading})).toBeVisible();
    const jsonLdBlocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLdBlocks.some((block) => block.includes('BlogPosting'))).toBe(true);

    for (const href of article.internal) {
      await expect(page.locator(`a[href="${href}"], a[href="${href.slice(0, -1)}"]`).first()).toBeVisible();
    }

    const demo = page.locator('a[href*="wa.me/59177056858"][href*="text="]').first();
    await expect(demo).toBeVisible();
    await expect(page.getByRole('link', {name: /diagnóstico/i}).first()).toBeVisible();
  });
}

test('new articles fit a mobile viewport', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  for (const article of articles) {
    await page.goto(article.path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, article.path).toBeLessThanOrEqual(1);
    await expect(page.getByRole('heading', {level: 1})).toBeVisible();
  }
});
