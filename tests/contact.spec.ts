import {expect, test} from '@playwright/test';

test('contact: homepage form collects email, phone, topic, and optional message', async ({page}) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('ai-partner-language', 'es');
    window.localStorage.setItem('ai-partner-cookie-consent', 'accepted');
  });
  await page.goto('/#contacto');

  const form = page.locator('.consulting-contact-form');
  await expect(form).toBeVisible();
  await expect(form.getByLabel('Correo')).toBeVisible();
  await expect(form.getByLabel('Código de país')).toBeVisible();
  await expect(form.getByLabel('Teléfono')).toBeVisible();
  await expect(form.getByLabel('Tema')).toBeVisible();
  await expect(form.getByLabel('Mensaje (opcional)')).toBeVisible();
  await expect(form.getByLabel('Código de país')).toHaveValue('+591');
  await expect(form.getByRole('button', {name: /Enviar consulta/})).toBeVisible();

  await form.getByLabel('Correo').fill('hola@example.com');
  await form.getByLabel('Teléfono').fill('77056858');
  await form.getByLabel('Tema').selectOption('whatsapp');
  await expect(form.getByLabel('Mensaje (opcional)')).toHaveValue('');

  await page.route('https://formsubmit.co/ajax/**', async (route) => {
    const payload = route.request().postDataJSON() as {email?: string; phone?: string; topic?: string};
    expect(payload.email).toBe('hola@example.com');
    expect(payload.phone).toBe('+591 77056858');
    expect(payload.topic).toBe('Agente de WhatsApp');
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({success: true}),
    });
  });

  await form.getByRole('button', {name: /Enviar consulta/}).click();
  await expect(page.getByText('Recibimos tu consulta. Te vamos a responder a este correo.')).toBeVisible();
});
