'use client';

import {FormEvent, MouseEvent, useMemo, useState} from 'react';
import {countryCodes, defaultCountryCode} from '@/lib/country-codes';
import {siteConfig, whatsappHref} from '@/lib/site';

const topics = ['strategy', 'product', 'operations', 'plans', 'other'] as const;

const copy = {
  es: {
    email: 'Correo',
    country: 'Código de país',
    phone: 'Teléfono',
    topic: 'Tema',
    message: 'Mensaje',
    optional: 'opcional',
    submit: 'Enviar consulta',
    whatsapp: 'Enviar por WhatsApp',
    success: 'Se abrió tu correo con la consulta. Si no lo ves, escribinos a',
    topics: {
      strategy: 'Estrategia de IA',
      product: 'Innovación de producto',
      operations: 'Operaciones inteligentes',
      plans: 'Planes y precios',
      other: 'Otro',
    },
  },
  en: {
    email: 'Email',
    country: 'Country code',
    phone: 'Phone',
    topic: 'Topic',
    message: 'Message',
    optional: 'optional',
    submit: 'Send inquiry',
    whatsapp: 'Send on WhatsApp',
    success: 'Your email app opened with the inquiry. If you do not see it, write to',
    topics: {
      strategy: 'AI strategy',
      product: 'Product innovation',
      operations: 'Intelligent operations',
      plans: 'Plans and pricing',
      other: 'Other',
    },
  },
} as const;

function buildInquiry(locale: string, data: FormData) {
  const t = locale === 'en' ? copy.en : copy.es;
  const topicKey = String(data.get('topic') ?? 'other') as (typeof topics)[number];
  const topic = t.topics[topicKey] ?? t.topics.other;
  const phone = `${String(data.get('countryCode') ?? defaultCountryCode)} ${String(data.get('phone') ?? '').trim()}`;
  const message = String(data.get('message') ?? '').trim();
  const lines = [
    locale === 'en' ? 'Hi, I want to talk with AI Partner.' : 'Hola, quiero hablar con AI Partner.',
    `${t.email}: ${String(data.get('email') ?? '').trim()}`,
    `${t.phone}: ${phone}`,
    `${t.topic}: ${topic}`,
  ];
  if (message) {
    lines.push(`${t.message}: ${message}`);
  }
  return {
    subject: locale === 'en' ? `AI Partner inquiry: ${topic}` : `Consulta AI Partner: ${topic}`,
    body: lines.join('\n'),
  };
}

export function ContactForm({locale}: {locale: string}) {
  const t = locale === 'en' ? copy.en : copy.es;
  const lang = locale === 'en' ? 'en' : 'es';
  const [sent, setSent] = useState(false);
  const countries = useMemo(
    () =>
      countryCodes.map((country) => ({
        ...country,
        label: `${country.code} ${country[lang]}`,
      })),
    [lang],
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const inquiry = buildInquiry(locale, new FormData(event.currentTarget));
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(inquiry.subject)}&body=${encodeURIComponent(inquiry.body)}`;
    setSent(true);
  }

  function onWhatsApp(event: MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    const inquiry = buildInquiry(locale, new FormData(form));
    window.open(whatsappHref(inquiry.body), '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  return (
    <form className="consulting-contact-form" onSubmit={onSubmit}>
      <div className="consulting-field">
        <label htmlFor="contact-email">{t.email}</label>
        <input id="contact-email" required name="email" type="email" autoComplete="email" />
      </div>
      <div className="consulting-phone-row">
        <div className="consulting-field">
          <label htmlFor="contact-country">{t.country}</label>
          <select id="contact-country" required name="countryCode" defaultValue={defaultCountryCode} autoComplete="tel-country-code">
            {countries.map((country) => (
              <option key={`${country.iso}-${country.code}`} value={country.code}>
                {country.label}
              </option>
            ))}
          </select>
        </div>
        <div className="consulting-field">
          <label htmlFor="contact-phone">{t.phone}</label>
          <input id="contact-phone" required name="phone" type="tel" inputMode="tel" autoComplete="tel-national" />
        </div>
      </div>
      <div className="consulting-field">
        <label htmlFor="contact-topic">{t.topic}</label>
        <select id="contact-topic" required name="topic" defaultValue="">
          <option value="" disabled>
            {locale === 'en' ? 'Choose a topic' : 'Elegí un tema'}
          </option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {t.topics[topic]}
            </option>
          ))}
        </select>
      </div>
      <div className="consulting-field">
        <label htmlFor="contact-message">
          {t.message} <span>({t.optional})</span>
        </label>
        <textarea id="contact-message" name="message" rows={4} maxLength={1000} />
      </div>
      <div className="consulting-contact-actions">
        <button className="consulting-button" type="submit">
          {t.submit} <span>↗</span>
        </button>
        <button className="consulting-button consulting-button-secondary" type="button" onClick={onWhatsApp}>
          {t.whatsapp}
        </button>
      </div>
      {sent && (
        <p className="consulting-contact-success">
          {t.success}{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      )}
    </form>
  );
}
