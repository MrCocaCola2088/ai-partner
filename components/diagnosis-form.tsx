'use client';

import {FormEvent, useState} from 'react';
import {Button} from '@/components/ui/button';
import {trackCtaEvent} from '@/lib/attribution';
import {siteConfig} from '@/lib/site';

const copy = {
  es: {
    name: 'Nombre',
    company: 'Empresa',
    phone: 'Celular',
    email: 'Correo',
    optional: 'opcional',
    process: 'Qué necesitás que haga el agente',
    submit: 'Quiero mi diagnóstico por WhatsApp',
    note: 'El formulario abre WhatsApp con tu mensaje. También podés escribir a',
    success: 'Se abrió WhatsApp con tu consulta. Si no lo ves, revisá el bloqueador de ventanas.',
  },
  en: {
    name: 'Name',
    company: 'Company',
    phone: 'Mobile',
    email: 'Email',
    optional: 'optional',
    process: 'What you need the agent to do',
    submit: 'I want my diagnosis on WhatsApp',
    note: 'The form opens WhatsApp with your message. You can also email',
    success: 'WhatsApp opened with your inquiry. If you do not see it, check the pop-up blocker.',
  },
} as const;

export function DiagnosisForm({locale}: {locale: string}) {
  const t = locale === 'en' ? copy.en : copy.es;
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const phone = String(data.get('phone') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const lines = [
      locale === 'en' ? 'Hi, I want my WhatsApp agent diagnosis.' : 'Hola, quiero el diagnóstico de mi agente de WhatsApp.',
      `${t.name}: ${String(data.get('name') ?? '')}`,
      `${t.company}: ${String(data.get('company') ?? '')}`,
      phone ? `${t.phone}: ${phone}` : '',
      email ? `${t.email}: ${email}` : '',
      `${t.process}: ${String(data.get('process') ?? '')}`,
    ].filter(Boolean);
    const href = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    trackCtaEvent('form_submit', {placement: 'diagnostico-form', form: 'diagnostico', href});
    window.open(href, '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm text-slate-200">
          {t.name}
          <input
            required
            name="name"
            autoComplete="name"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
          />
        </label>
        <label className="block text-sm text-slate-200">
          {t.company}
          <input
            required
            name="company"
            autoComplete="organization"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
          />
        </label>
        <label className="block text-sm text-slate-200">
          {t.phone} <span className="text-slate-400">({t.optional})</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
          />
        </label>
        <label className="block text-sm text-slate-200">
          {t.email} <span className="text-slate-400">({t.optional})</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
          />
        </label>
      </div>
      <label className="block text-sm text-slate-200">
        {t.process}
        <textarea
          required
          name="process"
          rows={5}
          className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
        />
      </label>
      <Button type="submit" className="h-auto min-h-11 whitespace-normal px-4 py-2 text-center">
        {t.submit}
      </Button>
      <p className="text-sm leading-7 text-slate-300">
        {t.note}{' '}
        <a className="text-cyan-200 underline" href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>
        .
      </p>
      {sent && <p className="text-sm text-cyan-100">{t.success}</p>}
    </form>
  );
}
