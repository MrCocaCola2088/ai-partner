'use client';

import {Menu, X} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import {useState} from 'react';
import {LocaleSwitcher} from '@/components/locale-switcher';
import {Link} from '@/i18n/navigation';
import {whatsappHref} from '@/lib/site';

const demoMessage = {
  es: 'Hola, quiero ver cómo responde un agente de IA en WhatsApp.',
  en: 'Hi, I want to see how an AI agent replies on WhatsApp.',
};

export function Navbar() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const prefix = locale === 'es' ? '' : '/en';
  const lang = locale === 'en' ? 'en' : 'es';

  return (
    <header className="consulting-header consulting-wrap">
      <Link href="/" className="consulting-brand notranslate" translate="no">
        <span className="consulting-mark" aria-hidden="true">
          ✳
        </span>{' '}
        AI Partner<span className="consulting-dot">.</span>
      </Link>
      <nav className="consulting-nav consulting-nav-desktop" aria-label={t('menu')}>
        <a href={`${prefix}/#proceso`}>{t('proceso')}</a>
        <Link href="/precios">{t('pricing')}</Link>
        <a href={`${prefix}/#rubros`}>{t('industries')}</a>
        <Link href="/blog">{t('blog')}</Link>
        <Link href="/diagnostico">{t('diagnostico')}</Link>
        <LocaleSwitcher />
      </nav>
      <a
        className="consulting-nav-cta consulting-nav-desktop-cta"
        href={whatsappHref(demoMessage[lang])}
        target="_blank"
        rel="noreferrer"
      >
        {t('cta')} ↗
      </a>
      <button
        type="button"
        className="consulting-nav-toggle"
        onClick={() => setOpen((current) => !current)}
        aria-label={t('toggleMenu')}
        aria-expanded={open}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open && (
        <nav className="consulting-nav consulting-nav-mobile" aria-label={t('menu')}>
          <a href={`${prefix}/#proceso`} onClick={() => setOpen(false)}>
            {t('proceso')}
          </a>
          <Link href="/precios" onClick={() => setOpen(false)}>
            {t('pricing')}
          </Link>
          <a href={`${prefix}/#rubros`} onClick={() => setOpen(false)}>
            {t('industries')}
          </a>
          <Link href="/blog" onClick={() => setOpen(false)}>
            {t('blog')}
          </Link>
          <Link href="/diagnostico" onClick={() => setOpen(false)}>
            {t('diagnostico')}
          </Link>
          <LocaleSwitcher />
          <a
            className="consulting-nav-cta"
            href={whatsappHref(demoMessage[lang])}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            {t('cta')} ↗
          </a>
        </nav>
      )}
    </header>
  );
}
