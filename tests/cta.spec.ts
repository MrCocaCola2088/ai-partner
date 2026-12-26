import {expect, test, type Page} from '@playwright/test';

async function pinSpanish(page: Page) {
  await page.addInitScript(() => {
    window.localStorage.setItem('ai-partner-language', 'es');
    window.localStorage.setItem('ai-partner-cookie-consent', 'accepted');
  });
}

test('homepage CTAs use the optimized copy, prefills, and diagnosis paths', async ({page}) => {
  await pinSpanish(page);
  await page.goto('/');

  await expect(page.getByRole('link', {name: 'Ver demo por WhatsApp', exact: true})).toBeVisible();
  await expect(page.getByRole('link', {name: 'o pedí tu diagnóstico gratis'})).toHaveAttribute('href', /\/diagnostico\/?$/);
  await expect(page.locator('header').getByRole('link', {name: /Probá la demo/})).toHaveAttribute(
    'href',
    /wa\.me\/59177056858\?text=/,
  );

  const heroDemo = page.getByRole('link', {name: /Probá la demo en WhatsApp \(gratis\)/});
  await expect(heroDemo).toBeVisible();
  await expect(heroDemo).toHaveAttribute(
    'href',
    `https://wa.me/59177056858?text=${encodeURIComponent('Hola, quiero probar la demo del agente de IA para mi negocio.')}`,
  );

  await expect(page.getByRole('link', {name: 'Quiero mi agente — diagnóstico gratis'})).toHaveAttribute(
    'href',
    /\/diagnostico\/?$/,
  );

  await expect(page.getByRole('link', {name: 'Empezar con Básico por WhatsApp'})).toHaveAttribute(
    'href',
    `https://wa.me/59177056858?text=${encodeURIComponent('Hola, quiero empezar con el plan Básico (USD 250/mes). Mi negocio es: ___')}`,
  );
  await expect(page.getByRole('link', {name: 'Empezar con Crecimiento por WhatsApp'})).toHaveAttribute(
    'href',
    `https://wa.me/59177056858?text=${encodeURIComponent('Hola, quiero empezar con el plan Crecimiento (USD 500/mes). Mi negocio es: ___')}`,
  );
  await expect(page.getByRole('link', {name: 'Hablar sobre Pro por WhatsApp'})).toHaveAttribute(
    'href',
    `https://wa.me/59177056858?text=${encodeURIComponent('Hola, quiero hablar sobre el plan Pro (USD 900/mes). Mi negocio es: ___')}`,
  );

  await expect(page.getByRole('link', {name: 'Agendá una llamada de 15 min'})).toHaveAttribute(
    'href',
    'https://calclear.app/s/eduardourzua2088/llamada-de-descubrimiento',
  );

  const footerWhatsapp = page.locator('footer').getByRole('link', {name: 'Escribinos por WhatsApp'});
  await expect(footerWhatsapp).toHaveAttribute(
    'href',
    `https://wa.me/59177056858?text=${encodeURIComponent('Hola, quiero probar la demo del agente de IA para mi negocio.')}`,
  );
});

test('diagnostico form keeps core fields required and makes phone and email optional', async ({page}) => {
  await pinSpanish(page);
  await page.goto('/diagnostico/');

  const form = page.locator('form');
  await expect(form.getByLabel('Nombre')).toHaveAttribute('required', '');
  await expect(form.getByLabel('Empresa')).toHaveAttribute('required', '');
  await expect(form.getByLabel(/Qué necesitás/)).toHaveAttribute('required', '');
  await expect(form.getByLabel(/Celular/)).not.toHaveAttribute('required', '');
  await expect(form.getByLabel(/Correo/)).not.toHaveAttribute('required', '');
  await expect(form.getByRole('button', {name: 'Quiero mi diagnóstico por WhatsApp'})).toBeVisible();

  await page.setViewportSize({width: 390, height: 844});
  const submit = form.getByRole('button', {name: 'Quiero mi diagnóstico por WhatsApp'});
  await submit.scrollIntoViewIfNeeded();
  const submitBox = await submit.boundingBox();
  const barBox = await page.getByRole('region', {name: 'Acciones rápidas'}).boundingBox();
  expect(submitBox && barBox && submitBox.y + submitBox.height <= barBox.y).toBeTruthy();
});

test('mobile sticky CTA bar is visible on a phone viewport and hidden on desktop', async ({page}) => {
  await pinSpanish(page);
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/');

  const bar = page.getByRole('region', {name: 'Acciones rápidas'});
  await expect(bar).toBeVisible();
  await expect(bar.getByRole('link', {name: 'Probá la demo'})).toHaveAttribute('href', /wa\.me\/59177056858\?text=/);
  await expect(bar.getByRole('link', {name: 'Diagnóstico'})).toHaveAttribute('href', /\/diagnostico\/?$/);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);

  await page.evaluate(() => document.fonts.ready);
  const heroBox = await page.getByRole('link', {name: /Probá la demo en WhatsApp \(gratis\)/}).boundingBox();
  const barBox = await bar.boundingBox();
  expect(heroBox, 'hero CTA box').toBeTruthy();
  expect(barBox, 'sticky bar box').toBeTruthy();
  expect(
    heroBox!.y + heroBox!.height,
    `hero CTA bottom ${heroBox!.y + heroBox!.height} should sit above sticky bar ${barBox!.y}`,
  ).toBeLessThanOrEqual(barBox!.y);

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const footerLink = page.locator('footer').getByRole('link', {name: 'Privacidad'});
  const footerBox = await footerLink.boundingBox();
  const bottomBar = await bar.boundingBox();
  expect(footerBox && bottomBar && footerBox.y + footerBox.height <= bottomBar.y).toBeTruthy();

  await page.setViewportSize({width: 1280, height: 800});
  await expect(bar).toBeHidden();
});

test('UTM parameters persist and CTA clicks emit aip:cta events', async ({page}) => {
  await pinSpanish(page);
  await page.goto('/?utm_source=newsletter&utm_medium=email&utm_campaign=p0');
  await expect(page.getByRole('link', {name: /Probá la demo en WhatsApp \(gratis\)/})).toBeVisible();

  await expect
    .poll(() => page.evaluate(() => window.sessionStorage.getItem('aip-utm')))
    .toBe(JSON.stringify({utm_source: 'newsletter', utm_medium: 'email', utm_campaign: 'p0'}));

  const detail = await page.evaluate(() => {
    return new Promise<Record<string, unknown>>((resolve) => {
      window.addEventListener(
        'aip:cta',
        (event) => resolve((event as CustomEvent<Record<string, unknown>>).detail),
        {once: true},
      );
      const link = document.querySelector<HTMLAnchorElement>('[data-aip-placement="hero-primary"]');
      link?.addEventListener('click', (event) => event.preventDefault(), {once: true});
      link?.click();
    });
  });

  expect(detail).toMatchObject({
    event: 'cta_whatsapp_click',
    placement: 'hero-primary',
    utm_source: 'newsletter',
    utm_medium: 'email',
    utm_campaign: 'p0',
  });
});
