'use client';

import {FormEvent, MouseEvent, useMemo, useState} from 'react';
import {countryCodes, defaultCountryCode} from '@/lib/country-codes';
import {trackCtaEvent} from '@/lib/attribution';
import {siteConfig, whatsappHref} from '@/lib/site';

const topics = ['whatsapp', 'plans', 'diagnosis', 'other'] as const;
const formSubmitUrl = `https://formsubmit.co/ajax/${siteConfig.email}`;

const copy = {
  es: {
    email: 'Correo',
    country: 'Código de país',
    phone: 'Teléfono',
    topic: 'Tema',
    message: 'Mensaje',
    optional: 'opcional',
    submit: 'Enviar consulta',
    sending: 'Enviando…',
    whatsapp: 'Enviar por WhatsApp',
    success: 'Recibimos tu consulta. Te vamos a responder a este correo.',
    error: 'No se pudo enviar la consulta. Probá de nuevo o escribinos a',
    topics: {
      whatsapp: 'Agente de WhatsApp',
      plans: 'Planes y precios',
      diagnosis: 'Diagnóstico',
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
    sending: 'Sending…',
    whatsapp: 'Send on WhatsApp',
    success: 'We received your inquiry. We will reply to this email.',
    error: 'The inquiry could not be sent. Try again or write to',
    topics: {
      whatsapp: 'WhatsApp agent',
      plans: 'Plans and pricing',
      diagnosis: 'Diagnosis',
      other: 'Other',
    },
  },
} as const;

function inquiryFields(locale: string, data: FormData) {
  const t = locale === 'en' ? copy.en : copy.es;
  const topicKey = String(data.get('topic') ?? 'other') as (typeof topics)[number];
  const topic = t.topics[topicKey] ?? t.topics.other;
  const email = String(data.get('email') ?? '').trim();
  const phone = `${String(data.get('countryCode') ?? defaultCountryCode)} ${String(data.get('phone') ?? '').trim()}`;
  const message = String(data.get('message') ?? '').trim();
  return {
    email,
    phone,
    topic,
    message,
    subject: locale === 'en' ? `AI Partner inquiry: ${topic}` : `Consulta AI Partner: ${topic}`,
    body: [
      locale === 'en' ? 'Hi, I want to talk with AI Partner.' : 'Hola, quiero hablar con AI Partner.',
      `${t.email}: ${email}`,
      `${t.phone}: ${phone}`,
      `${t.topic}: ${topic}`,
      message ? `${t.message}: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  };
}

export function ContactForm({locale}: {locale: string}) {
  const t = locale === 'en' ? copy.en : copy.es;
  const lang = locale === 'en' ? 'en' : 'es';
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const countries = useMemo(
    () =>
      countryCodes.map((country) => ({
        ...country,
        label: `${country.code} ${country[lang]}`,
      })),
    [lang],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get('_honey') ?? '').trim()) {
      setStatus('sent');
      return;
    }

    const inquiry = inquiryFields(locale, data);
    setStatus('sending');

    try {
      const response = await fetch(formSubmitUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: inquiry.email,
          phone: inquiry.phone,
          topic: inquiry.topic,
          message: inquiry.message || (locale === 'en' ? '(no message)' : '(sin mensaje)'),
          _subject: inquiry.subject,
          _replyto: inquiry.email,
          _template: 'table',
          _captcha: 'false',
          _url: `${siteConfig.siteUrl}/#contacto`,
        }),
      });
      const result = (await response.json()) as {success?: string | boolean; message?: string};
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'FormSubmit rejected the inquiry');
      }
      form.reset();
      trackCtaEvent('form_submit', {placement: 'contact-form', form: 'contact'});
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  function onWhatsApp(event: MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    const inquiry = inquiryFields(locale, new FormData(form));
    const href = whatsappHref(inquiry.body);
    trackCtaEvent('cta_whatsapp_click', {placement: 'contact-form-whatsapp', href});
    window.open(href, '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="consulting-contact-form" onSubmit={onSubmit}>
      <input className="consulting-honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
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
        <button className="consulting-button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t.sending : t.submit} <span>↗</span>
        </button>
        <button className="consulting-button consulting-button-secondary" type="button" onClick={onWhatsApp}>
          {t.whatsapp}
        </button>
      </div>
      {status === 'sent' && <p className="consulting-contact-success">{t.success}</p>}
      {status === 'error' && (
        <p className="consulting-contact-error">
          {t.error}{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      )}
    </form>
  );
}
